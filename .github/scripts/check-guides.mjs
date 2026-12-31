// Type-checks the code on the developer pages. A page's named code blocks are joined by file name and compiled
// against the packages its own `npm install` lines name, so a page fails here when an SDK release breaks it.
// Usage: node .github/scripts/check-guides.mjs [--out folder] [page...]
//   page   A path under developer-guides, such as dlmm/typescript-sdk/examples. All pages when left out.
//   --out  Keeps each page's files in this folder, installed and ready to run.
import { execFile } from "node:child_process";
import { existsSync, globSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { parseArgs, promisify } from "node:util";

const DIR = "developer-guides";
const PAGES = ["build/!(index).mdx", "*/index.mdx", "*/typescript-sdk/!(reference).mdx"];
const TSCONFIG = {
  compilerOptions: {
    target: "es2022",
    module: "esnext",
    moduleResolution: "bundler",
    allowImportingTsExtensions: true,
    types: ["node"],
    strict: true,
    skipLibCheck: true,
    noEmit: true,
  },
};
// A value the reader would have to fill in: "...", "POOL_ADDRESS"
const PLACEHOLDER = /["'](?:\.\.\.|[A-Z]+(?:_[A-Z]+)+)["']/;

const run = promisify(execFile);
const { values, positionals } = parseArgs({ allowPositionals: true, options: { out: { type: "string" } } });
const pages = positionals.length
  ? positionals.map((page) => page.replace(/\.mdx$/, ""))
  : PAGES.flatMap((pattern) => globSync(pattern, { cwd: DIR }))
      .map((file) => file.replace(/\.mdx$/, ""))
      .filter((page) => !["build/index", "build-with-ai/index"].includes(page))
      .sort();

function readPage(page) {
  let text = readFileSync(`${DIR}/${page}.mdx`, "utf8");
  for (const [, name, snippet] of text.matchAll(/^import (\w+) from "\/(snippets\/\S+\.mdx)";$/gm)) {
    text = text.replaceAll(`<${name} />`, () => readFileSync(snippet, "utf8"));
  }
  // A guide that builds a file step by step repeats it whole in an accordion, which has to match the steps
  const complete = {};
  text = text.replaceAll(/<Accordion title="Complete (\S+)">\n```\w+ \S+\n([\s\S]*?)^```$/gm, (_, file, code) => {
    complete[file] = code;
    return "";
  });
  const files = {};
  for (const [, indent, file, code] of text.matchAll(/^( *)```\w+ (\S*\.(?:tsx?|json|env|html|css))\n([\s\S]*?)^\1```$/gm)) {
    files[file] = `${files[file] ?? ""}${code.replaceAll(new RegExp(`^${indent}`, "gm"), "")}\n`;
  }
  for (const [file, code] of Object.entries(complete)) {
    if (files[file]?.trim() !== code.trim()) throw new Error(`The complete ${file} differs from its steps`);
  }
  const packages = [...text.matchAll(/^ *npm install (.+)$/gm)]
    .flatMap(([, args]) => args.split(" "))
    .filter((arg) => !arg.startsWith("-"));
  return { files, packages: [...new Set(packages)] };
}

async function check(page) {
  const { files, packages } = readPage(page);
  const scripts = Object.keys(files).filter((file) => /\.tsx?$/.test(file));
  if (!scripts.length) throw new Error("No code block names a TypeScript file");
  const unfinished = scripts.filter((file) => PLACEHOLDER.test(files[file]));
  if (unfinished.length) throw new Error(`Placeholder values in ${unfinished.join(", ")}`);

  const folder = values.out
    ? resolve(values.out, page.replaceAll("/", "-"))
    : mkdtempSync(join(tmpdir(), `${page.replaceAll("/", "-")}-`));
  try {
    const all = { "package.json": '{ "private": true, "type": "module" }\n', "tsconfig.json": JSON.stringify(TSCONFIG), ...files };
    for (const [file, code] of Object.entries(all)) {
      if (file === "package.json" && existsSync(join(folder, file))) continue;
      mkdirSync(dirname(join(folder, file)), { recursive: true });
      writeFileSync(join(folder, file), code);
    }
    const options = { cwd: folder, maxBuffer: 1 << 26 };
    await run("npm", ["install", "--ignore-scripts", "--no-audit", "--no-fund", ...packages, "tsx", "typescript", "@types/node"], options);
    await run("npx", ["--no-install", "tsc", "--project", "."], options);
    return `${page}: ${scripts.join(", ")}`;
  } finally {
    if (!values.out) rmSync(folder, { recursive: true, force: true });
  }
}

let failed = false;
const fail = (page, message) => {
  console.log(`::error file=${DIR}/${page}.mdx::${message}`);
  failed = true;
};

const queue = [...pages];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let page = queue.shift(); page; page = queue.shift()) {
      try {
        console.log(await check(page));
      } catch (error) {
        fail(page, `${error.message}\n${error.stdout ?? ""}`);
      }
    }
  }),
);

if (failed) process.exit(1);
