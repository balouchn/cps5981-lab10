# Analysis Memo 10

**Student:** Noor F.  **Course:** CPS 5981 Software Assurance, Fall 2026

## Scope

This memo assesses the validation practice demonstrated by this lab, not an imaginary mature organization. It distinguishes actual project evidence from practices that are not yet established over time.

## OWASP SAMM Verification self-assessment

| Practice | Stream | Level | Evidence and gap |
|---|---|:-:|---|
| Architecture Assessment | Architecture Validation | 1 | A localhost threat surface and coverage matrix were established for one lab app, but there is no repeatable architecture threat model |
| Architecture Assessment | Architecture Mitigation | 1 | Remediations address identified controls, but there is no recurring architectural control traceability |
| Requirements-driven Testing | Control Verification | 2 | Security tests trace IDs SR-AUTHZ-02, SR-INP-03, SR-EXEC-04, and SR-XSS-05 to properties |
| Requirements-driven Testing | Misuse/Abuse Testing | 1 | A small set of abuse cases was tested; broader misuse-case analysis is not established |
| Security Testing | Scalable Baseline | 2 | Automated gitleaks, npm audit, Semgrep, Node tests, and ZAP run for pushes and pull requests |
| Security Testing | Deep Understanding | 1 | Raw outputs and a defensible gate exist for this lab, but not a sustained expert review or testing improvement cycle |

## Gap analysis

Chapter 5 gap analysis makes coverage visible rather than turning more tools into a score. Run A showed the initial automated set did not detect authorization logic or crash robustness. The matrix is evidence that tool count was not coverage: multiple tools could share blind spots. Security tests filled the authorization and parser gaps for the lab.

## Most valuable improvement

The highest-value next activity is to add requirement-traced abuse-case tests to every security-sensitive route and keep them as automated pull-request checks. This is more valuable than buying another scanner because it addresses the demonstrated authorization and misuse blind spot directly; it also creates durable evidence that a requirement remains true. Scanner improvements should follow where the matrix identifies a separate uncovered defect class.

## Maturity concepts

BSIMM and CMMI-style models are useful as checklists rather than inflated scores. OWASP SAMM Verification similarly asks whether activities are performed consistently and with increasing depth. This lab demonstrates one automated release path, not a mature organizational practice.

## Limits

A passing test proves only the stated property under the tested inputs. A green pipeline proves that configured checks did not fire or produced no blocking result. It is not evidence of complete assurance. ShipShield was intentionally skipped, and no claim is made for a scan, score, or finding that was not actually collected.

## References

- OWASP SAMM, Verification business function: https://owaspsamm.org/model/verification/
- CPS 5981 Unit 10 laboratory and lecture materials.
