/* What the program actually prints, on the step that needs it.
   Every block below was copied from a real run of the week's script — no
   numbers are invented. Key format: "weekN.sX", matching CODEVIEW.

   variant.js edits are described in the `cmd` line so the output can be
   reproduced: edit, run, compare. */

window.OUTPUT = {
  "week2.s3": {
    cmd: "python3 ai_week2_search_csp_project.py  ·  BFS and DFS lines",
    src:
`BFS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=8, expanded=21
DFS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (1, 5), (2, 5), (3, 5), (3, 4), (4, 4)], cost=10, expanded=12`,
    note:
      `Both lines come from the same map and the same <code>reconstruct()</code>. BFS returns <b>9 cells, 21 expansions</b>; DFS returns <b>11 cells, 12 expansions</b>. The <code>cost</code> column here is a step count, because BFS and DFS return two values and <code>print_path()</code> computes <code>len(path) - 1</code>.`,
  },

  "week2.s4": {
    cmd: "python3 ai_week2_search_csp_project.py  ·  UCS line",
    src:
`UCS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=13, expanded=24`,
    note:
      `Same nine cells as BFS, but <code>cost=13</code> is now a weighted sum: 8 edges of base cost 1, plus 3 for entering (1, 3) and 2 for entering (3, 4). Paying for that bookkeeping costs <b>24 expansions</b> against BFS's 21.`,
  },

  "week2.s5": {
    cmd: "python3 ai_week2_search_csp_project.py  ·  greedy, UCS and A*",
    src:
`Greedy : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=8, expanded=9
UCS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=13, expanded=24
A*     : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=13, expanded=22`,
    note:
      `Three algorithms, one route. Greedy prints 8 because it returns a step count; UCS and A* print 13 because they return the weighted cost. A* saves only <b>2 expansions</b> over UCS — on a map where every route is forced through the single corridor at (1, 3), a geometric heuristic has little to prune.`,
  },

  "week2.s7": {
    cmd: "python3 ai_week2_search_csp_project.py  ·  the CSP line",
    src:
`CSP schedule: {'lab': '09:00', 'office': '10:00', 'library': '11:00'}`,
    note:
      `One line, four tasks' worth of work: lab 09:00, then office 10:00 (later than lab, free), then library — 09:00 and 10:00 collide, 11:00 works. Five consistency checks, zero backtracks, because MRV puts the two smallest domains first and the first value of each happens to be consistent.`,
  },

  "week2.s9": {
    cmd: "the same file, run four times — one edit per run",
    src:
`# 1. unchanged
BFS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=8, expanded=21
DFS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (1, 5), (2, 5), (3, 5), (3, 4), (4, 4)], cost=10, expanded=12
UCS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=13, expanded=24
A*     : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=13, expanded=22
CSP schedule: {'lab': '09:00', 'office': '10:00', 'library': '11:00'}

# 2. basic task 4: EXTRA_COST = {(1, 3): 3, (2, 2): 2, (3, 4): 2, (2, 4): 5}
UCS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (1, 5), (2, 5), (3, 5), (4, 5), (4, 4)], cost=13, expanded=21
A*     : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (1, 5), (2, 5), (3, 5), (4, 5), (4, 4)], cost=13, expanded=20

# 3. advanced task 1: row 2 of GRID becomes "...##."
BFS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (1, 5), (2, 5), (3, 5), (4, 5), (4, 4)], cost=10, expanded=22
UCS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (1, 5), (2, 5), (3, 5), (4, 5), (4, 4)], cost=13, expanded=21
A*     : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (1, 5), (2, 5), (3, 5), (4, 5), (4, 4)], cost=13, expanded=20

# 4. advanced tasks 2-3: cafeteria ["09:00", "11:00", "12:00"]
CSP schedule: {'lab': '09:00', 'office': '10:00', 'library': '11:00', 'cafeteria': '12:00'}`,
    note:
      `Four runs, one edit each. Watch two things: the search lines change every time the map or the cost table changes, and the schedule line only changes when <code>TASKS</code> or <code>DOMAINS</code> changes — the CSP never reads the grid. Blocking (2, 4) moves every route into the right-hand column but leaves the cost at 13; blocking (1, 4) instead severs the map and every search prints <code>path=None</code>.`,
  },
};
