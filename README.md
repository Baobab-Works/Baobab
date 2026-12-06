<div align="center">

# 🌳 Baobab

**Permanent endowments on Stellar.**
Give once. The principal stays. The yield funds good work forever.

[![Built on Stellar](https://img.shields.io/badge/built%20on-Stellar-000000?logo=stellar)](https://stellar.org)
[![Soroban](https://img.shields.io/badge/contracts-Soroban%20%7C%20Rust-orange)](https://soroban.stellar.org)
[![NestJS](https://img.shields.io/badge/api-NestJS-E0234E?logo=nestjs)](https://nestjs.com)
[![Next.js](https://img.shields.io/badge/web-Next.js-000000?logo=nextdotjs)](https://nextjs.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

</div>

---

## What is Baobab?

The baobab is called the tree of life: it stores water for years and keeps giving
long after other trees give up. **Baobab** brings that idea to giving.

A community, school, alumni group, congregation or foundation creates an
**endowment**. Donors give USDC into it. The **principal is locked** and put to
work in a yield source. Only the **yield** can ever be spent, and it is paid out
to scholarships, clinics or community projects through grants that trustees
approve.

Everything happens on Soroban, so anyone can verify that the principal has never
been touched.

## The core guarantee

```
spendable = total_value − principal
```

The contracts enforce this on every distribution. No trustee, admin or keeper
can move more than the surplus. Withdrawing principal requires a supermajority of
trustees plus a public timelock.

## Why Stellar?

- **Near-zero fees** make small recurring gifts and frequent yield harvests practical.
- **USDC** keeps endowment value stable and easy to understand for donors.
- **Soroban** makes the principal-protection rule transparent and auditable.
- Communities in emerging markets already organize around shared funds and long-term giving.

## How it works

1. **Trustees create an endowment** with a name, trustee set, approval threshold and allocation rules (for example 70% grants, 20% operations, 10% reinvested).
2. **Donors give USDC.** Each gift is added to the locked principal and appears as a ring on the endowment's public timeline.
3. The principal sits in a **yield adapter** and earns yield.
4. Each epoch, the **keeper** calls `harvest` and `distribute`. Only the surplus is split per the allocation rules.
5. Trustees **approve grants**, and recipients claim what has accrued.
6. Donors and the public can follow **impact reports** and verify balances at any time.

## Features

- 🔒 **Principal protection** enforced by an on-chain invariant
- 🌱 **Endowment factory** so any community can start one
- 🔌 **Pluggable yield adapters** for different yield sources
- 🧑‍🏫 **Trustee governance** with m-of-n approvals for grants and settings
- 🎓 **Grant distributor** with schedules, pausing and recipient claims
- 🪵 **Growth rings**: a public timeline of every donation
- 🧾 **Donor receipts** and yearly giving summaries
- 📈 **Impact reports** for each endowment
- 🔍 **SEO-friendly public pages** so endowments can be shared and found
- 🔐 **Wallet login** with Freighter, xBull and Albedo (SEP-10)

## Architecture

```mermaid
flowchart LR
    D[Donor / Trustee] --> W[Next.js Web App]
    W -->|sign tx| FW[Stellar Wallet]
    FW --> RPC[Soroban RPC]
    RPC --> C[(Baobab Contracts - Rust/Soroban)]
    W -->|REST| API[NestJS API]
    API -->|index events| RPC
    K[Keeper cron] -->|harvest / distribute| RPC
    API --> DB[(PostgreSQL)]
    C --- A[Yield Adapter]
    C --- T[USDC / SEP-41 Token]
```

## Repository layout

This is a monorepo. Contracts use a Cargo workspace, and the API and web app use
npm workspaces.

```
baobab/
├── contracts/                # Rust / Soroban workspace
│   ├── endowment-factory/    # Creates endowments with trustees and rules
│   ├── endowment-vault/      # Principal, donations, harvest, distribution
│   ├── yield-adapter/        # Pluggable interface to yield sources
│   └── grant-distributor/    # Grants, schedules and recipient claims
├── apps/
│   ├── api/                  # NestJS backend
│   │   └── src/
│   │       ├── auth/         # SEP-10 challenge and sessions
│   │       ├── endowments/   # Endowment list, details, rules
│   │       ├── donations/    # Donations, donor history, receipts
│   │       ├── grants/       # Grants, approvals, claims
│   │       ├── indexer/      # Soroban event ingestion
│   │       ├── keeper/       # Scheduled harvest and distribute jobs
│   │       ├── reports/      # Impact reports and summaries
│   │       └── notifications/
│   └── web/                  # Next.js (App Router) frontend
│       └── src/
│           ├── app/          # Routes
│           ├── components/   # GrowthRings, YieldChart, DonateForm, GrantCard
│           └── hooks/        # useWallet, useEndowment, useDonate
├── packages/
│   └── shared/               # Shared TypeScript types and contract bindings
├── scripts/                  # Deploy and dev scripts
├── docs/                     # Design notes, threat model, invariants
├── docker-compose.yml
├── Cargo.toml                # Cargo workspace
├── package.json              # npm workspaces
└── README.md
```

## Smart contract interface (summary)

```rust
// endowment-factory
fn create_endowment(env, creator, token, name_hash, trustees, threshold,
                    allocation, epoch_length) -> Address;

// endowment-vault
fn donate(env, donor, amount);                  // adds to locked principal
fn principal(env) -> i128;
fn total_value(env) -> i128;                    // principal + unrealized yield
fn harvest(env) -> i128;                        // permissionless, realizes yield
fn distribute(env);                             // once per epoch, surplus only
fn propose_wind_down(env, trustee, to);         // supermajority + timelock

// yield-adapter
fn deposit(env, amount);
fn withdraw(env, amount);
fn total_value(env) -> i128;

// grant-distributor
fn add_grant(env, trustee, recipient, amount_per_epoch, memo_hash) -> u64;
fn approve_grant(env, grant_id, trustee);       // m-of-n
fn claim(env, grant_id);                        // recipient claims accrued funds
```

## API overview

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/auth/challenge`, `/auth/verify` | SEP-10 wallet login |
| GET | `/endowments` | List endowments with principal and yield stats |
| GET | `/endowments/:id` | Details, trustees and allocation |
| GET | `/endowments/:id/donations` | Donation history (growth rings) |
| GET | `/endowments/:id/grants` | Active and past grants |
| GET | `/endowments/:id/reports` | Impact reports |
| GET | `/donors/:address/history` | A wallet's giving history |

Swagger docs are served at `http://localhost:4000/docs`.

## Getting started

**Prerequisites:** Rust (stable) with the `wasm32v1-none` target, [`stellar-cli`](https://developers.stellar.org/docs/tools/cli), Node 20+ and Docker.

```bash
# 1. Clone
git clone https://github.com/baobab-labs/baobab.git && cd baobab

# 2. Build and test contracts
cargo test
stellar contract build

# 3. Deploy to testnet
stellar keys generate deployer --network testnet --fund
./scripts/deploy-testnet.sh

# 4. Install JS dependencies for the whole repo
npm install

# 5. Start the database and API
cp apps/api/.env.example apps/api/.env
docker compose up -d db
npm run db:migrate -w apps/api
npm run dev -w apps/api

# 6. Start the web app
cp apps/web/.env.example apps/web/.env.local
npm run dev -w apps/web
```

The API runs at `http://localhost:4000` and the web app at `http://localhost:3000`.

## Environment variables

**API (`apps/api/.env`)**

| Variable | Description |
| -------- | ----------- |
| `PORT` | Server port (default `4000`) |
| `DATABASE_URL` | PostgreSQL connection string |
| `STELLAR_NETWORK` | `testnet` or `mainnet` |
| `SOROBAN_RPC_URL` | Soroban RPC endpoint |
| `FACTORY_CONTRACT_ID` | Deployed endowment-factory contract ID |
| `KEEPER_SECRET` | Key the keeper uses to submit harvest and distribute calls |
| `SEP10_SIGNING_KEY` | Server key used to sign SEP-10 challenges |
| `JWT_SECRET` | Secret for session tokens |

**Web (`apps/web/.env.local`)**

| Variable | Description |
| -------- | ----------- |
| `NEXT_PUBLIC_API_URL` | Base URL of the API |
| `NEXT_PUBLIC_STELLAR_NETWORK` | `testnet` or `mainnet` |
| `NEXT_PUBLIC_SOROBAN_RPC_URL` | Soroban RPC endpoint |
| `NEXT_PUBLIC_FACTORY_CONTRACT_ID` | Deployed endowment-factory contract ID |

## Useful commands

| Command | Description |
| ------- | ----------- |
| `cargo test` | Run all contract tests |
| `stellar contract build` | Build contracts to WASM |
| `npm run dev -w apps/api` | Start the API in watch mode |
| `npm run dev -w apps/web` | Start the web app |
| `npm test --workspaces` | Run JS tests for api, web and shared |
| `npm run lint --workspaces` | Lint all JS packages |

## Roadmap

- [ ] Endowment factory and vault
- [ ] Principal-protection invariant tests
- [ ] Grant distributor with m-of-n approvals
- [ ] NestJS indexer and harvest keeper
- [ ] Next.js public endowment pages and donate flow
- [ ] Trustee dashboard and recipient claims
- [ ] Blend yield adapter
- [ ] Donor receipts and impact reports
- [ ] Wind-down with supermajority and timelock
- [ ] Multi-token endowments

## Contributing

Baobab is built for the community. Contributions across the stack are welcome:

- **Contracts:** invariant and property tests, yield adapters, rounding and epoch edge cases
- **API:** indexer improvements, keeper reliability, reports and email templates
- **Web:** components, charts, the growth-rings timeline, accessibility and mobile layouts
- **Docs and testing:** guides, integration tests and CI improvements

Look for the [`good first issue`](../../labels/good%20first%20issue) label, read
[CONTRIBUTING.md](CONTRIBUTING.md), and join the conversation in
[GitHub Discussions](../../discussions).

## Security

The contracts are **unaudited** and for testnet use only. Please report
vulnerabilities privately via [SECURITY.md](SECURITY.md). Never commit `.env`
files or signing keys.

## License

Released under the [MIT License](LICENSE).

<div align="center">
<sub>Plant it once. Let it grow. 🌳</sub>
</div>
