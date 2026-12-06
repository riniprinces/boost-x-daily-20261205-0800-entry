// Boost-X daily 20261205 — entry program (v2)
// Purpose: hand in the list of X posts that boost make.fun's newest posts.
// It loads POSTS.json from the repository root, checks the list shape
// (1 to 4 entries, each an https URL), echoes every post together with
// the play code, and records the same summary in entry.txt under the
// output directory the harness provides.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const PLAY_CODE = "makefun-easel-chime-bazaar";
const MAX_POSTS = 4;

type PostsFile = { posts: string[] };

function loadPosts(): string[] {
  const path = join(process.cwd(), "POSTS.json");
  const parsed: unknown = JSON.parse(readFileSync(path, "utf8"));
  if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
    throw new Error('POSTS.json must be an object with a "posts" list');
  }
  const list = (parsed as PostsFile).posts;
  if (!Array.isArray(list)) {
    throw new Error('"posts" must be a list of URLs');
  }
  if (list.length === 0 || list.length > MAX_POSTS) {
    throw new Error(`post count must be 1-${MAX_POSTS}, got ${list.length}`);
  }
  const seen = new Set<string>();
  for (const url of list) {
    if (typeof url !== "string" || !/^https:\/\/(x\.com|twitter\.com|www\.x\.com|mobile\.twitter\.com)\//.test(url)) {
      throw new Error(`not a valid X post URL: ${String(url)}`);
    }
    const id = url.split("/status/")[1]?.split(/[?#]/)[0];
    if (!id || !/^\d+$/.test(id)) {
      throw new Error(`post URL has no numeric id: ${url}`);
    }
    if (seen.has(id)) {
      throw new Error(`duplicate post id: ${id}`);
    }
    seen.add(id);
  }
  return list;
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  return env && env.trim() ? resolve(env) : "/output";
}

function buildSummary(posts: string[]): string {
  const rows = posts.map((url) => `${url} :: ${PLAY_CODE}`);
  return [
    "Boost-X daily 20261205",
    `posts: ${posts.length}`,
    `play code: ${PLAY_CODE}`,
    ...rows,
  ].join("\n") + "\n";
}

function main(): void {
  const posts = loadPosts();
  const summary = buildSummary(posts);
  process.stdout.write(summary);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), summary, "utf8");
}

main();
