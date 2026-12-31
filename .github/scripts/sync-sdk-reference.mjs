// Generates the SDK reference pages from each SDK repository's docs.md, and the package versions on the
// Developer Guides overview from npm. An SDK whose main branch is not the version on npm keeps its pages.
// Usage: node .github/scripts/sync-sdk-reference.mjs [--check] [product...]
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SDKS } from "./sources.mjs";

const args = process.argv.slice(2);
const check = args.includes("--check");
const only = args.filter((arg) => !arg.startsWith("--"));
const SPLIT_OVER = 1500; // lines
const CLIENTS = ["@solana/kit", "@solana/web3.js"];

const changed = [];
const generated = new Set();
function write(path, content) {
  generated.add(path);
  if (existsSync(path) && readFileSync(path, "utf8") === content) return;
  changed.push(path);
  if (check) return;
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`);
  return response;
}

const slug = (heading) =>
  heading
    .toLowerCase()
    .replace(/`/g, "")
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");

// Splits Markdown into lines that know whether they are inside a code fence.
function* lines(markdown) {
  let fenced = false;
  for (const text of markdown.split("\n")) {
    const fence = /^\s*```/.test(text);
    yield { text, code: fenced || fence };
    if (fence) fenced = !fenced;
  }
}

// `{` and `<` start expressions and tags in MDX, so they are escaped outside code. The docs write Token 2022.
const escapeMdx = (text) =>
  text
    .replace(/<a\s+href\s*=\s*"([^"]+)"\s*>(.*?)<\/a>/g, "[$2]($1)")
    .split(/(`+[^`]*`+)/)
    .map((part, i) =>
      i % 2 ? part : part.replaceAll("Token-2022", "Token 2022").replace(/<br\s*\/?>/g, "\0").replace(/[{}]/g, "\\$&").replace(/</g, "&lt;").replaceAll("\0", "<br />"),
    )
    .join("");

function parse(markdown) {
  const sections = [];
  for (const line of lines(markdown)) {
    const heading = !line.code && line.text.match(/^## (.+)/);
    if (heading) sections.push({ title: heading[1].trim(), lines: [] });
    else if (sections.length) sections.at(-1).lines.push(line);
  }
  return sections.filter(({ title }) => title !== "Table of Contents");
}

const headings = (section) =>
  section.lines.filter(({ text, code }) => !code && /^### /.test(text)).map(({ text }) => text.slice(4).trim());

const quote = (text) => JSON.stringify(text);

// llms.txt and search results show only the description, so it names as many of the page's entries as fit.
function describe(start, items) {
  const text = (count) => {
    const shown = items.slice(0, count).join(", ");
    return `${start}: ${shown}${count < items.length ? ` and ${items.length - count} more` : ""}.`;
  };
  let count = items.length;
  while (count > 1 && text(count).length > 160) count--;
  return text(count);
}

function render(sections, links) {
  return sections
    .map(({ title, lines, heading }) => {
      const body = lines
        .map(({ text, code }) =>
          code
            ? text
            : escapeMdx(heading ? text : text.replace(/^#(#{2,})/, "$1")).replace(
                /\]\((?:https:\/\/docs\.meteora\.ag[^)#]*)?#([^)]+)\)/g,
                (match, id) => (links.has(id) ? `](${links.get(id)})` : match),
              ),
        )
        .join("\n")
        // Rules between functions repeat what the headings already show.
        .replace(/\n---\n/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
      return heading ? `## ${title}\n\n${body}` : body;
    })
    .join("\n\n");
}

const group = (node, root) => {
  if (!node || typeof node !== "object") return undefined;
  if (node.root === root) return node;
  return Object.values(node).map((child) => group(child, root)).find(Boolean);
};

const docs = JSON.parse(readFileSync("docs.json", "utf8"));
const versions = new Map();
const failures = [];

for (const sdk of SDKS) {
  try {
    const { version, dependencies, peerDependencies } = await (await get(`https://registry.npmjs.org/${sdk.pkg}/latest`)).json();
    const [client, range] = Object.entries({ ...dependencies, ...peerDependencies }).find(([name]) => CLIENTS.includes(name)) ?? [];
    versions.set(sdk.product, { version, client: client ? `\`${client}\` ${range.match(/\d+/)[0]}` : "" });
    if (!sdk.reference || (only.length && !only.includes(sdk.product))) continue;

    const raw = `https://raw.githubusercontent.com/MeteoraAg/${sdk.repo}/main/${sdk.path}`;
    const main = await (await get(`${raw}package.json`)).json();
    if (main.version !== version) {
      console.log(`::warning::${sdk.pkg} is ${main.version} on main and ${version} on npm. Its reference pages stay as they are.`);
      continue;
    }

    const markdown = await (await get(`${raw}docs.md`)).text();
    const sections = parse(markdown);
    const base = `developer-guides/${sdk.product}/typescript-sdk/reference`;
    const split = markdown.split("\n").length > SPLIT_OVER;
    const pageOf = (section) => `/${base}${split ? `/${slug(section.title)}` : ""}`;

    const links = new Map();
    for (const section of sections) {
      links.set(slug(section.title), split ? pageOf(section) : `#${slug(section.title)}`);
      for (const heading of headings(section)) links.set(slug(heading), `${split ? pageOf(section) : ""}#${slug(heading)}`);
    }

    const source = `https://github.com/MeteoraAg/${sdk.repo}/blob/main/${sdk.path}docs.md`;
    const front = (fields) => `---\n${Object.entries(fields).map(([key, value]) => `${key}: ${quote(value)}`).join("\n")}\n---\n`;
    const intro = `{/* Generated by .github/scripts/sync-sdk-reference.mjs from ${source}. Edit that file instead. */}

The functions of [\`${sdk.pkg}\`](https://www.npmjs.com/package/${sdk.pkg}) \`${version}\`, each with its parameters, return type and an example.
`;

    const index = front({
      title: `${sdk.name} TypeScript SDK Reference`,
      sidebarTitle: "Reference",
      description: `Look up the ${sdk.pkg} functions with their parameters, return type and an example.`,
    });

    if (split) {
      const toc = sections
        .map((section) => {
          const items = headings(section).map((heading) => `- [${escapeMdx(heading)}](${links.get(slug(heading))})`);
          return `## [${section.title}](${pageOf(section)})\n\n${items.join("\n")}`.trim();
        })
        .join("\n\n");
      write(`${base}/index.mdx`, `${index}\n${intro}\n${toc}\n`);
      for (const section of sections) {
        const items = headings(section).map((heading) => heading.replaceAll("`", ""));
        write(
          `${base}/${slug(section.title)}.mdx`,
          `${front({
            title: `${sdk.name} SDK: ${section.title}`,
            sidebarTitle: section.title,
            description: items.length
              ? describe(`${section.title} of the ${sdk.name} TypeScript SDK`, items)
              : `${section.title} in ${sdk.pkg}: signatures, parameters, return types and examples.`,
          })}\n{/* Generated by .github/scripts/sync-sdk-reference.mjs from ${source}. Edit that file instead. */}\n\n${render([section], links)}\n`,
        );
      }
      for (const file of existsSync(base) ? readdirSync(base) : []) {
        const path = `${base}/${file}`;
        if (generated.has(path)) continue;
        changed.push(path);
        docs.redirects.push({ source: `/${path.replace(/\.mdx$/, "")}`, destination: `/${base}` });
        if (!check) rmSync(path);
      }
      const nav = group(docs.navigation, `${base}/index`);
      if (!nav) throw new Error(`docs.json has no group with the root ${base}/index`);
      nav.pages = sections.map((section) => pageOf(section).slice(1));
    } else {
      write(`${base}.mdx`, `${index}\n${intro}\n${render(sections.map((section) => ({ ...section, heading: true })), links)}\n`);
    }
  } catch (error) {
    failures.push(`${sdk.name}: ${error.message}`);
  }
}

const overview = "developer-guides/index.mdx";
if (existsSync(overview)) {
  const rows = SDKS.filter(({ product }) => versions.has(product)).map(
    ({ product, name, pkg, repo }) => {
      const { version, client } = versions.get(product);
      return `| [${name}](/developer-guides/${product}) | [\`${pkg}\`](https://www.npmjs.com/package/${pkg}) | \`${version}\` | ${client} | [Source](https://github.com/MeteoraAg/${repo}) |`;
    },
  );
  const table = ["| Product | Package | Latest | Built On | Code |", "| --- | --- | --- | --- | --- |", ...rows].join("\n");
  write(
    overview,
    readFileSync(overview, "utf8").replace(
      /({\/\* versions:start \*\/})[\s\S]*({\/\* versions:end \*\/})/,
      (_, start, end) => `${start}\n\n${table}\n\n${end}`,
    ),
  );
}

write("docs.json", `${JSON.stringify(docs, null, 2)}\n`);

for (const failure of failures) console.log(`::error::${failure}`);
console.log(changed.length ? `${check ? "Out of date" : "Updated"}:\n${changed.join("\n")}` : "Every SDK reference is up to date.");
if (failures.length || (check && changed.length)) process.exit(1);
