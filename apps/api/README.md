# Baobab API

NestJS backend for **Baobab — permanent endowments on Stellar**.

The API indexes Soroban events, serves endowment, donation and grant data, and
runs the keeper jobs that harvest yield and distribute it per each endowment's
allocation rules.

## Setup

```bash
cp .env.development .env    # then fill in the values listed in the root README
npm install
npm run start:dev
```

The API listens on `http://localhost:4000` by default, and Swagger is served at
`http://localhost:4000/docs`.

## Endpoints

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/auth/challenge`, `/auth/verify` | SEP-10 wallet login |
| GET | `/endowments` | List endowments with principal and yield stats |
| GET | `/endowments/:id` | Details, trustees and allocation |
| GET | `/endowments/:id/donations` | Donation history (growth rings) |
| GET | `/endowments/:id/grants` | Active and past grants |
| GET | `/endowments/:id/reports` | Impact reports |
| GET | `/donors/:address/history` | A wallet's giving history |

## Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` / `npm run start:dev` | Start in watch mode |
| `npm run build` | Compile to `dist/` |
| `npm run start:prod` | Run the compiled server |
| `npm test` | Unit tests |
| `npm run test:e2e` | End-to-end tests |
