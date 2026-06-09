# Open Golf Index Network (OGIN)

OGIN is an independent open-source golf index calculator and score verification platform. It is designed for players, leagues, and communities that want transparent handicap-style calculations, tamper-evident score history, and a path toward optional public cryptographic anchoring.

> Legal / branding note: OGIN is not GHIN, USGA, R&A, or an official World Handicap System provider. The project may be inspired by handicap-index concepts, but calculated values should be described as an "open golf index" unless official authorization is obtained.

## Product vision

**Positioning:** A transparent, open-source golf index network for players, leagues, and communities.

**Tagline:** Track every round. Trust every index.

OGIN is built around:

- Open handicap-style calculations
- Transparent index history
- Tamper-evident score records
- Peer-verified rounds
- Community-maintained course data
- League and tournament support
- Optional blockchain anchoring
- Portable player history
- Public APIs for golf apps, leagues, and clubs

## Current MVP scaffold

This repository starts the local MVP with:

- Next.js App Router, TypeScript, and Tailwind CSS
- Mobile-first landing page, dashboard, add-round form, and public verification screens
- Prisma schema for users, profiles, courses, tees, rounds, round versions, ledger hashes, attestations, handicap revisions, audit logs, daily anchors, and leagues
- Isolated handicap calculation module with unit tests
- SHA-256 score hashing and previous-score hash chain helpers with unit tests

## Architecture

The first build target is a normal web application backed by PostgreSQL for speed and usability. Trust features are added with cryptographic records:

1. A round is converted into a canonical JSON score payload.
2. The canonical payload is hashed with SHA-256.
3. Each player ledger entry links to the previous score hash.
4. Edits create `RoundVersion` records instead of silently overwriting history.
5. Future phases collect daily score hashes into a Merkle tree.
6. Optional blockchain anchoring stores only a daily Merkle root, date, and OGIN node identifier.

OGIN should never store player names, emails, raw scores, course names, or other personal data on-chain.

## Handicap-style formula

```text
Score Differential = ((Adjusted Gross Score - Course Rating - PCC) * 113) / Slope Rating
```

The MVP open-index calculation uses the best 8 score differentials from the most recent 20 rounds once enough rounds exist. The calculation engine also supports smaller round histories for early MVP use.

## Getting started

### Prerequisites

- Node.js 20+
- npm
- PostgreSQL for database-backed development

### Install dependencies

```bash
npm install
```

### Configure environment

Create `.env` and set:

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ogin?schema=public"
NEXTAUTH_SECRET="replace-me"
NEXTAUTH_URL="http://localhost:3000"
```

### Generate Prisma client

```bash
npx prisma generate
```

### Run tests

```bash
npm test
```

### Run the app

```bash
npm run dev
```

Open <http://localhost:3000>.

## Recommended build phases

1. **MVP Handicap App:** account flow, profiles, course/tee data, round entry, isolated calculation module, dashboard, and tests.
2. **Tamper-Evident Ledger:** canonical payloads, SHA-256 score hashing, previous-score hash chain, versioning, audit logs, and public verification.
3. **Peer Verification + Leagues:** attestations, league membership, league leaderboards, and league-verified scores.
4. **Daily Merkle Roots:** daily score hash jobs, Merkle roots, and Merkle inclusion proofs.
5. **Blockchain Anchoring:** optional Base or Polygon anchor of daily Merkle roots only.
6. **Distributed Network:** public node APIs, course/hash sync, signed exports/imports, and node identity keys.

## Repository structure

```text
app/                  Next.js pages and layouts
components/           Shared React UI components
lib/handicap/         Open golf index calculation engine and tests
lib/ledger/           Canonical score hashing and hash-chain helpers
prisma/               Database schema
docs/                 Architecture and feature documentation
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development and contribution guidelines.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).
