# OGIN Architecture

OGIN starts as a conventional Next.js application backed by PostgreSQL and Prisma. The database is the source of operational truth for users, profiles, courses, tees, rounds, versions, audit logs, and leagues.

Cryptographic integrity is layered on top of the normal app:

1. A score is normalized into a canonical JSON payload.
2. The canonical payload is hashed with SHA-256.
3. A per-player hash chain links each score to the previous score hash.
4. Round edits create new versions and ledger entries instead of silently overwriting previous facts.
5. Daily batches can later create Merkle roots for public proof of inclusion.
6. Optional blockchain anchoring writes only date, Merkle root, and node identifier data.

The blockchain layer is not required for normal users and must never contain personal data.
