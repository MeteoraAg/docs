---
name: meteora-docs
description: Build on Meteora, Solana's liquidity layer. Use when choosing between DLMM v1, DLMM Pro, DAMM v2 and Dynamic Bonding Curve (DBC), launching a token or a launchpad, quoting and sending swaps, managing liquidity positions, placing limit orders, claiming or sharing fees, running a presale or an Alpha Vault, zapping, or reading pool, position and PnL data from Meteora's SDKs and REST APIs.
license: MIT
compatibility: The TypeScript SDKs need Node.js and a Solana RPC endpoint. The REST APIs need no key.
metadata:
  author: MeteoraAg
  homepage: https://docs.meteora.ag
---

# Build on Meteora

Meteora runs liquidity pools and launch tools on Solana. This skill tells you which product, package and page to use. Read the linked page before you write code. Every page is available as Markdown: add `.md` to its URL.

## Choose a Product

| The user wants to | Use | Read |
| --- | --- | --- |
| Launch a new token on a bonding curve, or run a launchpad | DBC | https://docs.meteora.ag/core-products/dbc/what-is-dbc |
| Create a pool that needs little upkeep, with a launch fee schedule | DAMM v2 | https://docs.meteora.ag/core-products/damm-v2/what-is-damm-v2 |
| Place liquidity in exact price bins, or place limit orders | DLMM v1 | https://docs.meteora.ag/core-products/dlmm/what-is-dlmm |
| Use price ticks, or put several ranges in one position (beta) | DLMM Pro | https://docs.meteora.ag/core-products/dlmm-pro/what-is-dlmm-pro |
| Sell tokens before a pool exists | Presale Vault | https://docs.meteora.ag/helper-products/presale-vault/what-is-presale-vault |
| Let supporters buy before public trading opens | Alpha Vault | https://docs.meteora.ag/helper-products/alpha-vault/what-is-alpha-vault |
| Lock team, investor or airdrop tokens with vesting | Met Lock | https://docs.meteora.ag/helper-products/met-lock/what-is-met-lock |
| Split fees between wallets | Dynamic Fee Sharing | https://docs.meteora.ag/helper-products/dynamic-fee-sharing/what-is-dynamic-fee-sharing |
| Enter or leave a position with one token | Zap | https://docs.meteora.ag/helper-products/zap/what-is-zap |

If the user is unsure, compare the pools at https://docs.meteora.ag/get-started/choosing-a-product.

## Choose How to Build

- **Transactions, quotes and exact on-chain state:** a TypeScript SDK.
- **Lists, rankings, charts, history and PnL:** the REST APIs at https://docs.meteora.ag/api-reference.
- **Quotes inside a Rust service, or calls from another program:** the Rust pages under each product in https://docs.meteora.ag/developer-guides.
- **A launch from a config file, without code:** Meteora Invent at https://docs.meteora.ag/invent/launch-pools.

## Packages

| Product | Package | Solana client |
| --- | --- | --- |
| DLMM Pro | `@meteora-ag/dlmm-pro-sdk` | `@solana/kit` |
| DLMM v1 | `@meteora-ag/dlmm` | `@solana/kit` |
| DAMM v2 | `@meteora-ag/cp-amm-sdk` | `@solana/kit` |
| DBC | `@meteora-ag/dynamic-bonding-curve-sdk` | `@solana/kit` |
| Presale Vault | `@meteora-ag/presale` | `@solana/web3.js` |
| Alpha Vault | `@meteora-ag/alpha-vault` | `@solana/web3.js` |
| Met Lock | `@meteora-ag/met-lock-sdk` | `@solana/kit` |
| Dynamic Fee Sharing | `@meteora-ag/dynamic-fee-sharing-sdk` | `@solana/web3.js` |
| Zap | `@meteora-ag/zap-sdk` | `@solana/web3.js` |

Current versions, program addresses and older majors that support `@solana/web3.js`: https://docs.meteora.ag/developer-guides.

## Start From Working Code

- Token launchpad: https://docs.meteora.ag/developer-guides/build/token-launchpad
- Swap integration: https://docs.meteora.ag/developer-guides/build/swap-integration
- DLMM v1 rebalancing bot: https://docs.meteora.ag/developer-guides/build/rebalancing-bot
- Portfolio dashboard: https://docs.meteora.ag/developer-guides/build/portfolio-dashboard
- Code for a single task: https://docs.meteora.ag/developer-guides/build

## Rules

- Check the installed SDK version before you write code. `@meteora-ag/dlmm` 2, `@meteora-ag/cp-amm-sdk` 2, `@meteora-ag/dynamic-bonding-curve-sdk` 3 and `@meteora-ag/dlmm-pro-sdk` 0.3 take Kit signers, addresses and RPC clients. Code for earlier versions does not compile against them.
- Kit builders return `{ instructions }`. Your code sets the fee payer and blockhash, signs and sends.
- Token amounts are integers in the token's smallest unit. Read the decimals from the mint.
- Quote right before you send, and always set a minimum output or a slippage limit.
- Refresh the pool state before each quote or transaction.
- The REST APIs are for reading. Do not take a swap's minimum output from them.
- Take instruction arguments, account names and API fields from the docs. Do not guess them.
- Never ask for, print or store a private key. Try a change on devnet or a local fork first, and get the user's approval before you send a mainnet transaction.

## Related

- Search these docs from your editor: the MCP server at https://docs.meteora.ag/mcp
- Run launches and pool actions from the command line: the `meteora` skill at https://github.com/MeteoraAg/meteora-invent/tree/main/skills/meteora
