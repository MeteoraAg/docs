// Pulls the production OpenAPI specs into api-reference/<api>/openapi.json, refreshes the endpoint table
// on each API's overview page, and redirects endpoint URLs that a spec renamed or dropped.
// Usage: node .github/scripts/sync-openapi.mjs [--check]
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { APIS, nameDlmmV1 } from "./sources.mjs";

const check = process.argv.includes("--check");
const METHODS = ["get", "post", "put", "patch", "delete"];

// Mintlify's rules: https://www.mintlify.com/docs/api-playground/endpoint-urls
const slugify = (text) => text.replace(/[{}(),.'/]/g, "").replace(/ /g, "-").toLowerCase();

const changed = [];
function write(path, content) {
  if (existsSync(path) && readFileSync(path, "utf8") === content) return;
  changed.push(path);
  if (!check) writeFileSync(path, content);
}

const endpoints = (dir, spec) =>
  Object.entries(spec.paths).flatMap(([path, operations]) =>
    METHODS.filter((method) => operations[method]).map((method) => {
      const { tags = [], summary, description = "" } = operations[method];
      const slug = summary ?? `${method}${path.replace(/\/{[^}]*}/g, "").replaceAll("/", " ")}`;
      const url = `/${["api-reference", dir, ...tags.slice(0, 1).map(slugify), slugify(slug)].join("/")}`;
      return { method: method.toUpperCase(), path, tag: tags[0] ?? "Endpoints", title: summary ?? path, description, url };
    }),
  );

// The first sentence, with the line breaks the spec wraps it at removed.
const cell = (text) => text.split(/\n\s*\n/)[0].replace(/\s*\n\s*/g, " ").split(/(?<=\.)\s/)[0].replace(/\.$/, "").replace(/\|/g, "\\|").replace(/[<{]/g, (c) => `\\${c}`).trim();

function table(rows) {
  const tags = [...new Set(rows.map(({ tag }) => tag))];
  return tags
    .map((tag) =>
      [
        `### ${tag}`,
        "",
        "| Endpoint | What It Returns |",
        "| --- | --- |",
        ...rows
          .filter((row) => row.tag === tag)
          .map((row) => `| [\`${row.method} ${row.path}\`](${row.url}) | ${cell(row.description || row.title)} |`),
      ].join("\n"),
    )
    .join("\n\n");
}

const docs = JSON.parse(readFileSync("docs.json", "utf8"));
const failures = [];

for (const { dir, url, title, names = {} } of APIS) {
  const specPath = `api-reference/${dir}/openapi.json`;
  let spec;
  try {
    const response = await fetch(`${url}/api-docs/openapi.json`, { signal: AbortSignal.timeout(20_000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = (await response.text()).replaceAll("[value1|value2|...]", "[value1,value2,...]"); // the APIs split on commas
    spec = JSON.parse(text, (key, value) => (key === "description" && typeof value === "string" ? nameDlmmV1(value) : value));
    if (!Object.keys(spec.paths ?? {}).length) throw new Error("the spec has no paths");
  } catch (error) {
    failures.push(`${title}: ${error.message}`);
    continue;
  }

  // The specs carry no servers. Only the production host is published.
  spec = { ...spec, info: { ...spec.info, title }, servers: [{ url, description: "Production" }] };
  for (const [path, [summary, description]] of Object.entries(names)) {
    for (const operation of Object.values(spec.paths[path] ?? {})) Object.assign(operation, { tags: ["Orders"], summary, description });
  }
  const rows = endpoints(dir, spec);

  if (existsSync(specPath)) {
    const live = new Set(rows.map((row) => row.url));
    for (const { method, path, url: source } of endpoints(dir, JSON.parse(readFileSync(specPath, "utf8")))) {
      if (live.has(source) || docs.redirects.some((redirect) => redirect.source === source)) continue;
      const renamed = rows.find((row) => row.method === method && row.path === path);
      docs.redirects.push({ source, destination: renamed?.url ?? `/api-reference/${dir}/overview` });
    }
    // A redirect would hide an endpoint that came back.
    docs.redirects = docs.redirects.filter(({ source }) => !live.has(source));
  }

  write(specPath, `${JSON.stringify(spec, null, 2)}\n`);

  const overview = `api-reference/${dir}/overview.mdx`;
  if (existsSync(overview)) {
    const page = readFileSync(overview, "utf8");
    write(
      overview,
      page.replace(
        /({\/\* endpoints:start \*\/})[\s\S]*({\/\* endpoints:end \*\/})/,
        (_, start, end) => `${start}\n\n${table(rows)}\n\n${end}`,
      ),
    );
  }
}

write("docs.json", `${JSON.stringify(docs, null, 2)}\n`);

for (const failure of failures) console.log(`::error::${failure}`);
console.log(changed.length ? `${check ? "Out of date" : "Updated"}:\n${changed.join("\n")}` : "Every API spec is up to date.");
if (failures.length || (check && changed.length)) process.exit(1);
