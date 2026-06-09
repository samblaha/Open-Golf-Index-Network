# Score Verification

Score verification has three MVP concepts:

- Canonical payload: the stable JSON representation of score facts.
- Score hash: a SHA-256 digest of the canonical payload.
- Previous score hash: the player ledger link to the immediately previous score entry.

A verification page can recompute the hash, compare the previous hash link, and explain the result in plain English. Future phases add Merkle inclusion proofs and optional on-chain daily root verification.
