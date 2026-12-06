# Security Policy

Baobab is permanent endowments on Stellar: donors give USDC, the principal is
locked on-chain, and only the yield is ever distributed to grants. We take
security seriously and appreciate responsible disclosure.

## Supported Versions

The smart contracts follow Semantic Versioning. Security fixes are released for
the latest minor of the current major. During the `0.x` phase, please track the
latest release.

## Reporting a Vulnerability

**Do not open a public GitHub issue for security reports.**

Email `security@baobab.dev` with:

- A description of the vulnerability and its impact
- Steps to reproduce (proof of concept if possible)
- Affected contract(s) and version(s)

We aim to acknowledge reports within 48 hours and to provide a remediation
timeline within five business days.

## Scope & handling guidance

- **Validate everything.** Every contract function must validate caller,
  ownership, inputs, and permissions before executing any state change.
- **Fail safely.** If any validation fails, the contract must revert with a
  deterministic error code. Never leave state partially modified.
- **Emit events.** Every significant state change must emit a standard event.
  The backend subscribes to these to maintain consistency.
- **No external dependencies.** Contracts must not rely on untrusted external
  calls. All data flows through the Registry contract.
- **Principal is untouchable.** No distribution may spend more than
  `total_value − principal`; winding down the principal requires a trustee
  supermajority and a public timelock.
- **Storage minimization.** Only store what must be trusted by everyone. Never
  store AI reasoning, analytics, or any off-chain data.

Thank you for helping keep the Baobab ecosystem safe.
