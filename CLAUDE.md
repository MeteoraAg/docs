# Documentation for Meteora

Mintlify's agent does not read this file. When you change a rule here, change it in `.mintlify/AGENTS.md` too.

## Working relationship

- You can push back on ideas-this can lead to better documentation. Cite sources and explain your reasoning when you do so
- ALWAYS ask for clarification rather than making assumptions
- NEVER lie, guess, or make up information

## Project context

### Documentation purpose

Meteora builds liquidity pools and DeFi infrastructure on Solana. This documentation serves:

- Developers integrating Meteora's products
- Projects launching tokens using Meteora's pools
- Users understanding Meteora's products
- Partners building on top of Meteora's infrastructure

### Technical products

Core products documented:

- **DLMM (Dynamic Liquidity Market Maker)**: Concentrated liquidity with bin-based architecture, dynamic fees, zero-slippage bins
- **DLMM Pro**: Concentrated liquidity with ticks, multi-range NFT positions and on-chain limit orders. In beta
- **DAMM v2 (Dynamic AMM)**: Constant product AMM with position NFTs and launch fee schedules
- **DBC (Dynamic Bonding Curve)**: Customizable virtual curves for token launches
- **Alpha Vault**: Anti-sniper mechanism for token launches
- **Presale Vault**: Fixed Price, FCFS and Pro Rata token sales
- **Met Lock**: Token vesting locks, one by one or in batches from a Merkle root. Jupiter Lock is now Meteora Lock, or Met Lock for short
- **Dynamic Fee Sharing**: Splits claimed fees between wallets
- **Zap**: Deposits and withdrawals with any token
- **Anti-Sniper Suite (A.S.S.)**: Fee scheduler and other anti-bot tools

DAMM v1, Dynamic Vault and Stake2Earn are no longer documented. Do not add pages for them.

### Documentation structure

- Format: MDX files with YAML frontmatter
- Config: docs.json for navigation, theme, settings
- Components: Mintlify components (Card, CardGroup, Steps, Note, Warning, Info, etc.)
- Organization:
  - `/get-started` - Introduction and how to choose a product
  - `/user-guides` - Guides to the Meteora app
  - `/core-products` - DLMM, DLMM Pro, DAMM v2 and DBC
  - `/helper-products` - Alpha Vault, Dynamic Fee Sharing, Met Lock, Presale Vault and Zap
  - `/developer-guides` - Build guides, programs, SDKs and changelogs
  - `/api-reference` - REST APIs
  - `/invent` - Meteora Invent
  - `/protocol` - Protocol revenue and the MET token
  - `/resources` - Security, audits, brand kit and legal

## Content strategy

- Document just enough for user success - not too much, not too little
- Prioritize accuracy and usability of information
- Make content evergreen when possible
- Search for existing information before adding new content. Avoid duplication unless it is done for a strategic reason
- Check existing patterns for consistency
- Start by making the smallest reasonable changes

## Meteora-specific conventions

### Technical terminology

Use these terms consistently:

- "Launch Pool" not "launch pool" when referring to the product
- "Dynamic AMM" or "DAMM" not "dynamic amm"
- "DLMM" not "dlmm" or "Dlmm"
- "Alpha Vault" not "alpha vault"
- "Anti-Sniper Suite" or "A.S.S." for the toolkit
- "liquidity provider" or "LP" for users providing liquidity
- "position" for LP holdings in pools
- "bin" for DLMM price ranges
- "permissionless" not "permission-less"

### Code patterns

The DLMM, DLMM Pro, DAMM v2, DBC, Met Lock and Zap SDKs are built on `@solana/kit`. The Alpha Vault, Presale Vault and Dynamic Fee Sharing SDKs are built on `@solana/web3.js`. Use the client that the SDK needs:

```typescript
import { createSolanaRpc } from "@solana/kit";
import { DlmmProClient } from "@meteora-ag/dlmm-pro-sdk";

const client = new DlmmProClient(createSolanaRpc("https://api.mainnet-beta.solana.com"));
```

Kit builders return `{ instructions }`. The caller builds, signs and sends the transaction.

### Program IDs

Always use mainnet program IDs in examples unless specifically for devnet:

- DLMM: `LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo`
- DLMM Pro: `dPro1D5wiqnGMH8vMDG23jh35btTHoWdyqXjqkqxe8n`
- DAMM v2: `cpamdpZCGKUy5JxQXB4dcpGPiikHawvSWAd6mEn1sGG`
- DBC: `dbcij3LWUppWqq96dh6gJWwBifmcGfLSB5D4DuSMaqN`
- Alpha Vault: `vaU6kP7iNEGkbmPkLmZfGwiGxd4Mob24QQCie5R9kd2`
- Met Lock: `LocpQgucEQHbqNABEYvBvwoxCPsSbG91A1QaQhQQqjn`

