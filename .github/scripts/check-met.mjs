// Fails when the MET tokenomics page is behind Meteora Investor Relations.
// Usage: node .github/scripts/check-met.mjs
import { readFileSync } from "node:fs";

const SITE = "https://ir.meteora.ag";
const PAGE = "protocol/met/tokenomics.mdx";
const SUPPLY_AT_TGE = 1_000_000_000;
// Holders burn small amounts of their own MET. A larger drop is a burn that belongs in the table.
const HOLDER_BURNS = 100_000;

async function read(url, retries = 3) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    if (!response.ok) throw new Error(`${url} answered ${response.status}`);
    return await response.text();
  } catch (error) {
    if (!retries) throw error;
    await new Promise((resolve) => setTimeout(resolve, 5_000));
    return read(url, retries - 1);
  }
}

const page = readFileSync(PAGE, "utf8");
const toNumber = (text) => Number(text.replaceAll(",", ""));

// The site has no API for its wallets, reports and buyback spending. They are in the scripts of its page.
const scripts = new Set((await read(SITE)).match(/\/_next\/static\/chunks\/[^"\\]+\.js/g));
const site = (await Promise.all([...scripts].map((path) => read(SITE + path)))).join("\n");
const wallets = [...site.matchAll(/"name":"([^"]+)","address":"(\w{32,44})"/g)];
const report = site.match(/"reportUrl":"(\/assets\/[^"]+\.pdf)"/)?.[1];
const spent = site.match(/"key":"total_usdc_spent_bbs"[^}]*?"value":"(\d+)"/)?.[1];
const { totalSupply } = JSON.parse(await read(`${SITE}/api/met-price`));
if (!wallets.length || !report || !spent || !(totalSupply > 0)) {
  throw new Error(`${SITE} has changed. Update the patterns in this script.`);
}

const spentOnPage = toNumber(page.match(/\*\*Total\*\* \| \*\*([\d,]+)\*\*/)[1]);
const burned = [...page.matchAll(/\| ([\d,]+) MET \| \[Announcement/g)].reduce((sum, [, met]) => sum + toNumber(met), 0);

const problems = wallets
  .filter(([, , address]) => !page.includes(address))
  .map(([, name, address]) => `Official Wallets has no ${name} (${address}).`);
if (!page.includes(SITE + report)) problems.push(`Buybacks does not use the newest report: ${SITE}${report}`);
if (spentOnPage !== Number(spent)) problems.push(`Buybacks says ${spentOnPage} USDC was spent. The site says ${spent}.`);
if (SUPPLY_AT_TGE - burned - totalSupply > HOLDER_BURNS) {
  problems.push(`Token Burns adds up to ${burned} MET, but the supply is ${totalSupply}.`);
}

if (problems.length) {
  console.error(`${PAGE} is out of date:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`${PAGE} matches ${SITE}.`);
