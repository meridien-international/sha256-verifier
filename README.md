# sha256-verifier

Client-side cryptographic integrity verification utility (`Web Crypto API` / Node.js `crypto.subtle`) and deterministic parametric EBITDA erosion computation published by **Méridien International**.

## Scope

1. **`verifyDocumentHash(buffer, expectedHex)`** — Computes the local `SHA-256` digest of technical notes and audit manifests in-browser without transmitting files to an external server.
2. **`computeAnnualEbitdaLeakage({ E, Q, tau, c, P, m })`** — Evaluates annualized auditable cash-flow erosion across multi-site networks (`F = E × Q × 12 × τ × c × P × m`), strictly excluding notional administrative time savings at constant payroll.

## Usage

```js
import { verifyDocumentHash, computeAnnualEbitdaLeakage } from "./index.mjs";

const annualLeakageEur = computeAnnualEbitdaLeakage({
  E: 24,    // Operating sites
  Q: 420,   // Monthly qualified inbound flows per site
  tau: 0.18, // Uncaptured / delayed treatment ratio
  c: 0.22,  // Historical conversion rate
  P: 1450,  // Average gross transaction value (EUR)
  m: 0.38,  // Direct contribution margin ratio
});
```

## Reference Technical Notes (Zenodo / CERN)

- **Note 01** — `10.5281/zenodo.24667446`
- **Note 03** — `10.5281/zenodo.24667475`
- **Note 07** — `10.5281/zenodo.24667477`

## License

MIT — [Méridien International](https://www.meridien-international.com)
