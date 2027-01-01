// A small stand-in for Supabase, for testing on this computer only. Start it with "npm run dev:local".
// It runs the real supabase/schema.sql in a Postgres that saves to local-data/, and answers the few
// addresses the site uses.
import { randomBytes } from 'node:crypto';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';

export const OWNER = { email: 'owner@local.test', password: 'local-test' };
const OWNER_ID = '00000000-0000-0000-0000-000000000001';
const TABLES = ['reviews', 'requests', 'request_notes', 'bookings'];

// The parts Supabase provides before the setup code runs.
const SUPABASE_PARTS = `
  do $$ begin create role anon; exception when duplicate_object then null; end $$;
  do $$ begin create role authenticated; exception when duplicate_object then null; end $$;
  create schema if not exists auth;
  create table if not exists auth.users (id uuid primary key, email text);
  create or replace function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('app.uid', true), '')::uuid $$;
  grant usage on schema auth, public to anon, authenticated;
  grant execute on function auth.uid() to anon, authenticated;
  insert into auth.users values ('${OWNER_ID}', '${OWNER.email}') on conflict do nothing;
`;

const openDatabase = async (root) => {
  const { PGlite } = await import('@electric-sql/pglite');
  await mkdir(path.join(root, 'local-data'), { recursive: true });
  const db = new PGlite(path.join(root, 'local-data', 'database'));
  const schema = await readFile(path.join(root, 'supabase', 'schema.sql'), 'utf8');
  await db.exec(SUPABASE_PARTS);
  await db.exec(schema.split('OWNER_EMAIL').join(OWNER.email));
  return db;
};

class Refused extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

const column = (name) => {
  if (!/^[a-z_]+$/.test(name)) throw new Refused(400, 'Unknown column');
  return `"${name}"`;
};

// Lets Postgres write the JSON, so dates and numbers look exactly as they do from Supabase.
const asJson = async (tx, query, values) =>
  JSON.parse((await tx.query(`with rows as (${query}) select coalesce(json_agg(rows), '[]')::text as data from rows`, values)).rows[0].data);

const filters = (params, values) => {
  const parts = [...params].filter(([, value]) => value.startsWith('eq.'))
    .map(([name, value]) => { values.push(value.slice(3)); return `${column(name)} = $${values.length}`; });
  return parts.length ? ` where ${parts.join(' and ')}` : '';
};

const select = async (tx, table, params) => {
  const values = [];
  const embed = table === 'requests' && params.get('select')?.includes('request_notes')
    ? `, (select coalesce(json_agg(n order by n.created_at), '[]') from public.request_notes n where n.request_id = t.id) as request_notes` : '';
  const where = filters(params, values);
  const [by, direction] = (params.get('order') ?? 'created_at.desc').split('.');
  const limit = Math.min(Number(params.get('limit')) || 1000, 5000);
  // Visitors may only name the columns the rules let them read.
  const asked = params.get('select');
  const columns = asked && /^[a-z_]+(,[a-z_]+)*$/.test(asked) ? asked.split(',').map((name) => `t.${column(name)}`).join(', ') : 't.*';
  return asJson(tx, `select ${columns}${embed} from public.${table} t${where} order by ${column(by)} ${direction === 'asc' ? 'asc' : 'desc'} limit ${limit}`, values);
};

const change = async (tx, table, method, params, body) => {
  const values = [];
  let sql;
  if (method === 'POST') {
    const names = Object.keys(body);
    values.push(...Object.values(body));
    sql = `insert into public.${table} (${names.map(column).join(', ')}) values (${names.map((_, at) => `$${at + 1}`).join(', ')})`;
  } else {
    if (![...params.values()].some((value) => value.startsWith('eq.'))) throw new Refused(400, 'Say which row');
    if (method === 'PATCH') {
      const set = Object.entries(body).map(([name, value]) => { values.push(value); return `${column(name)} = $${values.length}`; });
      sql = `update public.${table} set ${set.join(', ')}${filters(params, values)}`;
    } else {
      sql = `delete from public.${table}${filters(params, values)}`;
    }
  }
  return { sql, values };
};

// One file that copies everything saved here into Supabase. References and notes are kept.
const exportSql = async (tx) => {
  const tag = `$data_${randomBytes(8).toString('hex')}$`;
  const parts = [];
  for (const table of TABLES) {
    const { rows } = await tx.query(`select coalesce(json_agg(t), '[]')::text as data from public.${table} t`);
    const overriding = table === 'requests' ? ' overriding system value' : '';
    parts.push(`insert into public.${table}${overriding}\nselect * from jsonb_populate_recordset(null::public.${table}, ${tag}${rows[0].data}${tag}::jsonb)\non conflict (id) do nothing;`);
  }
  return [
    '-- ADVENTRA test data. Run supabase/schema.sql in Supabase first, then this in the SQL Editor.',
    '-- It stops without changing anything if a reference number is already taken.',
    'begin;', ...parts,
    "select setval(pg_get_serial_sequence('public.requests', 'ref'), greatest((select max(ref) from public.requests), 1000));",
    'commit;',
  ].join('\n\n');
};

