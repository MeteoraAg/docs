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

- **DLMM v1 (Dynamic Liquidity Market Maker)**: Concentrated liquidity with bin-based architecture, dynamic fees, zero-slippage bins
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
  - `/core-products` - DLMM v1, DLMM Pro, DAMM v2 and DBC
  - `/helper-products` - Alpha Vault, Dynamic Fee Sharing, Met Lock, Presale Vault and Zap
  - `/developer-guides` - Build guides, programs, SDKs and changelogs
  - `/api-reference` - REST APIs
  - `/invent` - Meteora Invent
  - `/agents` - Docs for AI agents
  - `/protocol` - MET token and protocol revenues
  - `/resources` - Audits, security, legal and brand kit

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
- "DLMM v1" not "DLMM", "dlmm" or "Dlmm". Keep "DLMM" for the `DLMM` SDK class, for labels quoted from the app and in legal pages
- "Alpha Vault" not "alpha vault"
- "Anti-Sniper Suite" or "A.S.S." for the toolkit
- "liquidity provider" or "LP" for users providing liquidity
- "position" for LP holdings in pools
- "bin" for DLMM v1 price ranges
- "permissionless" not "permission-less"

### Code patterns

The DLMM v1, DLMM Pro, DAMM v2, DBC and Met Lock SDKs are built on `@solana/kit`. The Alpha Vault, Presale Vault, Dynamic Fee Sharing and Zap SDKs are built on `@solana/web3.js`. Use the client that the SDK needs:

```typescript
import { createSolanaRpc } from "@solana/kit";
import { DlmmProClient } from "@meteora-ag/dlmm-pro-sdk";

const client = new DlmmProClient(createSolanaRpc("https://api.mainnet-beta.solana.com"));
```

Kit builders return `{ instructions }`. The caller builds, signs and sends the transaction.

### Program IDs

Always use mainnet program IDs in examples unless specifically for devnet:

- DLMM v1: `LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo`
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

User guides show the app with animated replicas from `/snippets/replica`, such as `<DlmmPosition />`. Prefer a replica to a screenshot. Match the live app exactly: its wording, spacing and colors. Wrap every class name in `tw()`, because Mintlify rewrites plain Tailwind names, then run `npm run build` in `.github/replica` and commit `app-replica.css`.

## Frontmatter requirements for pages

- title: Clear, descriptive page title
- description: Concise summary for SEO/navigation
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

For feature pages: what the feature does for the reader, how it works, an example with numbers, the settings and their limits, then the SDK call. Use an interactive widget from `/snippets/widgets` where a setting changes a curve or a split.

For build guides (`/developer-guides/build`): one complete program. Name the file on every code block (```` ```typescript bot.ts ````), list every package in an `npm install` line and show real output. `node .github/scripts/check-guides.mjs` joins the blocks and type-checks them against npm.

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

Install the SDK with its Solana client, `@solana/kit` or `@solana/web3.js`:

```bash
npm install @meteora-ag/[sdk-name] @solana/kit
# or
pnpm add @meteora-ag/[sdk-name] @solana/kit
# or
yarn add @meteora-ag/[sdk-name] @solana/kit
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
