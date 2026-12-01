---
name: dsa-fix
description: How to regenerate missing or broken parts of a DSA topic page from the QA report, following the contract, without touching parts that already pass.
user-invocable: false
---

# Repairing a topic page

Input: slug + `dsa/<slug>/content/qa-report.json` (+ manual QA notes).

1. Read the report. Group failing checks by file.
2. For a **missing or empty** file: generate it from scratch following `dsa/_kit/CONTRACT.md` and the matching skill
   (`dsa-script`, `dsa-visual`, `dsa-complexity`, `dsa-problems`, `dsa-interview`, `dsa-page`) and the example in `dsa/_kit/example/content/`.
3. For a **broken** file: make the smallest change that fixes the failing checks; keep passing content as is.
4. Keep the cross-file links consistent: complexity `makeInput` ↔ visual input shape; Java tests ↔ visual final answers.
5. Rebuild: `node dsa/_kit/build-page.mjs <slug>`. Re-run `node dsa/_kit/run-java.mjs <slug>` and `node dsa/_kit/check-page.mjs <slug>`.
6. Report what you regenerated and the new pass count. Everything still Tanglish + Java.
