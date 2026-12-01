/* What the program actually prints, on the step that needs it.
   Every block below was copied from a real run of the week's script — no
   numbers are invented. Key format: "weekN.sX", matching CODEVIEW.

   variant.js edits are described in the `cmd` line so the output can be
   reproduced: edit, run, compare. */

window.OUTPUT = {
  "week1.s7": {
    cmd: "python3 ai_week1_agent_project.py, then the same file with two edits",
    src:
`# 1. the file as it ships — no error
step=00, state=State(row=0, col=0), action=down, next=State(row=1, col=0)
step=01, state=State(row=1, col=0), action=down, next=State(row=2, col=0)
step=02, state=State(row=2, col=0), action=down, next=State(row=3, col=0)
step=03, state=State(row=3, col=0), action=down, next=State(row=4, col=0)
step=04, state=State(row=4, col=0), action=right, next=State(row=4, col=1)
step=05, state=State(row=4, col=1), action=right, next=State(row=4, col=2)
step=06, state=State(row=4, col=2), action=right, next=State(row=4, col=3)
step=07, state=State(row=4, col=3), action=right, next=State(row=4, col=4)
Goal reached!
Path: [State(row=0, col=0), State(row=1, col=0), ... , State(row=4, col=4)]

# 2. edit line 29   goal      = State(0, 4)
#    edit line 30   obstacles = {State(0, 1), State(1, 1)}
Traceback (most recent call last):
  File "ai_week1_agent_project.py", line 100, in <module>
    run_episode()
  File "ai_week1_agent_project.py", line 85, in run_episode
    next_state = env.transition(state, action)
  File "ai_week1_agent_project.py", line 39, in transition
    dr, dc = ACTIONS[action]
KeyError: 'Wait'`,
    note:
      `Block 1 is the whole point of the lesson: <b>the shipped file does not fail.</b> The bug only appears once the map has a cell where no neighbour is strictly closer — here the goal is in the top-right corner and the two cells to its left and below it are walls, so from (0,0) the agent finds nothing better, keeps <code>best_action = "Wait"</code>, and line 39 looks up a key that does not exist: <code>ACTIONS</code> holds <code>"wait"</code>, not <code>"Wait"</code>.`,
  },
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
  "week3.s2": {
    cmd: "python3 ai_week3_game_planning_project.py  ·  the two game lines",
    src:
`Minimax: -26 UP
Alpha-beta: -26 UP`,
    note:
      `Two lines, one answer. The root value is <b>−26</b> and the move is <b>UP</b> — not because UP scores best in isolation, but because it stays best after the guard's reply. Two of the three legal root moves (UP, RIGHT, STAY) tie at −26, and the strict <code>&gt;</code> on line 75 keeps the first one, so UP is printed.`,
  },

  "week3.s3": {
    cmd: "python3 ai_week3_game_planning_project.py, plus an instrumented count of utility() calls",
    src:
`Minimax: -26 UP
Alpha-beta: -26 UP

# instrumented at depth 4
utility() calls  minimax: 231
utility() calls  alpha-beta: 54`,
    note:
      `The first two lines are the program's own output; the counts come from wrapping <code>utility()</code> in a counter — the file does not print them. 231 − 54 = <b>177 leaf evaluations removed</b>, and the value and action are identical, which is the whole claim of pruning.`,
  },

  "week3.s4": {
    cmd: "instrumented: minimax(state, depth=d) on the demo state, d = 1 to 6",
    src:
`depth 1: -27 UP
depth 2: -29 UP
depth 3: -26 UP
depth 4: -26 UP
depth 5: -21 UP
depth 6: -23 UP`,
    note:
      `The depth limit is a budget, so the value moves as the budget grows — and on <i>this</i> board the action never does. −27 at depth 1 is the one-step estimate; −26 at depth 3 and 4 is what the file prints. Section 04's lesson in one column: a deeper search changes the number, not necessarily the move.`,
  },

  "week3.s7": {
    cmd: "python3 ai_week3_game_planning_project.py  ·  the planning half",
    src:
`Plan:
1 move_home_to_lab
2 pick_package
3 move_lab_to_library
4 deliver_package`,
    note:
      `Four actions, in the only order the preconditions allow: <code>pick_package</code> needs <code>at_lab</code>, which only the first move produces; <code>deliver_package</code> needs <code>at_library</code> and <code>has_package</code>, which the third and second steps produce. <code>forward_plan</code> pops from the front, so this is also the <i>fewest-action</i> plan.`,
  },

  "week3.s8": {
    cmd: "the same file, run with one edit at a time",
    src:
`# 1. unchanged
Minimax: -26 UP
Alpha-beta: -26 UP
Plan:
1 move_home_to_lab
2 pick_package
3 move_lab_to_library
4 deliver_package

# 2. guard starts at (3, 0) instead of (2, 3)
Minimax: -28 RIGHT

# 3. one more obstacle at (3, 0): the cell directly above the robot
Minimax: -26 RIGHT
legal moves from (4, 0): RIGHT, STAY

# 4. obstacle at (4, 1) instead: the cell to the right of the robot
Minimax: -26 UP
legal moves from (4, 0): UP, STAY

# 5. depth 5, guard at (1, 2)
depth 4: -26 UP
depth 5: -21 RIGHT

# 6. charge_battery added (needs at_home, adds battery_ok) and nothing requires it
Plan:
1 move_home_to_lab
2 pick_package
3 move_lab_to_library
4 deliver_package

# 7. deliver_package now also needs battery_ok
Plan:
1 charge_battery
2 move_home_to_lab
3 pick_package
4 move_lab_to_library
5 deliver_package

# 8. charge_battery needs at_lab instead
Plan:
1 move_home_to_lab
2 charge_battery
3 pick_package
4 move_lab_to_library
5 deliver_package

# 9. battery_ok required, but charge_battery needs a fact nobody ever has
forward_plan(...) -> None      # demo_planning then raises TypeError`,
    note:
      `Every block is a real run. The pattern to notice: the <b>action</b> changes when the board takes away the move the robot wanted (blocking (3, 0) deletes UP) or when the guard stands somewhere that makes another move better; the <b>value</b> changes with depth even when the move does not. In the planning half, the sequence changes exactly where the new precondition puts the new action.`,
  },
  "week4.s3": {
    cmd: "python3 ai_week4_logic_reasoning_project.py  ·  section 1",
    src:
`Rain Wet Slippery | Rain->Wet  Wet->Slippery  Safe
False False False    | True      True           True
False False True     | True      True           False
False True  False    | True      False          True
False True  True     | True      True           False
True  False False    | False     True           True
True  False True     | False     True           False
True  True  False    | True      False          True
True  True  True     | True      True           False`,
    note:
      `Eight rows, because three booleans give 2³ worlds. <code>Rain→Wet</code> is false in exactly two rows — the two where it rains and nothing gets wet — and true everywhere else, which is why implication is written <code>¬Rain ∨ Wet</code> on line 11. <code>Safe</code> is <code>not slippery</code>, so it is true in the same four rows where <code>Wet→Slippery</code> is false or vacuous.`,
  },

  "week4.s5": {
    cmd: "python3 ai_week4_logic_reasoning_project.py  ·  section 2",
    src:
`2) Forward chaining for campus delivery
derived: CanMove(Robot, Library)   because ['At(Robot, Dorm)', 'Clear(Dorm, Library)', 'Connected(Dorm, Library)']
derived: Reachable(Library)   because ['BatteryOK(Robot)', 'CanMove(Robot, Library)']
derived: Reachable(Cafe)   because ['Clear(Library, Cafe)', 'Connected(Library, Cafe)', 'Reachable(Library)']
derived: Reachable(Lab)   because ['Clear(Cafe, Lab)', 'Connected(Cafe, Lab)', 'Reachable(Cafe)']
derived: CanDeliver(Robot, Lab)   because ['PackageOnRobot(Robot)', 'Reachable(Lab)']
goal reached? True`,
    note:
      `Five derivations, one pass each, and every line names the premises it used. The chain runs <b>Dorm → Library → Cafe → Lab</b> and stops the moment <code>CanDeliver(Robot, Lab)</code> appears, because line 36 returns early when the goal is derived. That short-circuit is why the order of the rule list matters: a rule placed after the goal's rule may never fire.`,
  },

  "week4.s6": {
    cmd: "python3 ai_week4_logic_reasoning_project.py  ·  section 3",
    src:
`3) Backward chaining: prove a goal
try prove: SafeRoute
use rule: ['IndoorPath', 'Protected'] -> SafeRoute
  try prove: IndoorPath
  fact found: IndoorPath
  try prove: Protected
  use rule: ['Rain', 'Umbrella'] -> Protected
    try prove: Rain
    fact found: Rain
    try prove: Umbrella
    fact found: Umbrella
  proved: Protected
proved: SafeRoute
SafeRoute? True`,
    note:
      `The indentation <i>is</i> the proof tree: each level is one <code>premise</code> of a rule whose conclusion matches the goal. <code>IndoorPath</code> and <code>Protected</code> are proved left to right, and only then does the parent print <code>proved</code>. One missing fact anywhere in the tree turns every line above it into <code>failed</code>.`,
  },

  "week4.s9": {
    cmd: "the same file, run with one edit at a time",
    src:
`# 1. unchanged — section 2
derived: CanMove(Robot, Library) ... 5 derivations in total
goal reached? True

# 2. + Blocked(Dorm, Library) and rule {Blocked(Dorm, Library)} -> Unsafe(Dorm, Library),
#    placed FIRST in the rule list
derived: Unsafe(Dorm, Library)   because ['Blocked(Dorm, Library)']
derived: CanMove(Robot, Library)   because ['At(Robot, Dorm)', 'Clear(Dorm, Library)', 'Connected(Dorm, Library)']
derived: Reachable(Library)   ...
derived: Reachable(Cafe)   ...
derived: Reachable(Lab)   ...
derived: CanDeliver(Robot, Lab)   ...
goal reached? True

# 3. same edit, but the unsafe rule placed LAST
derived: CanMove(Robot, Library) ...
goal reached? True          # the goal short-circuits before the unsafe rule is ever tried
Unsafe(Dorm, Library) derived? False

# 4. Clear(Dorm, Library) removed from the facts
goal reached? False         # no "derived:" line is printed at all

# 5. new route Dorm -> Cafe -> Lab (2 facts + 2 rules, new rules first)
derived: CanMove(Robot, Cafe)   because ['At(Robot, Dorm)', 'Clear(Dorm, Cafe)', 'Connected(Dorm, Cafe)']
derived: Reachable(Cafe)   because ['BatteryOK(Robot)', 'CanMove(Robot, Cafe)']
derived: CanMove(Robot, Library)   ...
derived: Reachable(Library)   ...
derived: Reachable(Lab)   because ['Clear(Cafe, Lab)', 'Connected(Cafe, Lab)', 'Reachable(Cafe)']
derived: CanDeliver(Robot, Lab)   ...
goal reached? True

# 6. backward proof of the campus goal, using the section-2 facts and rules
try prove: CanDeliver(Robot, Lab)
use rule: ['PackageOnRobot(Robot)', 'Reachable(Lab)'] -> CanDeliver(Robot, Lab)
  try prove: Reachable(Lab)
  ... four levels down to 'fact found: At(Robot, Dorm)'
proved: CanDeliver(Robot, Lab)

# 7. backward proof when a leaf fact is missing (Umbrella removed)
    try prove: Umbrella
    failed: Umbrella
  failed: Protected
failed: SafeRoute
SafeRoute? False`,
    note:
      `Every block is a real run. Two lessons repeat: forward chaining only ever <b>adds</b> facts, so deriving <code>Unsafe(Dorm, Library)</code> cannot take <code>CanMove(Robot, Library)</code> away; and the rule list's order decides what is derived before the goal short-circuits. Removing a needed fact is the only thing that actually blocks the chain.`,
  },
  "week5.s3": {
    cmd: "python3 ai_week5_probability_bayes_project.py  ·  the Bayes demo",
    src:
`P(Rain) = 0.3
P(Alarm | Rain) = 0.9
P(Alarm | NotRain) = 0.35
P(Rain | Alarm) = 0.524`,
    note:
      `Read the last line against the second: a detector that fires 90% of the time when it rains ends up believing “rain” only <b>52.4%</b> of the time, because a 30% prior and a 35% false-alarm rate do most of the work. In odds form: prior odds 0.30/0.70 = 0.43, likelihood ratio 0.90/0.35 = 2.57, posterior odds 1.10 → 1.10/2.10 = 0.524.`,
  },

  "week5.s5": {
    cmd: "python3 ai_week5_probability_bayes_project.py  ·  the network queries",
    src:
`Query 1: evidence = Rain=True
{True: 0.5107, False: 0.4893}

Query 2: evidence = Rain=True, WetRoad=True
{True: 0.4489, False: 0.5511}

Query 3: evidence = Rain=True, WetRoad=True, Delay=True
{True: 0.3125, False: 0.6875}`,
    note:
      `Each dictionary is P(SafeRoute = True/False | evidence). Adding evidence makes the route progressively <i>less</i> safe: 0.489 risk with rain alone, 0.551 once the road is wet, 0.688 once the delivery is also delayed. Enumeration sums 64 joint terms for the first query — that is the cost this method pays for exactness.`,
  },

  "week5.s6": {
    cmd: "python3 ai_week5_probability_bayes_project.py  ·  the belief filter",
    src:
`obs=dry, belief P(WetRoad)=0.111
obs=wet, belief P(WetRoad)=0.652
obs=wet, belief P(WetRoad)=0.852
obs=wet, belief P(WetRoad)=0.899
obs=dry, belief P(WetRoad)=0.304
obs=wet, belief P(WetRoad)=0.741`,
    note:
      `Predict then update, six times. One dry reading does not clear the belief — it drops it from 0.90 to 0.30, because the transition step pulls the belief toward the midpoint before the observation is applied. That is why a single sensor reading never resets a filter.`,
  },

  "week5.s8": {
    cmd: "the same file, run with one edit at a time",
    src:
`# 1. unchanged
P(Rain) = 0.3
P(Alarm | Rain) = 0.9
P(Alarm | NotRain) = 0.35
P(Rain | Alarm) = 0.524

# 2. sheet 2's values: prior 0.35, alarm 0.80, false alarm 0.15
P(Rain | Alarm) = 0.742      # if prior_rain is also changed to 0.35
P(Rain | Alarm) = 0.696      # if only 0.80 / 0.15 are changed and the prior stays 0.30

# 3. route risk, unchanged file
clear               P(risk)=0.232
rain                P(risk)=0.489
rain + wet          P(risk)=0.551
rain + wet + delay  P(risk)=0.688

# 4. P_RAIN = {True: 0.35, False: 0.65}: the three printed queries and the
#    four risk bars do not change at all, because rain is observed in every one
Query 1 -> {True: 0.5107, False: 0.4893}
rain + wet + delay  P(risk)=0.688

# 5. but a query that does NOT observe rain does change
no evidence, P_RAIN 0.55/0.45 -> P(safe)=0.6263  risk=0.374
no evidence, P_RAIN 0.35/0.65 -> P(safe)=0.6777  risk=0.322
wet=True,    P_RAIN 0.55/0.45 -> P(safe)=0.4606  risk=0.539
wet=True,    P_RAIN 0.35/0.65 -> P(safe)=0.4708  risk=0.529

# 6. belief curve, unchanged file
obs=dry 0.111   obs=wet 0.652   obs=wet 0.852   obs=wet 0.899   obs=dry 0.304   obs=wet 0.741`,
    note:
      `The surprise of sheet 2 is in block 4: editing <code>P_RAIN</code> changes nothing that the program prints, because every query fixes <code>rain</code> as evidence and a prior cancels under normalisation. The prior only matters when rain is unknown (block 5). And the Bayes demo on sheet 1 never reads <code>P_RAIN</code> at all — its prior is the literal 0.30 on line 24.`,
  },
  "week6.s2": {
    cmd: "python3 ai_week6_decision_mdp_rl_project.py  ·  the route comparison",
    src:
`Expected utility of route options:
Fast A    : EU = 1.40
Balanced B: EU = 4.75
Safe C    : EU = 6.76`,
    note:
      `Three numbers, one decision: Safe C. The surprise is how much the failure utility dominates — with <code>U = [10, 3, -20]</code> the same rows read 5.00, 6.85 and 7.96, so raising the failure cost from −20 to −50 takes 3.6 points off Fast A and 1.2 off Safe C, widening the gap from 0.96 to 2.01. The file ships with −50 already in place (line 18).`,
  },

  "week6.s6": {
    cmd: "python3 ai_week6_decision_mdp_rl_project.py  ·  the policy grid",
    src:
`Policy from value iteration:
 →  →  →  →  G 
 ↑  ↑  #  ↑  ↑ 
 ↑  ↑  #  ↑  ↑ 
 ↑  ↑  #  ↑  ↑ 
 ↑  ↑  →  ↑  ↑ `,
    note:
      `Read it from the start at the bottom-left: the column of <code>#</code> splits the board, so the robot walks right along the bottom row to get around it, then turns up. Every arrow is the <code>argmax</code> over four one-step look-aheads, and the goal cell is printed as <code>G</code> because it has no action.`,
  },

  "week6.s7": {
    cmd: "python3 ai_week6_decision_mdp_rl_project.py with the reward list captured instead of plotted (seeded)",
    src:
`Q-learning reward curve, 140 episodes
seed 0: first 20 episodes mean −9.78   last 20 mean 7.57   best 8.60
seed 1: first 20 episodes mean −10.40  last 20 mean 7.57   best 8.60
seed 7: first 20 episodes mean −10.84  last 20 mean 8.56   best 8.60`,
    note:
      `The file plots this curve instead of printing it, so these numbers come from capturing the <code>rewards</code> list and seeding <code>np.random</code>; without a seed every run draws a different curve. The shape is the lesson: early episodes are negative (the −0.2 step cost plus −5 obstacle bumps), and the last twenty average about +8 against a theoretical 10.`,
  },

  "week6.s9": {
    cmd: "the same file, run with one edit at a time",
    src:
`# 1. unchanged — the file already contains U = [10, 3, -50]
Expected utility of route options:
Fast A    : EU = 1.40
Balanced B: EU = 4.75
Safe C    : EU = 6.76
Policy from value iteration:
 →  →  →  →  G 
 ↑  ↑  #  ↑  ↑ 
 ↑  ↑  #  ↑  ↑ 
 ↑  ↑  #  ↑  ↑ 
 ↑  ↑  →  ↑  ↑ 

# 2. sheet 2's starting point, U = [10, 3, -20]
Fast A    : EU = 5.00
Balanced B: EU = 6.85
Safe C    : EU = 7.96        # still Safe C

# 3. gamma 0.5 instead of 0.9 (same obstacles)
 →  →  →  →  G 
 ↑  ↑  #  ↑  ↑ 
 ↑  ↑  #  ↑  ↑ 
 ↑  ↑  #  ↑  ↑ 
 ↑  ↑  →  ↑  ↑ 
# identical to the gamma 0.9 policy: 0 of 21 cells change

# 4. obstacles moved to the commented original set {(2, 1), (2, 2), (3, 1)}
 →  →  →  →  G 
 ↑  ↑  ↑  ↑  ↑ 
 ↑  #  #  ↑  ↑ 
 ↑  #  →  ↑  ↑ 
 ↑  →  ↑  ↑  ↑ 
# 4 of 21 cells change

# 5. gamma 0.5 AND the moved obstacles
# same grid as block 4 — still 0 cells differ from block 4`,
    note:
      `Two edits, two different answers. The failure utility changes the <i>numbers</i> but not the choice; the discount changes neither the numbers printed nor a single arrow; moving the obstacles changes four arrows. That ranking — obstacles beat discount — is the observation sheet 2 is asking for.`,
  },
  "week7.s2": {
    cmd: "python3 ai_week7_neural_networks.py  ·  the shipped default is model = \"linear\"",
    src:
`epoch=   0, loss=0.3760, acc=0.623
epoch= 300, loss=0.1888, acc=0.682
epoch= 600, loss=0.1888, acc=0.682
epoch= 900, loss=0.1888, acc=0.682
epoch=1200, loss=0.1888, acc=0.682`,
    note:
      `This is the whole output of a plain run: <b>the file ships with <code>model = "linear"</code></b>, so the network is never trained until you change line 182. The loss here is mean squared error on a 0/1 target, which is why 0.1888 cannot be compared with the cross-entropy numbers on the next steps. Accuracy stops moving at 0.682 — a straight line has run out of things to learn.`,
  },

  "week7.s4": {
    cmd: "python3 ai_week7_neural_networks.py with model = \"logistic\"",
    src:
`epoch=   0, loss=0.6894, acc=0.577
epoch= 300, loss=0.5577, acc=0.682
epoch= 600, loss=0.5576, acc=0.682
epoch= 900, loss=0.5576, acc=0.682
epoch=1200, loss=0.5576, acc=0.682`,
    note:
      `Same 0.682 accuracy as the linear model, different loss scale — 0.5576 of cross-entropy against 0.1888 of squared error. The two are not comparable numbers; what matches is the ceiling. A sigmoid still draws one straight boundary, so it can only match the linear model's accuracy, not beat it.`,
  },

  "week7.s5": {
    cmd: "python3 ai_week7_neural_networks.py with model = \"mlp\"",
    src:
`epoch=   0, loss=0.6592, acc=0.586
epoch= 300, loss=0.5092, acc=0.768
epoch= 600, loss=0.4404, acc=0.823
epoch= 900, loss=0.4062, acc=0.845
epoch=1200, loss=0.3906, acc=0.855

final loss=0.3829, accuracy=0.850`,
    note:
      `Eight hidden units, and accuracy climbs past the straight-line ceiling: 0.682 → 0.850. The last line is not printed by the file — it is the final loss and accuracy after all 1500 epochs, since the loop only prints every 300th one. Compare this 0.3829 with the logistic 0.5576: <i>those</i> two are on the same scale, and the gap is the hidden layer.`,
  },

  "week7.s8": {
    cmd: "the same file, one edit at a time",
    src:
`# 1. shipped default: model = "linear"
epoch=   0, loss=0.3760, acc=0.623
epoch= 300, loss=0.1888, acc=0.682
...
# final: loss=0.1888, accuracy=0.682

# 2. model = "logistic"
epoch=   0, loss=0.6894, acc=0.577
epoch= 300, loss=0.5577, acc=0.682
...
# final: loss=0.5576, accuracy=0.682

# 3. model = "mlp"
epoch=   0, loss=0.6592, acc=0.586
epoch= 300, loss=0.5092, acc=0.768
epoch= 600, loss=0.4404, acc=0.823
epoch= 900, loss=0.4062, acc=0.845
epoch=1200, loss=0.3906, acc=0.855
# final: loss=0.3829, accuracy=0.850

# 4. mlp, hidden=8  -> unchanged (8 is already the default)
# 5. mlp, lr=0.06
epoch= 300, loss=0.5308, acc=0.755
epoch=1200, loss=0.4062, acc=0.845
# final: loss=0.3934, accuracy=0.850

# 6. mlp, epochs=1200
epoch=   0, loss=0.6592, acc=0.586
epoch= 300, loss=0.5092, acc=0.768
epoch= 600, loss=0.4404, acc=0.823
epoch= 900, loss=0.4062, acc=0.845
# no epoch=1200 line: the loop stops at 1199
# final: loss=0.3907, accuracy=0.855

# 7. mlp, seed=7
epoch=   0, loss=0.5699, acc=0.750
epoch= 300, loss=0.4293, acc=0.795
epoch= 600, loss=0.4122, acc=0.827
epoch= 900, loss=0.4033, acc=0.850
epoch=1200, loss=0.3974, acc=0.855
# final: loss=0.3930, accuracy=0.864

# 8. mlp, hidden=4 and hidden=16
hidden=4   final accuracy=0.855, loss=0.3941
hidden=16  final accuracy=0.855, loss=0.3759`,
    note:
      `Three models, one string apart. <b>Accuracy</b> separates them (0.682, 0.682, 0.850); <b>loss</b> does not, because the linear model reports squared error and the other two report cross-entropy. And on sheet 2's four suggestions, only two do anything: <code>hidden = 8</code> is already the default, and <code>epochs = 1200</code> simply removes the last printed line.`,
  },
};
