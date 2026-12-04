# Pipeline run record - Lab 10

| Field | Value |
|---|---|
| Student | Noor F. |
| GitHub | balouchn |
| Repository | https://github.com/balouchn/cps5981-lab10 |
| Pull request | https://github.com/balouchn/cps5981-lab10/pull/1 |
| Policy version | 1.0.0 |

## Four pipeline runs

| Run | Run ID | URL | Gate result | What it shows |
|---|---:|---|---|---|
| A | 47051101398 | https://github.com/balouchn/cps5981-lab10/actions/runs/47051101398 | PASSED | Untouched starter application and 0.1.0 starter policy; findings were warnings |
| B | 47051457565 | https://github.com/balouchn/cps5981-lab10/actions/runs/47051457565 | PASSED | Four security tests failed; the permissive starter policy still allowed the run |
| C | 47051811888 | https://github.com/balouchn/cps5981-lab10/actions/runs/47051811888 | BLOCKED | v1.0.0 policy blocked four test failures and three high lodash advisories |
| D | 47052578502 | https://github.com/balouchn/cps5981-lab10/actions/runs/47052578502 | PASSED | Remediations passed; historical seeded secret was recorded only by exact fingerprint |

Raw Run D evidence is in `run-output/` and `dast/`. Run C's gate decision is in `run-output/gate-decision-run-C.md`.

## What Run A proves

The Run A green result proves that the starter workflow, scanners, tests, ZAP, artifact upload, and gate all executed successfully under the starter policy. It does **not** prove that Cougar Advising is secure: the app remained deliberately vulnerable and all findings were mapped to warnings.

## Run B

Run B found four failures: authorization, GPA code execution, malformed registration input, and reflected HTML. The run remained green because `gate-policy.md` was still the starter 0.1.0 policy, which mapped `security_tests.fail` to `warn`. The policy decision, not scanner behavior, allowed those failures through.

## Run C

Run C on pull request #1 was blocked with seven blocking decisions: four security-test failures and three high-severity lodash advisories. The exact historical secret fingerprint was `aeb3ba45833388e10e3bacb6...` and was recorded by exact exception.

## Run D

Run D passed with 0 blocked, 2 warnings, and 7 recorded findings. All five security tests passed. The remaining warning findings were a Semgrep HTML-template warning and a ZAP CSP-directive warning. The remaining exact-fingerprint secret exception and low/informational header observations were recorded.

## Coverage matrix

| Technique | Injection/code exec | Authorization logic | Config/headers | Crash/robustness | Known CVEs | Committed secrets |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| SAST/Semgrep | ✓ | ✗ | ✗ | ✗ | ✗ | ✗ |
| SCA/npm audit | ✗ | ✗ | ✗ | ✗ | ✓ | ✗ |
| gitleaks | ✗ | ✗ | ✗ | ✗ | ✗ | ✓ |
| DAST/ZAP | ✗ | ✗ | ✓ | ✗ | ✗ | ✗ |
| Security tests | ✓ | ✓ | ✗ | ✓ | ✗ | ✗ |
| Manual review | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ |
| ShipShield | Not evaluated | Not evaluated | Not evaluated | Not evaluated | Not evaluated | Not evaluated |

Positive marks use actual Run A/B/D evidence. The initial Run A automated set had no positive result for authorization logic or crash robustness. The security-test run filled those two gaps, while the final matrix makes no claim that a passing test proves more than the tested property.

**Empty initial column:** Authorization logic was not covered by any Run A automated technique before security tests were added. Crash robustness was likewise untested by the initial automated set.

## DAST interpretation

1. **CSP failure to define directive with no fallback** (ZAP 10055): the app's CSP does not define or fall back consistently for the tested directive. Run D classified it as medium/warn because the policy requires medium DAST alerts to warn while further hardening is tracked.
2. **Permissions Policy Header Not Set** (ZAP 10063): the app did not advertise permissions restrictions. Run D classified it informational/record under `dast.low` because it is not directly exploitable as demonstrated and may be retained as a remediation backlog item.

## ShipShield (not performed)

The ShipShield scan was intentionally skipped. It was not performed, so no ShipShield score, findings, report, overlap analysis, screenshot, or matrix evaluation is claimed. The ShipShield row is marked "Not evaluated" in the coverage matrix for this reason.

## Remaining findings

- Historical seeded secret: recorded by the exact gitleaks fingerprint and exact-ID exception until 2027-01-31.
- Semgrep `html-in-template-string`: warning.
- ZAP CSP 10055: warning.
- ZAP low/informational header observations: recorded only.
