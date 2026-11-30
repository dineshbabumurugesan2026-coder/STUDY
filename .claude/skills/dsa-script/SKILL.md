---
name: dsa-script
description: How to write the Tanglish lesson script (content/script.html) for a DSA topic page, with Java template, variations, mistakes, interview explanation and revision sheet.
user-invocable: false
---

# Writing content/script.html

Inputs: topic slug, `dsa/<slug>/README.md` (concepts + patterns + problems), optional sub-topic focus.

## Steps
1. Read the README fully. List every concept and pattern it names: each must appear in the script.
2. Read `dsa/_kit/example/content/script.html` for format and tone.
3. Write `dsa/<slug>/content/script.html` with exactly these `<h3>` sections in order (the QA checker looks for the words):
   1. `🎯 Idhu enna?` definition + `<div class="kit-box">` real-life analogy
   2. `🤔 Eppo use pannanum?` question clues / constraints that signal this topic
   3. `🧠 Core idea step by step` numbered `<ol>`
   4. `☕ Java template` the reusable template
   5. `🔀 Variations / patterns` one sub-heading + Java snippet per README pattern
   6. `⚠️ Common mistakes` in `<div class="kit-box warn">`
   7. `🎤 Interview-la eppadi explain pannanum` 30-second spoken answer in `<div class="kit-box tip">`
   8. `📝 Quick revision` 5-8 bullets
4. Code blocks: `<pre class="kit-code"><code>…</code></pre>`, Java only, `<` escaped. At least 3 blocks.
5. Write `dsa/<slug>/content/java/<Topic>TemplateTest.java`: the template + each variation as static methods, with `check(...)` calls on small inputs incl. edge cases (empty, single, duplicates). Run `node dsa/_kit/run-java.mjs <slug>` and fix until it passes.
6. Self-check: no Tamil script, every paragraph Tanglish, every README concept covered.

Length guide: 900-1800 words of text, rich but skimmable.
