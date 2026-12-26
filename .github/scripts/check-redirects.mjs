// Fails when a docs URL that works on the base commit has no page or redirect on the head commit.
// Usage: node .github/scripts/check-redirects.mjs <base> [head]
import { execFileSync } from "node:child_process";

const [base, head = "HEAD"] = process.argv.slice(2);

const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 1 << 28 });
const readJson = (ref, path) => JSON.parse(git("show", `${ref}:${path.replace(/^\//, "")}`));

// Mintlify's rules: https://www.mintlify.com/docs/api-playground/endpoint-urls
const slugify = (text) => text.replace(/[{}(),.'/]/g, "").replace(/ /g, "-").toLowerCase();

const pageUrls = (ref) =>
  git("ls-tree", "-r", "--name-only", ref)
    .split("\n")
    .filter((file) => file.endsWith(".mdx") && !file.startsWith("snippets/"))
    .map((file) => `/${file}`.replace(/(\/index)?\.mdx$/, "") || "/");

function endpointUrls(ref, node) {
  if (!node || typeof node !== "object") return [];
  const urls = Object.values(node).flatMap((child) => endpointUrls(ref, child));
  if (!node.openapi?.source) return urls;

  const { source, directory = "api-reference" } = node.openapi;
  for (const [path, operations] of Object.entries(readJson(ref, source).paths)) {
    for (const [method, operation] of Object.entries(operations)) {
      if (!operation.responses) continue;
      const slug = operation.summary ?? `${method}${path.replace(/\/{[^}]*}/g, "").replaceAll("/", " ")}`;
      urls.push(`/${[directory, ...(operation.tags ?? []).slice(0, 1).map(slugify), slugify(slug)].join("/")}`);
    }
  }
  return urls;
}

function load(ref) {
  const { navigation, redirects = [] } = readJson(ref, "docs.json");
  return { urls: new Set([...pageUrls(ref), ...endpointUrls(ref, navigation)]), redirects };
}

// `:slug*` matches any number of path segments and `*` matches within one segment.
const toRegExp = (source) =>
  new RegExp(
    `^${source
      .split(/(:\w+\*|\*)/)
      .map((part, i) => (i % 2 ? (part === "*" ? "[^/]*" : ".+") : part.replace(/[.+?^${}()|[\]\\]/g, "\\$&")))
      .join("")}$`,
  );

const before = load(base);
const after = load(head);
const sources = after.redirects.map(({ source }) => toRegExp(source));
const works = (url) => after.urls.has(url) || sources.some((source) => source.test(url));

const missing = [...new Set([...before.urls, ...before.redirects.map(({ source }) => source)])].filter((url) => !works(url));
const broken = after.redirects.filter(({ destination }) => /^\/[^*]*$/.test(destination) && !works(destination.split("#")[0]));

for (const url of missing) console.log(`::error file=docs.json::${url} has no page or redirect. Add a redirect to docs.json.`);
for (const { source, destination } of broken) console.log(`::error file=docs.json::${source} redirects to ${destination}, which does not exist.`);

if (missing.length || broken.length) process.exit(1);
console.log(`All ${before.urls.size} pages and ${before.redirects.length} redirects on the base commit still work.`);
