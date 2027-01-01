import { type SiteContent } from '@/cms/content';

type Tree = Record<string, unknown>;
const isTree = (value: unknown): value is Tree => typeof value === 'object' && value !== null && !Array.isArray(value);
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

const mergeTree = (base: Tree, mine: Tree, theirs: Tree): Tree => {
  const result: Tree = {};
  for (const key of new Set([...Object.keys(theirs), ...Object.keys(mine)])) {
    const [from, my, their] = [base[key], mine[key], theirs[key]];
    let value: unknown;
    if (same(my, from)) value = their;
    else if (same(their, from)) value = my;
    else if (isTree(my) && isTree(their)) value = mergeTree(isTree(from) ? from : {}, my, their);
    else value = my;
    if (value !== undefined) result[key] = value;
  }
  return result;
};

// Keeps changes published from another device while adding this device's changes on top.
export const mergeContent = (base: SiteContent, mine: SiteContent, theirs: SiteContent) =>
  mergeTree(base as unknown as Tree, mine as unknown as Tree, theirs as unknown as Tree) as unknown as SiteContent;

const countTree = (before: Tree = {}, after: Tree = {}) =>
  [...new Set([...Object.keys(before), ...Object.keys(after)])].filter((key) => !same(before[key], after[key])).length;

export const countChanges = (before: SiteContent, after: SiteContent) => {
  let total = 0;
  for (const part of ['text', 'images', 'styles', 'theme', 'database', 'contact', 'links'] as const) {
    total += countTree(before[part] as Tree, after[part] as Tree);
  }
  for (const section of new Set([...Object.keys(before.listings), ...Object.keys(after.listings)])) {
    const [a, b] = [before, after].map((content) => (content.listings as Record<string, Record<string, Tree>>)[section] ?? {});
    for (const kind of ['added', 'changed', 'hidden']) total += countTree(a[kind], b[kind]);
  }
  return total;
};
