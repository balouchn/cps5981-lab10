# Research and requirements map

This repository implements CPS 5981 Unit 10: Continuous Security Validation.

| Requirement | Implementation | Evidence |
|---|---|---|
| Public GitHub repository | `balouchn/cps5981-lab10` | GitHub repository |
| Node 22 GitHub Actions pipeline | `.github/workflows/security.yml` | Runs A-D |
| gitleaks whole-history scan | Workflow step + evaluator | `run-output/gitleaks.json` |
| npm audit SCA | Workflow step + evaluator | `run-output/npm-audit.json` |
| Semgrep SAST | Workflow step + evaluator | `run-output/semgrep.json` |
| Node security tests | `security-tests/*.test.js` | `run-output/security-tests.tap` |
| ZAP DAST on localhost | Workflow ZAP container | `dast/zap-baseline.*` |
| Quality gate | `gate/evaluate.js` and policy JSON | `run-output/gate-decision*.md` |
| Four actual runs | Run IDs in pipeline record | Run A-D URLs |
| Coverage and gap analysis | `pipeline-run.md` | Matrix and gap text |
| SAMM memo | Markdown and LaTeX sources | `ANALYSIS_MEMO_10.*` |

The Cougar Advising app runs only on localhost or inside the GitHub Actions runner. It must not be deployed publicly.
