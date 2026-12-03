# Gate policy - Cougar Advising

> **Status: VERSION 1.0.0 - active release policy.** This policy makes
> security-test failures and unacceptable dependency, secret, or DAST findings
> block the pull request. It is reviewed as code and evaluated on every run.

| Field | Value |
|---|---|
| Policy version | 1.0.0 |
| Owner (named person who can defend it) | Noor F. (student owner) |
| Last reviewed | 2026-12-03 |
| Override procedure | Only Noor F. or an explicitly named approver may add an exact-finding exception in a pull request. The exception must include the exact finding ID, a reason, approver, and expiry. An exception for a rule or source is prohibited. |

## Rules

The pipeline reads **only** the JSON block below. Each source maps a level to one
of three decisions: `block` (fails the build), `warn` (passes, shown in the
summary), or `record` (passes, written to the decision log only).

```json
{
  "policy_version": "1.0.0",
  "owner": "Noor F. (student owner)",
  "last_reviewed": "2026-12-03",
  "rules": {
    "security_tests": { "fail": "block" },
    "secrets":        { "any": "block" },
    "sast":           { "ERROR": "block", "WARNING": "warn", "INFO": "record" },
    "sca":            { "critical": "block", "high": "block", "moderate": "warn", "low": "record", "info": "record" },
    "dast":           { "high": "block", "medium": "warn", "low": "record", "informational": "record" }
  },
  "exceptions": [
    {
      "source": "secrets",
      "id": "aeb3ba45833388e10e3bac6b2e69de90b39923ba:app/server.js:generic-api-key:13",
      "decision": "record",
      "reason": "The seeded API key remains in Git history even after source remediation. It is fictional and is treated as revoked/nonfunctional; rewriting public history would not un-publish the original commit.",
      "approved_by": "Noor F.",
      "expires": "2027-01-31"
    },
    {
      "source": "secrets",
      "id": "11ddcf01b65329142ebfa59a1a6e8a016d54f0d8:research/Lab 10 · Continuous Security Validation.html:generic-api-key:510",
      "decision": "record",
      "reason": "This exact historical fingerprint comes from an embedded copy of the lab starter key in the assignment HTML; the HTML file was removed and the value is fictional/nonfunctional.",
      "approved_by": "Noor F.",
      "expires": "2027-01-31"
    }
  ]
}
```

## Why each threshold is where it is

**Security tests:** Any failure blocks because a test encodes a stated security requirement. Failing means the requirement is false under the tested input, and a PR must not merge a known false requirement.

**Secrets:** A newly committed usable secret normally blocks because it can authorize access before a later patch. This policy exceptions only the exact historical seeded fingerprint above, never a source or rule.

**SAST:** ERROR findings block and require source-level review; WARNING findings warn because they need context, and INFO findings are recorded.

**SCA:** Critical and high advisories block because they represent exploitable or widely actionable dependency risk. Moderate findings warn, while low/informational advisories are recorded and tracked.

**DAST:** High-risk runtime findings block because they are observable from the running app. Medium findings warn for triage, while low/informational findings are recorded.

## Findings that are real but do not block release

The exact historical gitleaks finding
`aeb3ba45833388e10e3bac6b2e69de90b39923ba:app/server.js:generic-api-key:13`
does not block release. It was a seeded fictional key retained in baseline Git history. It is not usable as a real credential and source remediation removes it from current code. The policy records it exactly through 2027-01-31 and requires revocation/rotation practices in a real system.
