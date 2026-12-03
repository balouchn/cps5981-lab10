# Gate decision: PASSED

| Item | Value |
|---|---|
| Policy version | 1.0.0 |
| Policy owner | Noor F. (student owner) |
| Run ID | 47052578502 |
| Commit | c70c2f0a72de7162dc60895b9672549c54b5d626 |
| Findings | 9 (block 0, warn 2, record 7) |

| Decision | Source | Level | Finding | Where | Why |
|---|---|---|---|---|---|
| WARN | sast | WARNING | html-in-template-string | app/server.js:66 | rule sast.WARNING |
| WARN | dast | medium | 10055 CSP: Failure to Define Directive with No Fallback | 1 instance(s) | rule dast.medium |
| RECORD | secrets | any | aeb3ba45833388e10e3bac6b2e69de90b39923ba:app/server.js:generic-api-key:13 | generic-api-key in app/server.js:13 (commit aeb3ba4) | exception: The seeded API key remains in Git history even after source remediation. It is fictional and is treated as revoked/nonfunctional; rewriting public history would not un-publish the original commit. (approved by Noor F., expires 2027-01-31) |
| RECORD | sast | INFO | useless-assignment | app/server.js:7 | rule sast.INFO |
| RECORD | dast | low | 90004 Cross-Origin-Embedder-Policy Header Missing or Invalid | 2 instance(s) | rule dast.low |
| RECORD | dast | low | 90004 Cross-Origin-Opener-Policy Header Missing or Invalid | 2 instance(s) | rule dast.low |
| RECORD | dast | low | 90004 Cross-Origin-Resource-Policy Header Missing or Invalid | 4 instance(s) | rule dast.low |
| RECORD | dast | low | 10063 Permissions Policy Header Not Set | 2 instance(s) | rule dast.low |
| RECORD | dast | informational | 10049 Storable and Cacheable Content | 5 instance(s) | rule dast.informational |

> A clean run is not evidence of assurance. It is evidence that these checks did not fire.