### API endpoints

Use production hosts only. `.github/scripts/sources.mjs` lists every documented API, and `api-reference/index.mdx` lists the base URLs and rate limits.

### Generated pages

Do not edit these by hand. The scripts in `.github/scripts` write them, and the README explains how to run them.

- `api-reference/*/openapi.json` and the endpoint table in each API's `overview.mdx`
- The SDK reference pages of DLMM Pro, DAMM v2, DBC, Met Lock, Dynamic Fee Sharing and Zap
- The version table in `developer-guides/index.mdx`

### App replicas

User guides show the app with animated replicas from `/snippets/replica`, such as `<DlmmPosition />`. Prefer a replica to a screenshot. Keep replicas and the steps in the app out of product pages, which link to the user guide instead. Match the live app exactly: its wording, spacing and colors. Wrap every class name in `tw()`, because Mintlify rewrites plain Tailwind names, then run `npm run build` in `.github/replica` and commit `app-replica.css`.

### Product charts

Product pages explain their settings with interactive charts from `/snippets/widgets`, such as `<FeeSplit product="dlmm" />`. Build a new one from the parts in `kit.jsx`. Call those parts as functions, such as `panel(...)`, because Mintlify does not render a component that one snippet imports from another.

AI agents read the Markdown copy of a page, which has no charts. When a chart holds facts that the text does not give, add them as a table in `<Visibility for="agents">` and change both together. Put sentences about sliders, tabs or Play in `<Visibility for="humans">`.

Charts look like the Meteora app, which has one dark theme. Their styles are in `/charts.css` and their colors in `kit.jsx`. Token X or the base token is purple (`TOKEN_X`) and sits at the right of the price. Token Y or the quote token is cyan (`TOKEN_Y`) and sits at the left. List token X first in a legend. Do not write new colors or sizes into a chart.

`plot({ look })` draws the plot as the app does:

- `bars`: DLMM bins, with the pool price as a line
- `squares`: DLMM Pro liquidity, in rows of squares
- `range`: a DAMM v2 price range, with the share of each token at every price
- `fee`: a fee schedule, as one stepped line in `FEE`
- `curve`: a bonding curve or vesting schedule, in `ORANGE` up to now and dashed gray after it

Draw one curve in a fee or curve chart. Put what it is compared with in a number above the chart.

A chart opens on the worked example of its page, so change the numbers in both places. Write the example in the text as well, because the Markdown copy of a page has no chart.

### MET and revenue figures

