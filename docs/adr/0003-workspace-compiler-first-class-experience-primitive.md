# ADR 0003 — Workspace Compiler as First-Class Experience Primitive

Decision:
Workspace rendering is compiled from mission + risk + artifact state, not manually configured per screen.

Rationale:
This keeps the UI aligned with kernel truth and avoids drift between status_bundle and visible controls.