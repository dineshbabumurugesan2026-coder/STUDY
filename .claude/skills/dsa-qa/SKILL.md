---
name: dsa-qa
description: How to test a generated DSA topic page - automated checks, Java tests, link checks, and a manual correctness review - and report failures by owner agent.
user-invocable: false
---

# Testing a topic page

## Automated
1. `node dsa/_kit/run-java.mjs <slug>`: compiles and runs `content/java/*.java`. Any failure → owner is the agent who wrote that file (`*TemplateTest` → dsa-script-writer, `*VisualTest` → dsa-visualizer).
2. `node dsa/_kit/check-page.mjs <slug> --links`: static + browser checks; writes `content/qa-report.json`; every check names its owner.
   If Playwright is missing, say so; static checks still run. Links reported as "could not verify" are not failures, but list them.

## Manual review (the checker can't judge correctness)
Read the content files and check:
- **Algorithm correctness:** dry-run each visual scenario's final frame answer by hand; compare with the Java test's expected values.
- **Complexity:** stated time/space correct for the shown code? measured chart roughly follows the curve?
- **Problems:** cover every pattern in `dsa/<slug>/README.md`? any duplicate or off-topic problem? difficulty labels right?
- **Interview:** answers technically correct? GFG titles match their links?
- **Tanglish:** natural Tanglish everywhere (not English with one Tamil word), no Tamil script.
- **Java only:** no Python/JS/C++ code shown to the learner.

## Report
Return a list: `owner | file | problem | what to change`, plus the pass counts from both commands.
Do not fix content yourself.