MET and revenue figures come from [Meteora Investor Relations](https://ir.meteora.ag). Give a figure only when it cannot change, such as an allocation or the buybacks of a past quarter, and name its period. Link to `/protocol/statistics` for the MET price, supply and stake and for daily volume, which it loads live. Link to the site for the circulating supply, the MET bought back so far and monthly revenue. `.github/scripts/check-met.mjs` compares the tokenomics page with the site every day.

## Frontmatter requirements for pages

- title: Clear, descriptive page title
- description: One sentence of 80 to 160 characters that names the product and is not used on another page. `llms.txt` shows AI agents only the title and this sentence, so say what the page answers
- keywords: On product pages, the other words people search for, such as "anti-sniper fee"
- Additional fields as needed (icon, iconType for cards)

## Writing standards

### Voice and tone

- Second-person voice ("you")
- Professional but accessible
- Action-oriented for guides
- Explain "why" not just "how"

### Structure patterns

For integration guides:

1. Introduction with product context
2. Prerequisites/dependencies
3. Installation steps
4. Code examples with explanations
5. Common configurations
6. Troubleshooting/notes

For product overviews (`core-products/*/what-is-*`, `helper-products/*/what-is-*`):

1. What the reader gets, in two short paragraphs
2. Why [product]? Cards for the features, each titled with its benefit
3. How [product] Works, with a diagram and a worked example with real numbers
4. The settings and choices that matter
5. What You Can Build With [product]
6. Limits
7. Next Steps

For feature pages of a product:

1. What the reader gets, in one short paragraph
2. The feature at work: a chart or a Mermaid diagram, with a small table of the numbers worth quoting
3. When to pick it, then the settings with their effect and limit
4. What cannot be changed later and what can lose money
5. Next Steps, with a link to the SDK example

Show each idea once. Within a product, each explanation, example, table and chart has one page, and other pages link to it. A card on the overview page may name the benefit in one or two sentences. What is the same for several products, such as applying for a token badge, gets one shared page. Use a chart where a setting changes a curve, a split or a timeline, and a diagram where there is a flow.

Product pages (`core-products`, `helper-products`) are for people who choose, use or pay for the product. Before you add a sentence, check that it changes what a reader would choose, do, pay, earn, risk or trust:

- Describe what a reader can do on mainnet today. When a release removes or deprecates a feature, take it off the product pages in the same pull request and redirect its page. The program reference, the SDK reference and the changelog keep the "Deprecated from release X" note and how to read old accounts. Take it out of every other developer page.
- Instruction, argument, error and account names, account sizes, storage layouts and events go in `/developer-guides/[product]/program`. A settings table can name the field that the SDK takes.
- Code samples go in `/developer-guides/[product]/typescript-sdk` and the math goes in `/developer-guides/[product]/formulas`. Link to them.
- Give every product the same sections where it has the feature: positions, limit orders, launch pools, Token 2022 support and a "[product] Fees" group with an overview and one page per fee type.
- When Meteora can change something about a pool or a token after launch, say what in one plain sentence. Leave out operator instructions and permissions.

For build guides (`/developer-guides/build`): one complete program. Name the file on every code block (```` ```typescript bot.ts ````), list every package in an `npm install` line and show real output. When a guide builds a file in steps, repeat the whole file under Run It in `<Accordion title="Complete bot.ts">` inside `<Visibility for="humans">`. The checker fails when the two differ.

For SDK pages (Getting Started, Examples and the quickstart on each product overview): one complete, named file per task, with every import, that a reader can save and run. No placeholders such as `"..."` or `POOL_ADDRESS` in a file: use a live mainnet address, find the account through the SDK or take `process.argv[2]`. Follow each file with its run command and its real output. Every file imports `rpc` or `connection`, `wallet` and `send` from `setup.ts`. That file and the other shared blocks live in `/snippets/sdk`, so change them there. `developer-guides/dlmm/typescript-sdk` is the model.

`node .github/scripts/check-guides.mjs` joins the named blocks of these pages and type-checks them against npm. Add `--out folder` to keep the files, then run each one on a local copy of mainnet with Surfpool `1.12.0` or later before you publish the page. Never send a mainnet transaction to test a page.

Put a `<Prompt>` for AI agents at the top of each Getting Started page, inside `<Visibility for="humans">`. Put URLs, commands and file names in it in backticks, or the copy button turns the URLs into Markdown links.

### Titles

- Name the topic or the result: "Fee Schedule", "Buying 25 SOL Across Three Bins"
- H2 and H3 in Title Case
- No first-person titles, no coaching ("Know the Limits") and no questions other than "Why [product]?"
- No "You want | Use" tables. Name the columns after what they hold

### House style

`.vale.ini` and `styles/Meteora` hold the punctuation, terms and filler rules. Run `vale --glob='*.{md,mdx}' .` before you open a pull request.

### Code documentation

- Language tags on all code blocks
- Include imports in examples
- Show both TypeScript and Rust where applicable
- Comment complex operations
- Use realistic values in examples

### Visual elements

- Alt text on all images
- Diagrams for complex flows
- Screenshots for UI references
- CardGroups for related links

### Links and references

- Relative paths for internal links
- Full URLs for external resources
- Link to GitHub repos for SDKs
- Reference API docs where relevant

### Moving or deleting pages

A page's URL comes from its file path. An API endpoint's URL comes from its tag and summary in `openapi.json`. When you change or remove either one, add a redirect from the old URL to `redirects` in `docs.json` in the same pull request. The Redirects check fails without it.

## Common documentation patterns

### SDK installation

Install every Meteora SDK with `@latest`. Give other packages the major version that the SDK needs, such as `@solana/kit@8` or `@solana/web3.js@1`:

```bash
npm install @meteora-ag/[sdk-name]@latest @solana/kit@8
# or
pnpm add @meteora-ag/[sdk-name]@latest @solana/kit@8
# or
yarn add @meteora-ag/[sdk-name]@latest @solana/kit@8
```

### Feature cards

```mdx
<CardGroup cols={2}>
  <Card title="Feature Name" icon="icon-name" iconType="solid">
    Brief description of the feature and its benefits.
  </Card>
</CardGroup>
```

### Step-by-step guides

```mdx
<Steps>
  <Step title="Action verb + description">
    Detailed explanation of this step.
  </Step>
</Steps>
```

### Important notes

```mdx
<Note>For general important information</Note>

<Warning>For potential issues or gotchas</Warning>

<Info>For supplementary information</Info>
```

## Git workflow

- NEVER use --no-verify when committing
- Ask how to handle uncommitted changes before starting
- Create a new branch when no clear branch exists for changes
- Commit frequently throughout development
- NEVER skip or disable pre-commit hooks

## Do not

- Skip frontmatter on any MDX file
- Use absolute URLs for internal links
- Include untested code examples
- Make assumptions - always ask for clarification
- Create duplicate content without strategic reason
- Use inconsistent terminology
- Mix mainnet and devnet examples without clear labels
- Omit error handling in code examples
- Create overly technical content without context
- Use hype or claims you cannot back with a fact. Sell a product with what it does
