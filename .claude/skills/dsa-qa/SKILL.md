---
name: dsa-qa
description: How to test a generated DSA topic page - automated checks, Java tests and solution compile checks, and a manual correctness review - and report failures by owner agent.
user-invocable: false
---

# Testing a topic page

## Automated
1. `node dsa/_kit/run-java.mjs <slug>`: compiles and runs `content/java/*.java` and compile-checks every problem / GFG card solution. Owners: `*TemplateTest` → dsa-script-writer, `*VisualTest` → dsa-visualizer, "problems #n" → dsa-problem-curator, "GFG #n" → dsa-interview-coach.
2. `node dsa/_kit/check-page.mjs <slug>`: static + browser checks; writes `content/qa-report.json`; every check names its owner.
   If Playwright is missing, say so; static checks still run.

## Manual review (the checker can't judge correctness)
Read the content files and check:
- **Algorithm correctness:** dry-run each visual scenario's final frame answer by hand; compare with the Java test's expected values.
- **Complexity:** stated time/space correct for the shown code? measured chart roughly follows the curve?
- **Problems:** cover every pattern in `dsa/<slug>/README.md`? the important / most-asked problems of the topic all there? problem numbers right? solutions correct on their examples (dry-run the must-do ones)? difficulty labels right?
- **Interview:** answers technically correct? enough depth (follow-ups, edge cases)? GFG cards correct and not repeating problems.js?
- **Tanglish:** natural Tanglish everywhere (not English with one Tamil word), no Tamil script.
- **Java only:** no Python/JS/C++ code shown to the learner.

## Report
Return a list: `owner | file | problem | what to change`, plus the pass counts from both commands.
Do not fix content yourself.
