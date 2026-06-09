# Contributing to OGIN

Thank you for helping build Open Golf Index Network.

## Development principles

- Keep OGIN independent in language and branding unless official authorization is obtained.
- Describe calculated values as an "open golf index," not as an official handicap.
- Keep handicap calculation logic isolated and heavily tested.
- Never silently overwrite score history; create versions and audit logs.
- Keep blockchain optional and invisible to normal users.
- Never store personal data on-chain.

## Local workflow

1. Install dependencies with `npm install`.
2. Add or update tests for calculation, ledger, and verification behavior.
3. Run `npm test` before opening a pull request.
4. Run `npx prisma validate` after changing `prisma/schema.prisma`.
5. Prefer mobile-first UI and plain-English trust labels.

## Trust labels

Use these labels consistently:

- Self-posted
- Peer verified
- League verified
- Club verified
- Anchored
- Disputed
