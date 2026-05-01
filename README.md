# AegisCode

AegisCode er et verifisert software engineering agent-system for avgrensede kodeoppgaver.

## MVP-prinsipper
- ingen execution uten plan
- ingen success uten verification
- status_bundle er operasjonell sannhetskilde
- minimal safe transformation
- artifacts og replay per run

## Anbefalt første implementeringsrekkefølge
1. schemas
2. status-bundle
3. core-orchestrator
4. policy
5. artifacts
6. replay
7. tools
8. workflows
9. aegiscode-domain
10. apps

## Neste steg
Kjør:
- scripts\bootstrap.ps1
- deretter les status_bundle.txt