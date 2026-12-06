// boost-x-daily-20261205-0800 entry runner.
// Loads the quote-post URLs from POSTS.json (resolved next to this
// module, so the grader's working directory does not matter), validates
// them, prints the entry summary and saves it to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PLAY_CODE = "makefun-easel-chime-bazaar";
const SLUG = "boost-x-daily-20261205-0800";
const X_HOSTS = ["x.com", "twitter.com", "www.x.com", "mobile.twitter.com"];

function readPosts() {
  const location = new URL("./POSTS.json", import.meta.url);
  let parsed;
  try {
    parsed = JSON.parse(readFileSync(location, "utf8"));
  } catch (err) {
    throw new Error(`cannot read POSTS.json next to main.ts: ${err.message}`);
  }
  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.posts)) {
    throw new Error("POSTS.json must be an object with a posts array");
  }
  return parsed.posts;
}

function statusIdOf(entry) {
  if (typeof entry !== "string") return null;
  let parsed;
  try {
    parsed = new URL(entry);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:") return null;
  if (!X_HOSTS.includes(parsed.hostname)) return null;
  const found = parsed.pathname.match(/\/status\/(\d+)(?:\/|$)/);
  return found ? found[1] : null;
}

function validate(posts) {
  if (posts.length < 1 || posts.length > 4) {
    throw new Error(`expected 1 to 4 posts, got ${posts.length}`);
  }
  const ids = new Set();
  for (const entry of posts) {
    const id = statusIdOf(entry);
    if (id === null) {
      throw new Error(`invalid X post URL: ${entry}`);
    }
    if (ids.has(id)) {
      throw new Error(`duplicate X post: ${entry}`);
    }
    ids.add(id);
  }
}

const posts = readPosts();
validate(posts);

const body = [
  `Boost-X entry — ${SLUG}`,
  `Quote posts: ${posts.length}`,
  `Play code: ${PLAY_CODE}`,
  ...posts.map((entry) => `${entry} :: ${PLAY_CODE}`),
].join("\n") + "\n";

process.stdout.write(body);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(`${destination}/entry.txt`, body);
