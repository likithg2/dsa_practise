# AlgoTrail

A 30-day campus placement practice plan. Each of the three rounds visits ten DSA topics. Every day has two LeetCode-linked exercises, a hint, a pattern, a walkthrough, Java and Python code, and complexity notes.

## Run locally

Open `dist/index.html` or serve the folder with `python -m http.server 8000 --directory dist`. The app uses no build tools or external runtime dependencies.

## Study workflow

- Start in Learn for DSA basics, pattern lessons and Java Collections.
- Choose a set under Topics. Auto-rotate advances to an unfinished set on a later date only after both exercises are complete.
- Step through a recorded solution to see local variables before each line. Example code uses simplified signatures. Adjust the method and input types to the LeetCode stub.
- Try small standalone snippets in the draft visualizer. It accepts integer variables, one-dimensional arrays, arithmetic, comparisons, if statements, loops and printing. Put each statement on its own line. It does not compile unrestricted programs or run a judge.
- Mark completion manually. Export a backup in Settings before switching devices, clearing site data or restarting. Drafts and progress are local to the current browser and origin.

## Verify the examples

Run `python tools/trace.py` with Python 3, Node and JDK 21. It compiles the Java snippets, records Java and Python execution snapshots, compares the results for each supplied example and rebuilds `dist/steps.js`. Only use this developer command with trusted source code. User drafts are never sent to this tool.

Run `node tools/check.js` to verify the catalog, line references and draft interpreter.