export const createHandler = (root) => {
  let database;
  const token = randomBytes(24).toString('hex');

  const answer = async (method, url, body, signedIn) => {
    if (url.pathname === '/auth/v1/token') {
      if (body?.email !== OWNER.email || body?.password !== OWNER.password) throw new Refused(400, 'Wrong email or password');
      return { access_token: token };
    }
    database ??= openDatabase(root);
    const db = await database.catch((error) => { database = undefined; throw error; });
    return db.transaction(async (tx) => {
      // The database's own rules then decide what is allowed, as they do in Supabase.
      await tx.exec(`set local role ${signedIn ? 'authenticated' : 'anon'}`);
      await tx.query("select set_config('app.uid', $1, true)", [signedIn ? OWNER_ID : '']);
      const target = url.pathname.replace('/rest/v1/', '');
      if (target === 'rpc/track_view') { await tx.query('select public.track_view($1, $2)', [body.p_visitor, body.p_path]); return null; }
      if (target === 'rpc/visit_stats') return (await tx.query('select public.visit_stats() as value')).rows[0].value;
      if (target === 'rpc/is_admin') return (await tx.query('select public.is_admin() as yes')).rows[0].yes;
      if (target === 'rpc/my_access') return (await tx.query('select public.my_access() as value')).rows[0].value;
      if (target === 'rpc/list_team') return (await tx.query('select public.list_team() as value')).rows[0].value;
      if (target === 'rpc/save_staff') return (await tx.query('select public.save_staff($1, $2) as value', [body.p_email, body.p_permissions])).rows[0].value;
      if (target === 'rpc/remove_staff') return (await tx.query('select public.remove_staff($1) as value', [body.p_user])).rows[0].value;
      if (target === 'rpc/send_request') {
        const names = ['p_type', 'p_name', 'p_phone', 'p_email', 'p_reply_by', 'p_answers', 'p_about_path', 'p_about_name'];
        return (await tx.query(`select public.send_request(${names.map((_, at) => `$${at + 1}`).join(', ')}) as ref`, names.map((name) => body[name] ?? null))).rows[0].ref;
      }
      if (target === 'export' && signedIn) return exportSql(tx);
      if (!TABLES.includes(target)) throw new Refused(404, 'Not found');
      if (method === 'GET') return select(tx, target, url.searchParams);
      const { sql, values } = await change(tx, target, method, url.searchParams, body);
      // Visitors may not read back what they send, so only the signed-in owner gets the row.
      if (!signedIn) { await tx.query(sql, values); return null; }
      return asJson(tx, `${sql} returning *`, values);
    });
  };

  const handle = async (request, response) => {
    const send = (status, data) => {
      response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      response.end(data === null ? '' : JSON.stringify(data));
    };
    try {
      // Only this computer, and only pages served from it. The test password is no secret.
      const local = /^(::1|127\.0\.0\.1|::ffff:127\.0\.0\.1)$/.test(request.socket.remoteAddress ?? '');
      const host = request.headers.host ?? '';
      const origin = request.headers.origin;
      if (!local || !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host) || (origin && origin !== `http://${host}`)) throw new Refused(403, 'Only on this computer');
      let text = '';
      for await (const chunk of request) {
        text += chunk;
        if (text.length > 100_000) throw new Refused(413, 'Too large');
      }
      const given = request.headers.authorization;
      if (given && given !== `Bearer ${token}`) throw new Refused(401, 'Sign in again');
      send(200, await answer(request.method, new URL(request.url, 'http://localhost'), text ? JSON.parse(text) : null, Boolean(given)));
    } catch (error) {
      const status = error.status ?? (error.code === '42501' ? 403 : error.code ? 400 : 500);
      if (status === 500) console.error('Local database:', error);
      send(status, { message: error.message });
    }
  };
  handle.close = async () => { if (database) await (await database).close(); database = undefined; };
  return handle;
};

export const localDatabase = () => ({
  name: 'adventra-local-database',
  configureServer(server) {
    const handle = createHandler(server.config.root);
    server.middlewares.use('/local-database', handle);
    server.httpServer?.once('close', () => { handle.close(); });
    server.httpServer?.once('listening', () => console.log(`\n  Local test database. Admin password: ${OWNER.password}, email: ${OWNER.email}\n`));
  },
});
