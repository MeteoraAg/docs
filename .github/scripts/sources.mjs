// Where the generated parts of the docs come from. Public repositories and production hosts only.

// The API specs and the SDK docs write DLMM. The docs write DLMM v1.
export const nameDlmmV1 = (text) => text.replace(/\bDLMM\b(?!\s+(?:Pro|v1)\b)/g, "DLMM v1");

export const APIS = [
  { dir: "dlmm-pro", url: "https://dlmm-pro.datapi.meteora.ag", title: "DLMM Pro API" },
  { dir: "dlmm", url: "https://dlmm.datapi.meteora.ag", title: "DLMM v1 API" },
  { dir: "damm-v2", url: "https://damm-v2.datapi.meteora.ag", title: "DAMM v2 API" },
  { dir: "dbc", url: "https://dbc.datapi.meteora.ag", title: "DBC API" },
  { dir: "pool-discovery", url: "https://pool-discovery-api.datapi.meteora.ag", title: "Pool Discovery API" },
  { dir: "portfolio", url: "https://portfolio.datapi.meteora.ag", title: "Portfolio API" },
  {
    dir: "dynamic-limit-order",
    url: "https://dynamic-limit-order.datapi.meteora.ag",
    title: "Dynamic Limit Order API",
    // This spec has no short endpoint names, so the page titles and URLs come from here.
    names: {
      "/dynamic_limit_order/quote": ["Quote", "Fits your prices to a pool's bins and splits the deposit between them. Builds nothing."],
      "/dynamic_limit_order/order": ["Build Order", "Returns simulated, unsigned transactions that place the order."],
      "/dynamic_limit_order/order/cancel": ["Cancel Order", "Returns unsigned transactions that cancel an order and reclaim its rent."],
    },
  },
];

// `path` is the package folder in the repository. `reference: true` means the folder has a docs.md that
// the SDK reference pages are generated from. The other SDKs keep a reference page written in this repository.
export const SDKS = [
  { product: "dlmm-pro", name: "DLMM Pro", pkg: "@meteora-ag/dlmm-pro-sdk", repo: "dlmm-pro-sdk", path: "", reference: true },
  { product: "dlmm", name: "DLMM v1", pkg: "@meteora-ag/dlmm", repo: "dlmm-sdk", path: "ts-client/" },
  { product: "damm-v2", name: "DAMM v2", pkg: "@meteora-ag/cp-amm-sdk", repo: "damm-v2-sdk", path: "", reference: true },
  {
    product: "dbc",
    name: "DBC",
    pkg: "@meteora-ag/dynamic-bonding-curve-sdk",
    repo: "dynamic-bonding-curve-sdk",
    path: "packages/dynamic-bonding-curve/",
    reference: true,
  },
  { product: "presale-vault", name: "Presale Vault", pkg: "@meteora-ag/presale", repo: "presale-sdk", path: "" },
  { product: "alpha-vault", name: "Alpha Vault", pkg: "@meteora-ag/alpha-vault", repo: "alpha-vault-sdk", path: "ts-client/" },
  { product: "met-lock", name: "Met Lock", pkg: "@meteora-ag/met-lock-sdk", repo: "met-lock-sdk", path: "", reference: true },
  {
    product: "dynamic-fee-sharing",
    name: "Dynamic Fee Sharing",
    pkg: "@meteora-ag/dynamic-fee-sharing-sdk",
    repo: "dynamic-fee-sharing-sdk",
    path: "",
    reference: true,
  },
  { product: "zap", name: "Zap", pkg: "@meteora-ag/zap-sdk", repo: "zap-sdk", path: "", reference: true },
];
