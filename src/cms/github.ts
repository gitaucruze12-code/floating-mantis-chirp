// Saves the admin's work as one commit in the site's GitHub repository.
// The access key is what protects the site: GitHub refuses every change without a valid one.
import { CONTENT_PATH, type Draft, normaliseContent, type SiteContent } from '@/cms/content';
import { mergeContent } from '@/cms/merge';
import { siteConfig } from '@/config/site';

const API = `https://api.github.com/repos/${siteConfig.repository}`;

export class GitHubError extends Error {
  constructor(message: string, readonly status: number) { super(message); }
}

const explain = (status: number) => {
  if (status === 401) return 'GitHub didn’t accept this key. It may have expired. Create a new one and sign in again.';
  if (status === 403 || status === 404) return 'This key can’t change the site. It needs “Contents: Read and write” for the floating-mantis-chirp repository.';
  if (status === 429) return 'GitHub is asking us to slow down. Wait a minute, then try again.';
  return `GitHub couldn’t finish the request (code ${status}). Try again in a minute.`;
};

const request = async (key: string, path: string, body?: unknown, method = body ? 'POST' : 'GET', accept = 'application/vnd.github+json') => {
  let response: Response;
  try {
    response = await fetch(`${API}${path}`, {
      method,
      cache: 'no-store',
      headers: { Authorization: `Bearer ${key}`, Accept: accept, 'X-GitHub-Api-Version': '2022-11-28' },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new GitHubError('Can’t reach GitHub. Check your internet connection and try again.', 0);
  }
  if (!response.ok) throw new GitHubError(explain(response.status), response.status);
  return response;
};

const readContent = async (key: string, ref: string): Promise<SiteContent> => {
  try {
    const response = await request(key, `/contents/${CONTENT_PATH}?ref=${ref}`, undefined, 'GET', 'application/vnd.github.raw+json');
    return normaliseContent(await response.json());
  } catch (error) {
    // The file does not exist before the first publish.
    if (error instanceof GitHubError && error.status === 404) return normaliseContent(null);
    throw error;
  }
};

const addBlob = async (key: string, content: string, encoding: 'utf-8' | 'base64') =>
  ((await (await request(key, '/git/blobs', { content, encoding })).json()) as { sha: string }).sha;

// Stores a loose note that nothing refers to, which proves the key can write without changing the site.
export const signIn = async (key: string) => { await addBlob(key, 'adventra', 'utf-8'); };

export const loadPublished = (key: string) => readContent(key, siteConfig.branch);

export const publish = async (key: string, base: SiteContent, draft: Draft) => {
  const used = JSON.stringify(draft.content);
  const alreadySaved = JSON.stringify(base);
  const blobs = await Promise.all(Object.entries(draft.assets)
    .filter(([path]) => used.includes(path) && !alreadySaved.includes(path))
    .map(async ([path, dataUrl]) => ({
      path: `public${path}`, mode: '100644', type: 'blob', sha: await addBlob(key, dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64'),
    })));

  for (let attempt = 1; ; attempt += 1) {
    const ref = await (await request(key, `/git/ref/heads/${siteConfig.branch}`)).json() as { object: { sha: string } };
    const head = ref.object.sha;
    const commit = await (await request(key, `/git/commits/${head}`)).json() as { tree: { sha: string } };
    const content = mergeContent(base, draft.content, await readContent(key, head));
    const tree = await (await request(key, '/git/trees', {
      base_tree: commit.tree.sha,
      tree: [...blobs, { path: CONTENT_PATH, mode: '100644', type: 'blob', content: `${JSON.stringify(content, null, 2)}\n` }],
    })).json() as { sha: string };
    const next = await (await request(key, '/git/commits', {
      message: 'Update site from the admin', tree: tree.sha, parents: [head],
    })).json() as { sha: string };
    try {
      await request(key, `/git/refs/heads/${siteConfig.branch}`, { sha: next.sha, force: false }, 'PATCH');
      return content;
    } catch (error) {
      // Someone else saved in between. Start again from their version.
      if (!(error instanceof GitHubError && error.status === 422 && attempt < 3)) throw error;
    }
  }
};
