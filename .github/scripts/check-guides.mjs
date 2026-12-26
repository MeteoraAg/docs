// Type-checks the build guides. Each guide's code blocks are joined by file name and compiled against the
// packages its own `npm install` lines name, so a guide fails here when an SDK release breaks it.
// Usage: node .github/scripts/check-guides.mjs [guide...]
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const DIR = "developer-guides/build";
const only = process.argv.slice(2);
const guides = readdirSync(DIR)
  .map((file) => file.replace(/\.mdx$/, ""))
  .filter((guide) => guide !== "index" && (!only.length || only.includes(guide)));

let failed = false;
for (const guide of guides) {
  const page = readFileSync(`${DIR}/${guide}.mdx`, "utf8");
  const files = {};
  for (const [, file, code] of page.matchAll(/^```typescript (\S+\.ts)\n([\s\S]*?)^```$/gm)) {
    files[file] = `${files[file] ?? ""}${code}\n`;
  }
  const packages = [...page.matchAll(/^npm install (.+)$/gm)].flatMap(([, args]) => args.split(" ").filter((arg) => !arg.startsWith("-")));
  if (!Object.keys(files).length || !packages.some((name) => /^typescript(@|$)/.test(name))) {
    console.log(`::error file=${DIR}/${guide}.mdx::No named TypeScript blocks, or no typescript in its npm install lines`);
    failed = true;
    continue;
  }

  const folder = mkdtempSync(join(tmpdir(), `${guide}-`));
  const run = (command, args) => execFileSync(command, args, { cwd: folder, encoding: "utf8", stdio: "pipe" });
  try {
    writeFileSync(join(folder, "package.json"), '{ "private": true, "type": "module" }\n');
    for (const [file, code] of Object.entries(files)) {
      mkdirSync(dirname(join(folder, file)), { recursive: true });
      writeFileSync(join(folder, file), code);
    }
    run("npm", ["install", "--ignore-scripts", "--no-audit", "--no-fund", ...packages]);
    const options = "--noEmit --strict --skipLibCheck --target es2022 --module esnext --moduleResolution bundler --types node";
    run("npx", ["--no-install", "tsc", ...options.split(" "), "--allowImportingTsExtensions", ...Object.keys(files)]);
    console.log(`${guide}: ${Object.keys(files).join(", ")} compiles`);
  } catch (error) {
    console.log(`::error file=${DIR}/${guide}.mdx::${guide} does not compile\n${error.stdout ?? ""}${error.stderr ?? error.message}`);
    failed = true;
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}
if (failed) process.exit(1);
