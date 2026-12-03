# Gate decision: BLOCKED

| Item | Value |
|---|---|
| Policy version | 1.0.0 |
| Policy owner | Noor F. (student owner) |
| Run ID | 47051811888 |
| Commit | 369a1272de22318b763076aa710f6026023b9ac0 |
| Findings | 21 (block 7, warn 7, record 7) |

| Decision | Source | Level | Finding | Where | Why |
|---|---|---|---|---|---|
| BLOCK | security_tests | fail | SR-AUTHZ-02: owner-only ledger reads | security-tests/ | rule security_tests.fail |
| BLOCK | security_tests | fail | SR-EXEC-04: GPA endpoint rejects executable expressions | security-tests/ | rule security_tests.fail |
| BLOCK | security_tests | fail | SR-INP-03: parser safely rejects malformed registration input | security-tests/ | rule security_tests.fail |
| BLOCK | security_tests | fail | SR-XSS-05: catalogue search escapes reflected HTML | security-tests/ | rule security_tests.fail |
| BLOCK | sca | high | GHSA-35jh-r3h4-6jhm | lodash <4.17.21 | rule sca.high |
| BLOCK | sca | high | GHSA-p6mc-m468-83gw | lodash >=3.7.0 <4.17.19 | rule sca.high |
| BLOCK | sca | high | GHSA-r5fr-rjxr-66jc | lodash >=4.0.0 <=4.17.23 | rule sca.high |
| WARN | sast | WARNING | html-in-template-string | app/server.js:63 | rule sast.WARNING |
| WARN | sast | WARNING | eval-detected | app/server.js:69 | rule sast.WARNING |
| WARN | sca | moderate | GHSA-29mw-wpgm-hmr9 | lodash >=4.0.0 <4.17.21 | rule sca.moderate |
| WARN | sca | moderate | GHSA-xxjr-mmjv-4gpg | lodash >=4.0.0 <=4.17.22 | rule sca.moderate |
| WARN | dast | medium | 10038 Content Security Policy (CSP) Header Not Set | 2 instance(s) | rule dast.medium |
| WARN | dast | medium | 10098 Cross-Domain Misconfiguration | 5 instance(s) | rule dast.medium |
| WARN | dast | medium | 10020 Missing Anti-clickjacking Header | 2 instance(s) | rule dast.medium |
| RECORD | secrets | any | aeb3ba45833388e10e3bac6b2e69de90b39923ba:app/server.js:generic-api-key:13 | generic-api-key in app/server.js:13 (commit aeb3ba4) | exception: The seeded API key remains in Git history even after source remediation. It is fictional and is treated as revoked/nonfunctional; rewriting public history would not un-publish the original commit. (approved by Noor F., expires 2027-01-31) |
| RECORD | dast | low | 90004 Cross-Origin-Embedder-Policy Header Missing or Invalid | 2 instance(s) | rule dast.low |
| RECORD | dast | low | 90004 Cross-Origin-Opener-Policy Header Missing or Invalid | 2 instance(s) | rule dast.low |
| RECORD | dast | low | 10063 Permissions Policy Header Not Set | 2 instance(s) | rule dast.low |
| RECORD | dast | low | 10037 Server Leaks Information via "X-Powered-By" HTTP Response Header Field(s) | 5 instance(s) | rule dast.low |
| RECORD | dast | low | 10021 X-Content-Type-Options Header Missing | 4 instance(s) | rule dast.low |
| RECORD | dast | informational | 10049 Storable and Cacheable Content | 5 instance(s) | rule dast.informational |

> A clean run is not evidence of assurance. It is evidence that these checks did not fire.