# Meteora Documentation

The source of [docs.meteora.ag](https://docs.meteora.ag).

## Preview Your Changes

You need Node.js 22.20 or later. Install the [Mintlify CLI](https://www.npmjs.com/package/mint), then run it from the folder that holds `docs.json`:

```bash
npm install --global mint
mint dev
```

Run the same checks as CI before you open a pull request:

```bash
mint validate --no-build
mint broken-links --check-anchors --check-redirects --check-snippets
node .github/scripts/check-guides.mjs
node .github/scripts/check-redirects.mjs origin/main HEAD
```

The last command compares commits, so commit first.

`check-guides.mjs` type-checks the code on the developer pages. To run that code yourself, keep the files of a page and run them on a local copy of mainnet with [Surfpool](https://github.com/solana-foundation/surfpool):

```bash
node .github/scripts/check-guides.mjs --out /tmp/pages dlmm/typescript-sdk/examples
```

The house style lives in `.vale.ini` and `styles/Meteora`. Install [Vale](https://vale.sh) and run `vale --glob='*.{md,mdx}' .` to check your wording.

## What Lives Where

| Folder | Contents |
| --- | --- |
| `get-started`, `core-products`, `helper-products` | What each product does and why |
| `user-guides` | How to use the app, with animated replicas |
| `developer-guides` | Build guides, docs for AI agents, programs, SDKs and changelogs |
| `api-reference` | REST APIs |
| `invent`, `protocol`, `resources` | Meteora Invent and its agent skill, MET and audits |
| `snippets/replica`, `assets/replica`, `app-replica.css` | The app replicas |
| `snippets/widgets`, `charts.css` | Interactive fee, liquidity and vesting charts in the style of the app |
| `snippets/sdk` | The setup files and tables that every SDK page shares |
| `snippets/invent` | The setup, token and mainnet steps that the Invent pages share |
| `.github/scripts` | The scripts that generate and check pages |
| `.github/replica` | The build for the app replica styles |
| `.mintlify/skills` | The skill that agents install from `docs.meteora.ag` |
| `.mintlify/Assistant.md` | Instructions for the chat assistant on the site |
| `.mintlify/AGENTS.md`, `.mintlify/automations` | Rules and automations for the Mintlify agent |
| `.vale.ini`, `styles` | House style |

## Generated Pages

Two scripts keep these pages in step with production. The Sync workflow runs both every day and pushes what changed to the `automation/sync` branch. GitHub Actions cannot open pull requests in this organization, so the run fails with a link to open it. You can also run the scripts yourself, with `--check` to only report.

| Script | Writes | From |
| --- | --- | --- |
| `sync-openapi.mjs` | API endpoint pages and tables | The production OpenAPI specs |
| `sync-sdk-reference.mjs` | SDK reference pages and the version table | `docs.md` in each SDK repository, and npm |

The same workflow runs `check-met.mjs`, which compares the MET tokenomics page with [Meteora Investor Relations](https://ir.meteora.ag). It fails when the site has a wallet, a token holder report or buyback spending that the page does not have, or when the supply drops by more than the burns on the page. Update `protocol/met/tokenomics.mdx` by hand when it does.

To add an API or an SDK, add it to `.github/scripts/sources.mjs`. To fix a generated SDK page, edit `docs.md` in the SDK repository and publish a release.

## App Replicas

Each file in `snippets/replica` holds the replicas for one area of the app, and a guide imports the one it needs:

```mdx
import { DlmmPosition } from "/snippets/replica/dlmm.jsx";

<DlmmPosition />
```

| File | Contents |
| --- | --- |
| `player.jsx` | The player: steps, cursor, camera and captions |
| `ui.jsx`, `icons.jsx`, `chart.jsx` | The header, buttons, inputs, icons and price chart that replicas share |
| The rest | One to three replicas each |

A replica is a list of steps. Each step has a title, a caption and a list of actions: `cam`, `to`, `click`, `drag`, `set`, `type` and `wait`.

Replicas use the app's own class names and color tokens, wrapped in `tw()`. After you change a class name, rebuild the stylesheet and commit it:

```bash
cd .github/replica
npm ci
npm run build
```

MDX only finds a component that is declared above the code that uses it, and Mintlify can change that order. `npm run check` reports a replica that would not show:

- `ui.jsx`, `chart.jsx` and `dlmm.jsx` call their parts as functions, as in `Icon({ n: "gear" })`.
- Every file declares a component before it uses it.
- A page imports one name from each file.

When the app changes, update the replica and compare it with the live page at desktop and phone width.

## Mintlify Automations

Each file in `.mintlify/automations` is one automation. It drafts a docs pull request when a pull request merges into `main` of its source repository, and never merges its own. Automations need an Enterprise plan.

| Automation | Runs for | Updates |
| --- | --- | --- |
| `sdk-releases` | An SDK pull request from a branch that starts with `sync`, such as `sync/release_0.2.6` | Changelogs, SDK guides, examples and program pages |
| `invent` | A change to the Studio config, the Studio commands, the agent skill or the Fun Launch site | Invent pages |
| `audits` | A report that is added, renamed or removed | Audits page |

To create them, run:

```bash
mint login
mint config set subdomain <your-subdomain>
mint automations create --file .mintlify/automations/sdk-releases.yaml
mint automations create --file .mintlify/automations/invent.yaml
mint automations create --file .mintlify/automations/audits.yaml
```

Then open each automation in the Mintlify dashboard. For each repository, expand **Show advanced options** and set **Listening to changes in** to the paths below. The automation then starts only when a pull request changes one of them. You cannot set this in the file.

| Repository | Paths |
| --- | --- |
| `alpha-vault-sdk`, `dlmm-sdk` | `idls` |
| `damm-v2-sdk`, `dlmm-pro-sdk`, `dynamic-bonding-curve-sdk`, `dynamic-fee-sharing-sdk`, `met-lock-sdk`, `presale-sdk`, `zap-sdk` | `src/idl` |
| `meteora-invent` | `studio/config`, `studio/src/commands`, `skills/meteora`, `scaffolds/fun-launch` |
| `audits` | `**/*.pdf` |

A change to a file does not change its automation. Delete it with `mint automations delete <id>` and create it again.

The Mintlify agent takes its rules from `.mintlify/AGENTS.md`. It does not read `CLAUDE.md`, so change a writing rule in both files.

Give the Mintlify GitHub App access to this repository, the SDK repositories, `meteora-invent` and `audits`. Do not give it access to a program repository.
