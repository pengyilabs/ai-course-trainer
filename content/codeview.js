/* The code column.

   Every lesson section points at one block:
     kind "professor"   verbatim lines from the professor's files
     kind "illustrative" written for this trainer (the module script does not cover it)
     kind "output"       what the module script prints
   Professor entries carry the real 1-based line numbers of the source file. */

window.CODEVIEW = {
  "week0.s1": {
    "kind": "illustrative",
    "title": "Data types",
    "src": "# The five types that carry most of an AI project\nstart = (4, 0)             # tuple  - a fixed position\ngoal = (0, 4)              # tuple  - another fixed position\nfrontier = [(0, (4, 0))]   # list   - a queue or a stack\nparent = {start: None}     # dict   - state -> where we came from\nvisited = set()            # set    - O(1) \"have I seen this?\"\ncost, steps = 0.0, 0       # float and int",
    "note": "The script uses exactly these shapes: tuples for cells, a dict for parents, a set for visited."
  },
  "week0.s2": {
    "kind": "illustrative",
    "title": "Control flow",
    "src": "for state in [\"Library\", \"Cafeteria\", \"Engineering\"]:\n    if state == \"Library\":\n        print(\"pick up the textbook\")    # first matching branch wins\n    elif state == \"Cafeteria\":\n        print(\"deliver lunch\")           # only if the first test was False\n    else:\n        print(\"nothing to do here\")      # everything else",
    "note": "Agent decisions in the project are if/elif chains; Paper C's code reading is about branch order."
  },
  "week0.s3": {
    "kind": "illustrative",
    "title": "Reading AI code",
    "src": "def astar(start, goal):\n    \"\"\"Read the signature, the docstring, then the loop.\"\"\"\n    frontier = [(0, start)]        # 1. what is in the frontier?\n    while frontier:                # 2. while there is work left...\n        g, s = heapq.heappop(frontier)\n        if s == goal:              # 3. how does it stop?\n            return g\n    return None                    # 4. what if it never gets there?",
    "note": "A recipe for every listing in Sections IV: name, docstring, loop, stop condition."
  },
  "week1.s1": {
    "kind": "professor",
    "file": "ai_week1_agent_project.py",
    "from": 77,
    "to": 98,
    "src": "def run_episode(max_steps=20):\n    env = CampusEnvironment()\n    state = env.start\n    path = [state]\n\n    for step in range(max_steps):\n        percept = env.percept(state)\n        action = simple_goal_agent(percept, env)\n        next_state = env.transition(state, action)\n        print(f\"step={step:02d}, state={state}, action={action}, next={next_state}\")\n        if next_state == state:\n            print(\"The agent is stuck. A smarter search algorithm is needed.\")\n            break\n        state = next_state\n        path.append(state)\n        if state == env.goal:\n            print(\"Goal reached!\")\n            break\n\n    print(\"Path:\", path)\n\n",
    "note": "The project's whole loop: percept in, action out, environment moves, stop when stuck."
  },
  "week1.s2": {
    "kind": "professor",
    "file": "ai_week1_agent_project.py",
    "from": 24,
    "to": 52,
    "src": "class CampusEnvironment:\n    def __init__(self):\n        self.rows = 5\n        self.cols = 5\n        self.start = State(0, 0)\n        self.goal = State(4, 4)\n        # self.obstacles = {State(1, 1), State(2, 1), State(3, 3)}\n        self.obstacles = {State(0, 1), State(2, 1), State(2, 2), State(3,3), State(2,4), State(0,3), State(1,3)}\n\n\n    def valid(self, state):\n        inside = 0 <= state.row < self.rows and 0 <= state.col < self.cols\n        return inside and state not in self.obstacles\n\n    def transition(self, state, action):\n        dr, dc = ACTIONS[action]\n        next_state = State(state.row + dr, state.col + dc)\n        if self.valid(next_state):\n            return next_state\n        return state\n\n    def percept(self, state):\n        return {\n            \"position\": state,\n            \"goal\": self.goal,\n            \"obstacles\": self.obstacles,\n        }\n\n",
    "note": "The environment class is where percept, transition and goals actually live."
  },
  "week1.s3": {
    "kind": "illustrative",
    "title": "PEAS",
    "src": "# PEAS is a design checklist, not a class - here it is written as data\nPEAS = {\n    \"P\": [\"battery level\", \"obstacle ahead\", \"goal reached\"],\n    \"E\": [\"campus grid\", \"rooms\", \"deadlines\"],\n    \"A\": [\"move north/south/east/west\", \"recharge\"],\n    \"S\": [\"deliver the textbook\", \"stay within battery limit\"],\n}",
    "note": "The module script never names PEAS; this spelling shows the four columns you must fill in."
  },
  "week1.s4": {
    "kind": "illustrative",
    "title": "Environment properties",
    "src": "ENVIRONMENT = {\n    \"observable\": \"fully\",     # the agent sees the whole grid\n    \"deterministic\": True,     # same action -> same next state\n    \"episodic\": False,         # a decision now changes later ones\n    \"static\": True,            # rooms do not move\n    \"discrete\": True,          # grid cells, not smooth space\n    \"agents\": 1,\n}",
    "note": "The script encodes these properties by construction; this dictionary makes them explicit."
  },
  "week1.s5": {
    "kind": "illustrative",
    "title": "Five agent types",
    "src": "def reflex_agent(percept):\n    return \"north\" if percept[\"obstacle_ahead\"] else \"east\"\n\ndef goal_based_agent(percept, goal):\n    # still no memory: a dead end traps it, which is the next section\n    return step_towards(percept[\"position\"], goal)",
    "note": "Only the reflex-with-goal-test agent exists in the script; the other four types are slide-only."
  },
  "week1.s6": {
    "kind": "professor",
    "file": "ai_week1_agent_project.py",
    "from": 10,
    "to": 14,
    "src": "class State:\n    row: int\n    col: int\n\n",
    "note": "The project's State is the problem representation: position, carrying, battery."
  },
  "week1.s7": {
    "kind": "professor",
    "file": "ai_week1_agent_project.py",
    "from": 57,
    "to": 76,
    "src": "def simple_goal_agent(percept, env):\n    \"\"\"Choose the action that seems to get closer to the goal.\"\"\"\n    state = percept[\"position\"]\n    goal = percept[\"goal\"]\n    # best_action = None\n    best_action = \"Wait\"\n    # best_score = 10**9\n    best_score = manhattan(state, goal)\n\n    for action in ACTIONS:\n        if action == \"wait\":\n            continue\n        next_state = env.transition(state, action)\n        score = manhattan(next_state, goal)\n        if score < best_score:\n            best_score = score\n            best_action = action\n    return best_action\n\n",
    "note": "The greedy agent in full: one if/elif, no memory, and the dead end that motivates search."
  },
  "week2.s1": {
    "kind": "professor",
    "file": "ai_week2_search_csp_project.py",
    "from": 46,
    "to": 53,
    "src": "def neighbors(s):\n    r, c = s\n    for name, (dr, dc, base) in ACTIONS.items():\n        ns = (r + dr, c + dc)\n        if in_bounds(ns) and passable(ns):\n            yield name, ns, base + EXTRA_COST.get(ns, 0)\n\n",
    "note": "A search problem begins here: the legal moves from a cell."
  },
  "week2.s2": {
    "kind": "professor",
    "file": "ai_week2_search_csp_project.py",
    "from": 54,
    "to": 62,
    "src": "def reconstruct(parent, goal):\n    path = []\n    cur = goal\n    while cur is not None:\n        path.append(cur)\n        cur = parent[cur]\n    return list(reversed(path))\n\n",
    "note": "Rebuilding the path is what separates the tree picture from the graph implementation."
  },
  "week2.s3": {
    "kind": "professor",
    "file": "ai_week2_search_csp_project.py",
    "from": 63,
    "to": 78,
    "src": "def bfs(start, goal):\n    frontier = deque([start])\n    parent = {start: None}\n    expanded = 0\n    while frontier:\n        s = frontier.popleft()\n        expanded += 1\n        if s == goal:\n            return reconstruct(parent, goal), expanded\n        for _, ns, _ in neighbors(s):\n            if ns not in parent:\n                parent[ns] = s\n                frontier.append(ns)\n    return None, expanded\n\n",
    "note": "BFS in the project: a queue, a visited set, and the first goal found is fewest moves."
  },
  "week2.s4": {
    "kind": "professor",
    "file": "ai_week2_search_csp_project.py",
    "from": 95,
    "to": 115,
    "src": "def ucs(start, goal):\n    pq = [(0, start)]\n    parent = {start: None}\n    cost = {start: 0}\n    expanded = 0\n    while pq:\n        g, s = heapq.heappop(pq)\n        if g != cost[s]:\n            continue\n        expanded += 1\n        if s == goal:\n            return reconstruct(parent, goal), cost[goal], expanded\n        for _, ns, step_cost in neighbors(s):\n            ng = g + step_cost\n            if ns not in cost or ng < cost[ns]:\n                cost[ns] = ng\n                parent[ns] = s\n                heapq.heappush(pq, (ng, ns))\n    return None, float(\"inf\"), expanded\n\n",
    "note": "UCS: the priority queue is ordered by cost, so the cheapest node leaves first."
  },
  "week2.s5": {
    "kind": "professor",
    "file": "ai_week2_search_csp_project.py",
    "from": 140,
    "to": 162,
    "src": "def astar(start, goal):\n    pq = [(manhattan(start, goal), 0, start)]\n    parent = {start: None}\n    cost = {start: 0}\n    expanded = 0\n    while pq:\n        _, g, s = heapq.heappop(pq)\n        if g != cost[s]:\n            continue\n        expanded += 1\n        if s == goal:\n            return reconstruct(parent, goal), cost[goal], expanded\n        for _, ns, step_cost in neighbors(s):\n            ng = g + step_cost\n            if ns not in cost or ng < cost[ns]:\n                cost[ns] = ng\n                parent[ns] = s\n                f = ng + manhattan(ns, goal)\n                heapq.heappush(pq, (f, ng, ns))\n    return None, float(\"inf\"), expanded\n\n\n# ---------- CSP example: assign three delivery tasks to time slots ----------",
    "note": "A*: the same loop as UCS with f = g + h deciding the order."
  },
  "week2.s6": {
    "kind": "professor",
    "file": "ai_week2_search_csp_project.py",
    "from": 120,
    "to": 139,
    "src": "def greedy(start, goal):\n    pq = [(manhattan(start, goal), start)]\n    parent = {start: None}\n    expanded = 0\n    seen = set()\n    while pq:\n        _, s = heapq.heappop(pq)\n        if s in seen:\n            continue\n        seen.add(s)\n        expanded += 1\n        if s == goal:\n            return reconstruct(parent, goal), expanded\n        for _, ns, _ in neighbors(s):\n            if ns not in seen and ns not in parent:\n                parent[ns] = s\n                heapq.heappush(pq, (manhattan(ns, goal), ns))\n    return None, expanded\n\n",
    "note": "Greedy best-first is the third strategy in the script: h only, and it can be wrong."
  },
  "week2.s7": {
    "kind": "professor",
    "file": "ai_week2_search_csp_project.py",
    "from": 189,
    "to": 204,
    "src": "def backtracking_search(assignment=None):\n    if assignment is None:\n        assignment = {}\n    if len(assignment) == len(TASKS):\n        return assignment\n    var = select_unassigned_variable(assignment)\n    for value in DOMAINS[var]:\n        if consistent(var, value, assignment):\n            assignment[var] = value\n            result = backtracking_search(assignment)\n            if result is not None:\n                return result\n            del assignment[var]\n    return None\n\n",
    "note": "Backtracking search: assign, check, recurse, undo."
  },
  "week2.s8": {
    "kind": "output",
    "file": "expected output of ai_week2_search_csp_project.py",
    "src": "Campus map:\nS..#..\n.#....\n...#..\n.##...\n...#G.\nstart: (0, 0) goal: (4, 4)\nBFS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=8, expanded=21\nDFS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (1, 5), (2, 5), (3, 5), (3, 4), (4, 4)], cost=10, expanded=12\nGreedy : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=8, expanded=9\nUCS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=13, expanded=24\nA*     : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=13, expanded=22\nCSP schedule: {'lab': '09:00', 'office': '10:00', 'library': '11:00'}",
    "note": "The script as run by the professor, so you can compare your own output."
  },
  "week2.s9": {
    "kind": "professor",
    "file": "ai_week2_search_csp_project.py",
    "from": 205,
    "to": 224,
    "src": "def print_path(name, result):\n    if len(result) == 2:\n        path, expanded = result\n        cost = len(path) - 1 if path else None\n    else:\n        path, cost, expanded = result\n    print(f\"{name:7s}: path={path}, cost={cost}, expanded={expanded}\")\n\n\nif __name__ == \"__main__\":\n    print(\"Campus map:\")\n    for row in GRID:\n        print(row)\n    print(\"start:\", START, \"goal:\", GOAL)\n    print_path(\"BFS\", bfs(START, GOAL))\n    print_path(\"DFS\", dfs(START, GOAL))\n    print_path(\"Greedy\", greedy(START, GOAL))\n    print_path(\"UCS\", ucs(START, GOAL))\n    print_path(\"A*\", astar(START, GOAL))\n    print(\"CSP schedule:\", backtracking_search())\n",
    "note": "The whole run is these lines: <code>print_path()</code> decides how the <code>cost</code> column is computed, and the last line is the only one that consults <code>TASKS</code> and <code>DOMAINS</code>."
  },
  "week3.s1": {
    "kind": "professor",
    "file": "ai_week3_game_planning_project.py",
    "from": 22,
    "to": 29,
    "src": "class GameState:\n    robot: Tuple[int, int]\n    guard: Tuple[int, int]\n    goal: Tuple[int, int]\n    obstacles: frozenset\n    turn: str = \"ROBOT\"   # ROBOT maximizes, GUARD minimizes\n\n",
    "note": "A game state is just the board plus whose turn it is."
  },
  "week3.s2": {
    "kind": "professor",
    "file": "ai_week3_game_planning_project.py",
    "from": 68,
    "to": 86,
    "src": "def minimax(state: GameState, depth: int):\n    if depth == 0 or terminal(state):\n        return utility(state), None\n    if state.turn == \"ROBOT\":\n        best_value, best_action = float(\"-inf\"), None\n        for action, child in successors(state):\n            value, _ = minimax(child, depth - 1)\n            if value > best_value:\n                best_value, best_action = value, action\n        return best_value, best_action\n    else:\n        best_value, best_action = float(\"inf\"), None\n        for action, child in successors(state):\n            value, _ = minimax(child, depth - 1)\n            if value < best_value:\n                best_value, best_action = value, action\n        return best_value, best_action\n\n",
    "note": "Minimax in eight lines: MAX picks the largest value, MIN the smallest."
  },
  "week3.s3": {
    "kind": "professor",
    "file": "ai_week3_game_planning_project.py",
    "from": 87,
    "to": 112,
    "src": "def alphabeta(state: GameState, depth: int, alpha=float(\"-inf\"), beta=float(\"inf\")):\n    if depth == 0 or terminal(state):\n        return utility(state), None\n    if state.turn == \"ROBOT\":\n        best_action = None\n        for action, child in successors(state):\n            value, _ = alphabeta(child, depth - 1, alpha, beta)\n            if value > alpha:\n                alpha, best_action = value, action\n            if alpha >= beta:\n                break\n        return alpha, best_action\n    else:\n        best_action = None\n        for action, child in successors(state):\n            value, _ = alphabeta(child, depth - 1, alpha, beta)\n            if value < beta:\n                beta, best_action = value, action\n            if beta <= alpha:\n                break\n        return beta, best_action\n\n# ------------------------------------------------------------\n# Part 2: Planning with preconditions and effects\n# ------------------------------------------------------------\n",
    "note": "Alpha-beta wraps minimax and drops branches that cannot change the answer."
  },
  "week3.s4": {
    "kind": "professor",
    "file": "ai_week3_game_planning_project.py",
    "from": 44,
    "to": 47,
    "src": "def terminal(state: GameState):\n    return state.robot == state.goal or state.robot == state.guard\n\n",
    "note": "Terminal test and utility: where the search stops and what it scores."
  },
  "week3.s5": {
    "kind": "professor",
    "file": "ai_week3_game_planning_project.py",
    "from": 114,
    "to": 120,
    "src": "class Action:\n    name: str\n    pre: frozenset\n    add: frozenset\n    delete: frozenset\n\n",
    "note": "A planning action: name, preconditions, effects - the Action dataclass."
  },
  "week3.s6": {
    "kind": "professor",
    "file": "ai_week3_game_planning_project.py",
    "from": 129,
    "to": 145,
    "src": "def forward_plan(initial: Set[str], goal: Set[str], actions: List[Action]):\n    frontier = [(initial, [])]\n    visited = {frozenset(initial)}\n    while frontier:\n        state, plan = frontier.pop(0)\n        if goal.issubset(state):\n            return plan\n        for a in actions:\n            if applicable(a, state):\n                ns = apply(a, state)\n                fns = frozenset(ns)\n                if fns not in visited:\n                    visited.add(fns)\n                    frontier.append((ns, plan + [a.name]))\n    return None\n\n",
    "note": "Forward planning: apply any action whose preconditions are met, until the goal holds."
  },
  "week3.s7": {
    "kind": "professor",
    "file": "ai_week3_game_planning_project.py",
    "from": 159,
    "to": 173,
    "src": "def demo_planning():\n    actions = [\n        Action(\"move_home_to_lab\", frozenset({\"at_home\"}), frozenset({\"at_lab\"}), frozenset({\"at_home\"})),\n        Action(\"pick_package\", frozenset({\"at_lab\", \"package_at_lab\"}), frozenset({\"has_package\"}), frozenset({\"package_at_lab\"})),\n        Action(\"move_lab_to_library\", frozenset({\"at_lab\"}), frozenset({\"at_library\"}), frozenset({\"at_lab\"})),\n        Action(\"deliver_package\", frozenset({\"at_library\", \"has_package\"}), frozenset({\"delivered\"}), frozenset({\"has_package\"})),\n    ]\n    initial = {\"at_home\", \"package_at_lab\"}\n    goal = {\"delivered\"}\n    plan = forward_plan(initial, goal, actions)\n    print(\"Plan:\")\n    for step, name in enumerate(plan, 1):\n        print(step, name)\n\n",
    "note": "The planning demo that prints the plan you see on the slides."
  },
  "week3.s8": {
    "kind": "professor",
    "file": "ai_week3_game_planning_project.py",
    "from": 146,
    "to": 171,
    "src": "def demo_game_search():\n    state = GameState(\n        robot=(4, 0),\n        guard=(2, 3),\n        goal=(0, 4),\n        obstacles=frozenset({(2, 1), (3, 2)})\n    )\n    v1, a1 = minimax(state, depth=4)\n    v2, a2 = alphabeta(state, depth=4)\n    print(\"Minimax:\", v1, a1)\n    print(\"Alpha-beta:\", v2, a2)\n\n\ndef demo_planning():\n    actions = [\n        Action(\"move_home_to_lab\", frozenset({\"at_home\"}), frozenset({\"at_lab\"}), frozenset({\"at_home\"})),\n        Action(\"pick_package\", frozenset({\"at_lab\", \"package_at_lab\"}), frozenset({\"has_package\"}), frozenset({\"package_at_lab\"})),\n        Action(\"move_lab_to_library\", frozenset({\"at_lab\"}), frozenset({\"at_library\"}), frozenset({\"at_lab\"})),\n        Action(\"deliver_package\", frozenset({\"at_library\", \"has_package\"}), frozenset({\"delivered\"}), frozenset({\"has_package\"})),\n    ]\n    initial = {\"at_home\", \"package_at_lab\"}\n    goal = {\"delivered\"}\n    plan = forward_plan(initial, goal, actions)\n    print(\"Plan:\")\n    for step, name in enumerate(plan, 1):\n        print(step, name)\n",
    "note": "The two demos are where both homework sheets do their editing: the guard, the obstacles and the depth on lines 147-154, the action list on lines 161-165. <code>print(step, name)</code> is also why a missing plan raises instead of printing nothing."
  },
  "week4.s1": {
    "kind": "illustrative",
    "title": "Knowledge vs maps",
    "src": "MAP = {(0, 0): \"Library\", (0, 4): \"Engineering\"}   # where things are\n\nRULES = [                                            # what must be true\n    (frozenset({\"low_battery\"}), frozenset({\"recharge\"})),\n    (frozenset({\"carrying_textbook\", \"at_goal\"}), frozenset({\"deliver\"})),\n]",
    "note": "The script stores facts and rules as sets; this is that idea without the inference engine."
  },
  "week4.s2": {
    "kind": "professor",
    "file": "ai_week4_logic_reasoning_project.py",
    "from": 10,
    "to": 13,
    "src": "def implies(a, b):\n    return (not a) or b\n\n",
    "note": "Implication as code: not a and b is the whole truth table row."
  },
  "week4.s3": {
    "kind": "professor",
    "file": "ai_week4_logic_reasoning_project.py",
    "from": 14,
    "to": 23,
    "src": "def truth_table_rain_example():\n    print(\"\\n1) Propositional logic truth table\")\n    print(\"Rain Wet Slippery | Rain->Wet  Wet->Slippery  Safe\")\n    for rain, wet, slippery in product([False, True], repeat=3):\n        rule1 = implies(rain, wet)\n        rule2 = implies(wet, slippery)\n        safe = not slippery\n        print(f\"{rain!s:5} {wet!s:5} {slippery!s:8} | {rule1!s:9} {rule2!s:14} {safe}\")\n\n",
    "note": "The truth table the script prints for the rain example."
  },
  "week4.s4": {
    "kind": "illustrative",
    "title": "Inference rules",
    "src": "def modus_ponens(facts, rules):\n    for premise, conclusion in rules:\n        if premise <= facts:          # every premise already known?\n            return conclusion         # then the conclusion is known too\n    return None\n\nprint(modus_ponens({\"rain\"}, [({\"rain\"}, {\"wet_ground\"})]))   # {'wet_ground'}",
    "note": "The script implements this inside forward_chain; here it is separated so the rule is visible."
  },
  "week4.s5": {
    "kind": "professor",
    "file": "ai_week4_logic_reasoning_project.py",
    "from": 24,
    "to": 40,
    "src": "def forward_chain(facts, rules, goal=None, verbose=True):\n    \"\"\"Rules are pairs: (premises_set, conclusion).\"\"\"\n    facts = set(facts)\n    changed = True\n    while changed:\n        changed = False\n        for premises, conclusion in rules:\n            if premises.issubset(facts) and conclusion not in facts:\n                facts.add(conclusion)\n                changed = True\n                if verbose:\n                    print(f\"derived: {conclusion}   because {sorted(premises)}\")\n                if goal is not None and conclusion == goal:\n                    return True, facts\n    return (goal in facts if goal is not None else False), facts\n\n",
    "note": "Forward chaining: fire every rule whose premises are satisfied, then repeat."
  },
  "week4.s6": {
    "kind": "professor",
    "file": "ai_week4_logic_reasoning_project.py",
    "from": 66,
    "to": 81,
    "src": "def backward_chain(goal, facts, rules, depth=0):\n    indent = \"  \" * depth\n    print(f\"{indent}try prove: {goal}\")\n    if goal in facts:\n        print(f\"{indent}fact found: {goal}\")\n        return True\n    for premises, conclusion in rules:\n        if conclusion == goal:\n            print(f\"{indent}use rule: {sorted(premises)} -> {goal}\")\n            if all(backward_chain(p, facts, rules, depth + 1) for p in premises):\n                print(f\"{indent}proved: {goal}\")\n                return True\n    print(f\"{indent}failed: {goal}\")\n    return False\n\n",
    "note": "Backward chaining: start from the goal and work back through rules."
  },
  "week4.s7": {
    "kind": "professor",
    "file": "ai_week4_logic_reasoning_project.py",
    "from": 93,
    "to": 107,
    "src": "def unify(pattern, fact):\n    \"\"\"Very small unifier for tuple terms, e.g. ('Clear','x','y'). Variables are lowercase strings.\"\"\"\n    if len(pattern) != len(fact) or pattern[0] != fact[0]:\n        return None\n    subst = {}\n    for p, f in zip(pattern[1:], fact[1:]):\n        if isinstance(p, str) and p.islower():\n            if p in subst and subst[p] != f:\n                return None\n            subst[p] = f\n        elif p != f:\n            return None\n    return subst\n\n",
    "note": "Unification: match a pattern with variables against a concrete fact."
  },
  "week4.s8": {
    "kind": "output",
    "file": "expected output, ai_week4_logic_reasoning_project.py",
    "src": "2) Forward chaining for campus delivery\nderived: CanMove(Robot, Library)   because ['At(Robot, Dorm)', 'Clear(Dorm, Library)', 'Connected(Dorm, Library)']\nderived: Reachable(Library)   because ['BatteryOK(Robot)', 'CanMove(Robot, Library)']\nderived: Reachable(Cafe)   because ['Clear(Library, Cafe)', 'Connected(Library, Cafe)', 'Reachable(Library)']\nderived: Reachable(Lab)   because ['Clear(Cafe, Lab)', 'Connected(Cafe, Lab)', 'Reachable(Cafe)']\nderived: CanDeliver(Robot, Lab)   because ['PackageOnRobot(Robot)', 'Reachable(Lab)']\ngoal reached? True\n\n3) Backward chaining: prove a goal\ntry prove: SafeRoute\nuse rule: ['IndoorPath', 'Protected'] -> SafeRoute\n  try prove: IndoorPath\n  fact found: IndoorPath\n  try prove: Protected\n  use rule: ['Rain', 'Umbrella'] -> Protected\n    try prove: Umbrella\n    fact found: Umbrella\n    try prove: Rain\n    fact found: Rain\n  proved: Protected\nproved: SafeRoute\nSafeRoute? True",
    "note": "The script's own run, including the chaining trace."
  },
  "week4.s9": {
    "kind": "professor",
    "file": "ai_week4_logic_reasoning_project.py",
    "from": 41,
    "to": 63,
    "src": "def campus_robot_forward_chain():\n    print(\"\\n2) Forward chaining for campus delivery\")\n    facts = {\n        \"At(Robot, Dorm)\",\n        \"Connected(Dorm, Library)\",\n        \"Connected(Library, Cafe)\",\n        \"Connected(Cafe, Lab)\",\n        \"Clear(Dorm, Library)\",\n        \"Clear(Library, Cafe)\",\n        \"Clear(Cafe, Lab)\",\n        \"BatteryOK(Robot)\",\n        \"PackageOnRobot(Robot)\",\n    }\n    rules = [\n        ({\"At(Robot, Dorm)\", \"Connected(Dorm, Library)\", \"Clear(Dorm, Library)\"}, \"CanMove(Robot, Library)\"),\n        ({\"CanMove(Robot, Library)\", \"BatteryOK(Robot)\"}, \"Reachable(Library)\"),\n        ({\"Reachable(Library)\", \"Connected(Library, Cafe)\", \"Clear(Library, Cafe)\"}, \"Reachable(Cafe)\"),\n        ({\"Reachable(Cafe)\", \"Connected(Cafe, Lab)\", \"Clear(Cafe, Lab)\"}, \"Reachable(Lab)\"),\n        ({\"Reachable(Lab)\", \"PackageOnRobot(Robot)\"}, \"CanDeliver(Robot, Lab)\"),\n    ]\n    ok, all_facts = forward_chain(facts, rules, goal=\"CanDeliver(Robot, Lab)\")\n    print(\"goal reached?\", ok)\n    return all_facts\n",
    "note": "The whole homework lives in these lines: the fact set on 43-53, the rule list on 54-60. A rule is a pair (premises, conclusion) and a fact is a ground string, which is why the new route is added as two facts plus two rules rather than by editing an existing one."
  },
  "week5.s1": {
    "kind": "professor",
    "file": "ai_week5_probability_bayes_project.py",
    "from": 11,
    "to": 15,
    "src": "def normalize(dist):\n    total = sum(dist.values())\n    return {k: v / total for k, v in dist.items()}\n\n",
    "note": "Normalising a distribution is the step that turns counts into probabilities."
  },
  "week5.s2": {
    "kind": "professor",
    "file": "ai_week5_probability_bayes_project.py",
    "from": 42,
    "to": 45,
    "src": "def P_wet(wet, rain):\n    p = 0.80 if rain else 0.20\n    return p if wet else 1 - p\n",
    "note": "The conditional tables of the network, written as functions of the parent."
  },
  "week5.s3": {
    "kind": "professor",
    "file": "ai_week5_probability_bayes_project.py",
    "from": 16,
    "to": 22,
    "src": "def bayes_rule(prior_rain, p_alarm_given_rain, p_alarm_given_no_rain):\n    \"\"\"Compute P(Rain | Alarm) from Bayes rule.\"\"\"\n    numerator = p_alarm_given_rain * prior_rain\n    denominator = numerator + p_alarm_given_no_rain * (1 - prior_rain)\n    return numerator / denominator\n\n",
    "note": "Bayes' rule as three lines: numerator, evidence, divide."
  },
  "week5.s4": {
    "kind": "professor",
    "file": "ai_week5_probability_bayes_project.py",
    "from": 71,
    "to": 81,
    "src": "def joint_probability(rain, wet, low_visibility, slip, delay, safe):\n    return (\n        P_RAIN[rain]\n        * P_wet(wet, rain)\n        * P_visibility(low_visibility, rain)\n        * P_slip(slip, wet)\n        * P_delay(delay, low_visibility)\n        * P_safe(safe, slip, delay)\n    )\n\n",
    "note": "Factorising the joint: P(rain) P(wet|rain) P(low|rain) ... - exactly the network."
  },
  "week5.s5": {
    "kind": "professor",
    "file": "ai_week5_probability_bayes_project.py",
    "from": 82,
    "to": 108,
    "src": "def query_safe_route(evidence):\n    \"\"\"Enumeration inference: compute P(SafeRoute | evidence).\"\"\"\n    variables = [\"rain\", \"wet\", \"low_visibility\", \"slip\", \"delay\", \"safe\"]\n    hidden = [v for v in variables if v not in evidence]\n    dist = {True: 0.0, False: 0.0}\n\n    for safe_value in [True, False]:\n        fixed = dict(evidence)\n        fixed[\"safe\"] = safe_value\n        unknown = [v for v in variables if v not in fixed]\n        total = 0.0\n        for values in itertools.product([True, False], repeat=len(unknown)):\n            assignment = dict(zip(unknown, values))\n            assignment.update(fixed)\n            total += joint_probability(\n                assignment[\"rain\"],\n                assignment[\"wet\"],\n                assignment[\"low_visibility\"],\n                assignment[\"slip\"],\n                assignment[\"delay\"],\n                assignment[\"safe\"],\n            )\n        dist[safe_value] = total\n\n    return normalize(dist)\n\n",
    "note": "Inference by enumeration: sum the rows of the joint that match the evidence."
  },
  "week5.s6": {
    "kind": "professor",
    "file": "ai_week5_probability_bayes_project.py",
    "from": 143,
    "to": 174,
    "src": "def temporal_filtering_demo():\n    \"\"\"Simple belief tracking: update belief about WetRoad over time.\"\"\"\n    observations = [\"dry\", \"wet\", \"wet\", \"wet\", \"dry\", \"wet\"]\n    belief_wet = 0.30\n    transition_stay = 0.75\n    likelihood = {\n        \"wet\": {True: 0.85, False: 0.20},\n        \"dry\": {True: 0.15, False: 0.80},\n    }\n\n    beliefs = []\n    for obs in observations:\n        # predict\n        prior_wet = transition_stay * belief_wet + (1 - transition_stay) * (1 - belief_wet)\n\n        # update\n        p_obs = likelihood[obs][True] * prior_wet + likelihood[obs][False] * (1 - prior_wet)\n        belief_wet = likelihood[obs][True] * prior_wet / p_obs\n        beliefs.append(belief_wet)\n        print(f\"obs={obs:3s}, belief P(WetRoad)={belief_wet:.3f}\")\n\n    plt.figure(figsize=(7, 4))\n    plt.plot(range(1, len(beliefs) + 1), beliefs, marker=\"o\")\n    plt.ylim(0, 1)\n    plt.xlabel(\"time step\")\n    plt.ylabel(\"belief P(WetRoad)\")\n    plt.title(\"Temporal belief filtering\")\n    plt.grid(alpha=0.3)\n    plt.tight_layout()\n    plt.show()\n\n",
    "note": "Filtering over time: carry the belief forward, then update on the new reading."
  },
  "week5.s7": {
    "kind": "illustrative",
    "title": "From beliefs to decisions",
    "src": "belief = query_safe_route({\"rain\": True})   # P(safe) from the network\neu_corridor = 0.62 * 10 + 0.38 * -4\neu_outdoor = 0.30 * 10 + 0.70 * -4\nprint(eu_corridor, eu_outdoor)                # 4.68, 0.2 - next week formalises this",
    "note": "Week 5 stops at probability; the utility arithmetic that follows is week 6's job."
  },
  "week5.s8": {
    "kind": "professor",
    "file": "ai_week5_probability_bayes_project.py",
    "from": 16,
    "to": 40,
    "src": "def bayes_rule(prior_rain, p_alarm_given_rain, p_alarm_given_no_rain):\n    \"\"\"Compute P(Rain | Alarm) from Bayes rule.\"\"\"\n    numerator = p_alarm_given_rain * prior_rain\n    denominator = numerator + p_alarm_given_no_rain * (1 - prior_rain)\n    return numerator / denominator\n\n\ndef simple_bayes_demo():\n    prior_rain = 0.30\n    # p_alarm_given_rain = 0.80\n    p_alarm_given_rain = 0.90\n    # p_alarm_given_no_rain = 0.15\n    p_alarm_given_no_rain = 0.35\n    posterior = bayes_rule(prior_rain, p_alarm_given_rain, p_alarm_given_no_rain)\n    print(\"P(Rain) =\", prior_rain)\n    print(\"P(Alarm | Rain) =\", p_alarm_given_rain)\n    print(\"P(Alarm | NotRain) =\", p_alarm_given_no_rain)\n    print(\"P(Rain | Alarm) =\", round(posterior, 3))\n\n\n# A tiny Bayesian network:\n# Rain -> WetRoad -> SlipRisk\n# Rain -> LowVisibility -> Delay\n# SlipRisk and Delay influence SafeRoute\nP_RAIN = {True: 0.55, False: 0.45}\n",
    "note": "Two rain priors live in this file: <code>prior_rain = 0.30</code> on line 24 belongs to the Bayes demo, and <code>P_RAIN</code> on line 40 belongs to the network. Editing one does not edit the other, which is the first thing the sheet's code block runs into."
  },
  "week6.s1": {
    "kind": "professor",
    "file": "ai_week6_decision_mdp_rl_project.py",
    "from": 10,
    "to": 14,
    "src": "def expected_utility(probabilities, utilities):\n    \"\"\"EU(action) = sum_s P(s | action) * U(s).\"\"\"\n    return sum(p * u for p, u in zip(probabilities, utilities))\n\n",
    "note": "Expected utility is a dot product: probabilities times utilities."
  },
  "week6.s2": {
    "kind": "professor",
    "file": "ai_week6_decision_mdp_rl_project.py",
    "from": 15,
    "to": 30,
    "src": "def route_decision_demo():\n    # states: success, delay, failure\n    # U = [10, 3, -20]\n    U = [10, 3, -50]\n    # Raising the failure cost to −50 lowers all three EUs, widens the gap, Safe C is still best\n    routes = {\n        \"Fast A\":     [0.68, 0.20, 0.12],\n        \"Balanced B\": [0.78, 0.15, 0.07],\n        \"Safe C\":     [0.84, 0.12, 0.04],\n    }\n    print(\"Expected utility of route options:\")\n    for name, probs in routes.items():\n        eu = expected_utility(probs, U)\n        print(f\"{name:10s}: EU = {eu:.2f}\")\n\n",
    "note": "The route decision demo: two actions, three outcomes, one comparison."
  },
  "week6.s3": {
    "kind": "illustrative",
    "title": "Decision networks",
    "src": "def best_action(belief, outcome):\n    return max(outcome, key=lambda a: sum(belief[s] * outcome[a][s] for s in belief))\n\nbelief = {\"dry\": 0.35, \"wet\": 0.65}\noutcome = {\"outdoor\": {\"dry\": 10, \"wet\": -6},\n           \"corridor\": {\"dry\": 6, \"wet\": 4}}\nprint(best_action(belief, outcome))     # corridor",
    "note": "The script builds this comparison inline; here the network is split into chance, decision and utility."
  },
  "week6.s4": {
    "kind": "professor",
    "file": "ai_week6_decision_mdp_rl_project.py",
    "from": 31,
    "to": 61,
    "src": "class GridMDP:\n    def __init__(self, rows=5, cols=5, gamma=0.9):\n        self.rows = rows\n        self.cols = cols\n        self.gamma = gamma\n        self.start = (4, 0)\n        self.goal = (0, 4)\n        # self.obstacles = {(2, 1), (2, 2), (3, 1)}\n        self.obstacles = {(1, 2), (2, 2), (3, 2)} #added obstacles\n        self.actions = [(-1,0), (1,0), (0,-1), (0,1)]\n        self.action_names = [\"up\", \"down\", \"left\", \"right\"]\n\n    def states(self):\n        return [(r, c) for r in range(self.rows) for c in range(self.cols)]\n\n    def move(self, s, a):\n        if s == self.goal:\n            return s, 0, True\n        if s in self.obstacles:\n            return s, -5, True\n        dr, dc = self.actions[a]\n        nr = min(max(s[0] + dr, 0), self.rows - 1)\n        nc = min(max(s[1] + dc, 0), self.cols - 1)\n        ns = (nr, nc)\n        if ns == self.goal:\n            return ns, 10, True\n        if ns in self.obstacles:\n            return ns, -5, False\n        return ns, -0.2, False\n\n",
    "note": "The MDP tuple in code: states, actions, transition, reward, gamma."
  },
  "week6.s5": {
    "kind": "professor",
    "file": "ai_week6_decision_mdp_rl_project.py",
    "from": 62,
    "to": 78,
    "src": "def value_iteration(mdp, iterations=30):\n    V = {s: 0.0 for s in mdp.states()}\n    for _ in range(iterations):\n        newV = V.copy()\n        for s in mdp.states():\n            if s == mdp.goal:\n                newV[s] = 10.0\n                continue\n            values = []\n            for a in range(len(mdp.actions)):\n                ns, r, done = mdp.move(s, a)\n                values.append(r + mdp.gamma * V[ns] * (1 - done))\n            newV[s] = max(values)\n        V = newV\n    return V\n\n",
    "note": "Value iteration: sweep every state, keep the best action's value, repeat."
  },
  "week6.s6": {
    "kind": "professor",
    "file": "ai_week6_decision_mdp_rl_project.py",
    "from": 79,
    "to": 91,
    "src": "def extract_policy(mdp, V):\n    policy = {}\n    for s in mdp.states():\n        if s == mdp.goal or s in mdp.obstacles:\n            continue\n        scores = []\n        for a in range(len(mdp.actions)):\n            ns, r, done = mdp.move(s, a)\n            scores.append(r + mdp.gamma * V[ns] * (1 - done))\n        policy[s] = int(np.argmax(scores))\n    return policy\n\n",
    "note": "Reading the policy back out of V: the best action for each state."
  },
  "week6.s7": {
    "kind": "professor",
    "file": "ai_week6_decision_mdp_rl_project.py",
    "from": 107,
    "to": 138,
    "src": "def q_learning_demo(episodes=140, alpha=0.1, gamma=0.5, epsilon=0.4):\n    mdp = GridMDP(gamma=gamma)\n    n_states = mdp.rows * mdp.cols\n    Q = np.zeros((n_states, 4))\n    def idx(s): return s[0] * mdp.cols + s[1]\n    rewards = []\n    for ep in range(episodes):\n        s = mdp.start\n        total = 0\n        for _ in range(60):\n            if np.random.rand() < epsilon:\n                a = np.random.randint(4)\n            else:\n                a = np.argmax(Q[idx(s)])\n            ns, r, done = mdp.move(s, a)\n            Q[idx(s), a] += alpha * (r + gamma * np.max(Q[idx(ns)]) * (1 - done) - Q[idx(s), a])\n            s = ns\n            total += r\n            if done:\n                break\n        epsilon = max(0.05, epsilon * 0.98)\n        rewards.append(total)\n    plt.figure(figsize=(7,4))\n    plt.plot(rewards)\n    plt.title(\"Q-learning reward curve\")\n    plt.xlabel(\"episode\")\n    plt.ylabel(\"total reward\")\n    plt.grid(alpha=0.3)\n    plt.tight_layout()\n    plt.show()\n\n",
    "note": "Q-learning: no model, just samples and a running average."
  },
  "week6.s8": {
    "kind": "illustrative",
    "title": "Exploration vs exploitation",
    "src": "import random\n\ndef epsilon_greedy(Q, state, actions, epsilon=0.1):\n    if random.random() < epsilon:\n        return random.choice(actions)                  # explore\n    return max(actions, key=lambda a: Q.get((state, a), 0.0))   # exploit",
    "note": "The demo uses this rule inside its episode loop; pulled out here so you can see the trade-off."
  },
  "week6.s9": {
    "kind": "professor",
    "file": "ai_week6_decision_mdp_rl_project.py",
    "from": 15,
    "to": 40,
    "src": "def route_decision_demo():\n    # states: success, delay, failure\n    # U = [10, 3, -20]\n    U = [10, 3, -50]\n    # Raising the failure cost to −50 lowers all three EUs, widens the gap, Safe C is still best\n    routes = {\n        \"Fast A\":     [0.68, 0.20, 0.12],\n        \"Balanced B\": [0.78, 0.15, 0.07],\n        \"Safe C\":     [0.84, 0.12, 0.04],\n    }\n    print(\"Expected utility of route options:\")\n    for name, probs in routes.items():\n        eu = expected_utility(probs, U)\n        print(f\"{name:10s}: EU = {eu:.2f}\")\n\n\nclass GridMDP:\n    def __init__(self, rows=5, cols=5, gamma=0.9):\n        self.rows = rows\n        self.cols = cols\n        self.gamma = gamma\n        self.start = (4, 0)\n        self.goal = (0, 4)\n        # self.obstacles = {(2, 1), (2, 2), (3, 1)}\n        self.obstacles = {(1, 2), (2, 2), (3, 2)} #added obstacles\n        self.actions = [(-1,0), (1,0), (0,-1), (0,1)]\n",
    "note": "Both sheet-2 knobs live here: the failure utility on line 18 and the obstacle set on lines 38-39, where the old set is still sitting in a comment. Note that line 18 is already −50 — the file ships with sheet 2's first edit applied, and its comment says so."
  },
  "week7.s1": {
    "kind": "professor",
    "file": "ai_week7_neural_networks.py",
    "from": 114,
    "to": 147,
    "src": "def train_logistic(X, y, lr=0.08, epochs=1500, seed=0):\n    # Slide 15: logistic regression — one linear layer, sigmoid output,\n    # and binary cross-entropy loss (the same ruler the neural network uses).\n    rng = np.random.default_rng(seed)\n    n, d = X.shape\n    w = rng.normal(0, 0.5, size=(d, 1))\n    b = np.zeros((1, 1))\n    losses = []\n\n    for epoch in range(epochs):\n        # forward propagation\n        z = X @ w + b\n        p = sigmoid(z)\n        loss = binary_cross_entropy(y, p)\n        losses.append(loss)\n\n        # backward propagation\n        dz = (p - y) / n\n        dw = X.T @ dz\n        db = np.sum(dz)\n\n        # gradient descent update\n        w -= lr * dw\n        b -= lr * db\n\n        if epoch % 300 == 0:\n            pred = (p >= 0.5).astype(float)\n            acc = np.mean(pred == y)\n            print(f\"epoch={epoch:4d}, loss={loss:.4f}, acc={acc:.3f}\")\n\n    params = dict(w=w, b=b, kind=\"logistic\")\n    return params, np.array(losses)\n\n",
    "note": "The learning loop for logistic regression: forward, loss, gradient, step."
  },
  "week7.s2": {
    "kind": "professor",
    "file": "ai_week7_neural_networks.py",
    "from": 81,
    "to": 113,
    "src": "def train_linear(X, y, lr=0.08, epochs=1500, seed=0):\n    # Slide 10: train_mlp simplified to a single layer — no hidden layer,\n    # no ReLU, no sigmoid, and MSE loss instead of binary cross-entropy.\n    rng = np.random.default_rng(seed)\n    n, d = X.shape\n    w = rng.normal(0, 0.5, size=(d, 1))\n    b = np.zeros((1, 1))\n    losses = []\n\n    for epoch in range(epochs):\n        # forward propagation\n        y_hat = X @ w + b\n        error = y_hat - y\n        loss = np.mean(error ** 2)\n        losses.append(loss)\n\n        # backward propagation\n        dw = (2 / n) * X.T @ error\n        db = (2 / n) * np.sum(error)\n\n        # gradient descent update\n        w -= lr * dw\n        b -= lr * db\n\n        if epoch % 300 == 0:\n            pred = (y_hat >= 0.5).astype(float)\n            acc = np.mean(pred == y)\n            print(f\"epoch={epoch:4d}, loss={loss:.4f}, acc={acc:.3f}\")\n\n    params = dict(w=w, b=b, kind=\"linear\")\n    return params, np.array(losses)\n\n",
    "note": "The same loop for regression, where the loss is mean squared error."
  },
  "week7.s3": {
    "kind": "professor",
    "file": "ai_week7_neural_networks.py",
    "from": 90,
    "to": 113,
    "src": "    for epoch in range(epochs):\n        # forward propagation\n        y_hat = X @ w + b\n        error = y_hat - y\n        loss = np.mean(error ** 2)\n        losses.append(loss)\n\n        # backward propagation\n        dw = (2 / n) * X.T @ error\n        db = (2 / n) * np.sum(error)\n\n        # gradient descent update\n        w -= lr * dw\n        b -= lr * db\n\n        if epoch % 300 == 0:\n            pred = (y_hat >= 0.5).astype(float)\n            acc = np.mean(pred == y)\n            print(f\"epoch={epoch:4d}, loss={loss:.4f}, acc={acc:.3f}\")\n\n    params = dict(w=w, b=b, kind=\"linear\")\n    return params, np.array(losses)\n\n",
    "note": "Gradient descent in three lines: compute the slope, subtract it, scale by the rate."
  },
  "week7.s4": {
    "kind": "professor",
    "file": "ai_week7_neural_networks.py",
    "from": 123,
    "to": 147,
    "src": "    for epoch in range(epochs):\n        # forward propagation\n        z = X @ w + b\n        p = sigmoid(z)\n        loss = binary_cross_entropy(y, p)\n        losses.append(loss)\n\n        # backward propagation\n        dz = (p - y) / n\n        dw = X.T @ dz\n        db = np.sum(dz)\n\n        # gradient descent update\n        w -= lr * dw\n        b -= lr * db\n\n        if epoch % 300 == 0:\n            pred = (p >= 0.5).astype(float)\n            acc = np.mean(pred == y)\n            print(f\"epoch={epoch:4d}, loss={loss:.4f}, acc={acc:.3f}\")\n\n    params = dict(w=w, b=b, kind=\"logistic\")\n    return params, np.array(losses)\n\n",
    "note": "The logistic update: dz, dw, db, then w and b move together."
  },
  "week7.s5": {
    "kind": "professor",
    "file": "ai_week7_neural_networks.py",
    "from": 39,
    "to": 80,
    "src": "def train_mlp(X, y, hidden=8, lr=0.08, epochs=1500, seed=0):\n    rng = np.random.default_rng(seed)\n    n, d = X.shape\n    W1 = rng.normal(0, 0.5, size=(d, hidden))\n    b1 = np.zeros((1, hidden))\n    W2 = rng.normal(0, 0.5, size=(hidden, 1))\n    b2 = np.zeros((1, 1))\n    losses = []\n\n    for epoch in range(epochs):\n        # forward propagation\n        z1 = X @ W1 + b1\n        a1 = relu(z1)\n        z2 = a1 @ W2 + b2\n        y_hat = sigmoid(z2)\n        loss = binary_cross_entropy(y, y_hat)\n        losses.append(loss)\n\n        # backward propagation\n        dz2 = (y_hat - y) / n\n        dW2 = a1.T @ dz2\n        db2 = np.sum(dz2, axis=0, keepdims=True)\n        da1 = dz2 @ W2.T\n        dz1 = da1 * relu_grad(z1)\n        dW1 = X.T @ dz1\n        db1 = np.sum(dz1, axis=0, keepdims=True)\n\n        # gradient descent update\n        W1 -= lr * dW1\n        b1 -= lr * db1\n        W2 -= lr * dW2\n        b2 -= lr * db2\n\n        if epoch % 300 == 0:\n            pred = (y_hat >= 0.5).astype(float)\n            acc = np.mean(pred == y)\n            print(f\"epoch={epoch:4d}, loss={loss:.4f}, acc={acc:.3f}\")\n\n    params = dict(W1=W1, b1=b1, W2=W2, b2=b2, kind=\"mlp\")\n    return params, np.array(losses)\n\n",
    "note": "The multilayer network: two weight matrices, a hidden layer and a ReLU."
  },
  "week7.s6": {
    "kind": "professor",
    "file": "ai_week7_neural_networks.py",
    "from": 48,
    "to": 80,
    "src": "    for epoch in range(epochs):\n        # forward propagation\n        z1 = X @ W1 + b1\n        a1 = relu(z1)\n        z2 = a1 @ W2 + b2\n        y_hat = sigmoid(z2)\n        loss = binary_cross_entropy(y, y_hat)\n        losses.append(loss)\n\n        # backward propagation\n        dz2 = (y_hat - y) / n\n        dW2 = a1.T @ dz2\n        db2 = np.sum(dz2, axis=0, keepdims=True)\n        da1 = dz2 @ W2.T\n        dz1 = da1 * relu_grad(z1)\n        dW1 = X.T @ dz1\n        db1 = np.sum(dz1, axis=0, keepdims=True)\n\n        # gradient descent update\n        W1 -= lr * dW1\n        b1 -= lr * db1\n        W2 -= lr * dW2\n        b2 -= lr * db2\n\n        if epoch % 300 == 0:\n            pred = (y_hat >= 0.5).astype(float)\n            acc = np.mean(pred == y)\n            print(f\"epoch={epoch:4d}, loss={loss:.4f}, acc={acc:.3f}\")\n\n    params = dict(W1=W1, b1=b1, W2=W2, b2=b2, kind=\"mlp\")\n    return params, np.array(losses)\n\n",
    "note": "Backpropagation written out: dW2, dW1, db2, db1."
  },
  "week7.s7": {
    "kind": "professor",
    "file": "ai_week7_neural_networks.py",
    "from": 178,
    "to": 200,
    "src": "def main():\n    X, y = make_route_data()\n    X = (X - X.mean(axis=0)) / X.std(axis=0)\n\n    model = \"linear\"  # \"linear\" (slide 10) | \"logistic\" (slide 14) | \"mlp\"\n    if model == \"linear\":\n        params, losses = train_linear(X, y)\n    elif model == \"logistic\":\n        params, losses = train_logistic(X, y)\n    else:\n        params, losses = train_mlp(X, y)\n\n    plt.figure(figsize=(7, 4))\n    plt.plot(losses)\n    plt.xlabel(\"epoch\")\n    plt.ylabel(\"mean squared error\" if model == \"linear\" else \"binary cross-entropy\")\n    plt.title(\"Training loss\")\n    plt.tight_layout()\n    plt.show()\n\n    plot_decision_boundary(X, y, params)\n\n",
    "note": "The demo that prints both models' accuracy, which is where overfitting shows up."
  },
  "week7.s8": {
    "kind": "professor",
    "file": "ai_week7_neural_networks.py",
    "from": 178,
    "to": 198,
    "src": "def main():\n    X, y = make_route_data()\n    X = (X - X.mean(axis=0)) / X.std(axis=0)\n\n    model = \"linear\"  # \"linear\" (slide 10) | \"logistic\" (slide 14) | \"mlp\"\n    if model == \"linear\":\n        params, losses = train_linear(X, y)\n    elif model == \"logistic\":\n        params, losses = train_logistic(X, y)\n    else:\n        params, losses = train_mlp(X, y)\n\n    plt.figure(figsize=(7, 4))\n    plt.plot(losses)\n    plt.xlabel(\"epoch\")\n    plt.ylabel(\"mean squared error\" if model == \"linear\" else \"binary cross-entropy\")\n    plt.title(\"Training loss\")\n    plt.tight_layout()\n    plt.show()\n\n    plot_decision_boundary(X, y, params)\n",
    "note": "One string on line 182 decides which of the three models runs, and line 193 decides whether the loss is labelled mean squared error or cross-entropy. The file ships with \"linear\", so a plain run never touches the network at all."
  },
  "week8.s1": {
    "kind": "illustrative",
    "title": "NLP pipeline",
    "src": "def pipeline(sentence):\n    tokens = sentence.lower().replace(\",\", \"\").split()\n    intent = \"deliver\" if \"deliver\" in tokens else \"unknown\"\n    slots = {\"item\": None, \"from\": None, \"to\": None}\n    return {\"tokens\": tokens, \"intent\": intent, \"slots\": slots}",
    "note": "The script's parser does this in one function; split out here so each stage is visible."
  },
  "week8.s2": {
    "kind": "professor",
    "file": "ai_week8_integrated_ai_project.py",
    "from": 24,
    "to": 44,
    "src": "def parse_delivery_command(text: str) -> Task:\n    \"\"\"A small rule-based NLP parser for classroom demonstration.\"\"\"\n    text_lower = text.lower()\n\n    intent = \"deliver\" if \"deliver\" in text_lower else \"unknown\"\n\n    item_match = re.search(r\"deliver (?:a |an |the )?(.+?) from \", text_lower)\n    item = item_match.group(1).strip() if item_match else \"unknown item\"\n\n    pickup_match = re.search(r\"from (.+?) to \", text_lower)\n    pickup = pickup_match.group(1).strip().title() if pickup_match else \"unknown pickup\"\n\n    dropoff_match = re.search(r\" to (.+?)(?: room |$)\", text_lower)\n    dropoff = dropoff_match.group(1).strip().title() if dropoff_match else \"unknown dropoff\"\n\n    room_match = re.search(r\"room (\\w+)\", text_lower)\n    room = room_match.group(1).upper() if room_match else None\n\n    return Task(intent=intent, item=item, pickup=pickup, dropoff=dropoff, room=room)\n\n",
    "note": "Intent and slots as the project extracts them from a real sentence."
  },
  "week8.s3": {
    "kind": "illustrative",
    "title": "Robotics",
    "src": "def robot_step(pose, goal, readings):\n    pose = update_pose(pose, readings)    # perceive, then estimate\n    path = astar(pose.cell, goal)         # decide\n    return move_along(path)               # act",
    "note": "The project simulates this loop in mission_v6; it is not a separate robotics module."
  },
  "week8.s4": {
    "kind": "professor",
    "file": "ai_week8_integrated_ai_project.py",
    "from": 74,
    "to": 88,
    "src": "def allocate_multi_robot_tasks(cost_matrix):\n    \"\"\"Brute-force assignment for a small classroom example.\"\"\"\n    n = len(cost_matrix)\n    best_perm = None\n    best_cost = float(\"inf\")\n\n    for perm in itertools.permutations(range(n)):\n        total = sum(cost_matrix[i][perm[i]] for i in range(n))\n        if total < best_cost:\n            best_perm = perm\n            best_cost = total\n\n    return best_perm, best_cost\n\n",
    "note": "Multi-agent assignment: cost matrix in, one task per robot out."
  },
  "week8.s5": {
    "kind": "professor",
    "file": "ai_week8_integrated_ai_project.py",
    "from": 62,
    "to": 73,
    "src": "def audit_decision(decision):\n    \"\"\"A tiny safety/ethics checklist.\"\"\"\n    checks = {\n        \"pedestrian_safety\": decision[\"speed\"] <= 1.5,\n        \"privacy\": not decision[\"stores_face_images\"],\n        \"fairness\": decision[\"served_area_wait_gap\"] <= 5,\n        \"human_oversight\": decision[\"can_stop_by_operator\"],\n    }\n    checks[\"approved\"] = all(checks.values())\n    return checks\n\n",
    "note": "The ethics audit: every check must pass, which is why the demo prints all(checks)."
  },
  "week8.s6": {
    "kind": "professor",
    "file": "ai_week8_integrated_ai_project.py",
    "from": 45,
    "to": 61,
    "src": "def choose_robot(robots, task_location):\n    \"\"\"Assign a robot by simple total cost: distance + risk + battery penalty.\"\"\"\n    best = None\n    best_cost = float(\"inf\")\n\n    for robot in robots:\n        distance = robot[\"distance_to_\" + task_location]\n        risk = robot[\"risk\"]\n        battery_penalty = max(0, 30 - robot[\"battery\"]) / 10\n        cost = distance + 5 * risk + battery_penalty\n        if cost < best_cost:\n            best = robot[\"name\"]\n            best_cost = cost\n\n    return best, round(best_cost, 2)\n\n",
    "note": "Choosing a robot: the same expected-utility idea applied to hardware."
  },
  "week8.s7": {
    "kind": "output",
    "file": "expected output, ai_week8_integrated_ai_project.py",
    "src": "1. Natural language command\nTask(intent='deliver', item='textbook', pickup='Library', dropoff='Engineering Building', room='202')\n\n2. Robot selection\nchosen robot: R1 cost: 2.6\n\n3. Multi-robot assignment\nassignment: (1, 0, 2) total cost: 13\n\n4. Safety and ethics audit\n{'pedestrian_safety': True, 'privacy': True, 'fairness': True, 'human_oversight': True, 'approved': True}\n\n5. Final action\nR1 starts delivery: textbook -> Engineering Building, room=202",
    "note": "The integrated run: parse, plan, allocate, audit, all in one output."
  },
  "week9.s1": {
    "kind": "professor",
    "file": "mission_v6.py",
    "from": 15,
    "to": 112,
    "src": "def run(seed=5,prior=.2,sensitivity=.85,false_alarm=.15,threshold=.70,\n        hazard=True,pedestrian_tick=4,added_walls=(),max_time=95):\n    rng=random.Random(seed);walls=set(map(tuple,added_walls))\n    if any(not legal(p) or p in list(STARTS.values())+list(GOALS.values()) for p in walls):\n        raise ValueError('extra walls must be ordinary traversable grid cells')\n    open_cell=lambda p:legal(p,walls)\n    task=nlp('请把教材从图书馆送到工程楼202教室')\n    agenda,csp_stats=allocate_slots(['D','S'],['pickup','dropoff','escort'],range(5))\n    if agenda is None:raise RuntimeError('no feasible CSP schedule')\n    # A finite adversarial zero-sum decision about who gets right of way first.\n    priority,game=minimax_priority({'mild':11,'severe':21},{'mild':14,'severe':23})\n    model,net,errors=learning_demo()\n    feature=np.array([[min(h(LIB,ENG)/25,1),.4,0.]])\n    estimated_eta=float(predict_neural(net,feature)[0])*40\n    V,mdp=value_iteration(ENG,walls)\n    Q,qpolicy=q_learning(LIB,ENG,walls,episodes=450,seed=seed)\n    routes,metrics=plan_two_robots(STARTS,GOALS,open_cell,priority)\n    if routes is None:raise RuntimeError('initial time-space path infeasible '+str(metrics))\n    # Real continuous (simulated) position, and noisy position sensors. Discrete MAPF\n    # grid reservations are obeyed at each tick; continuous controller is instructional.\n    position={r:tuple(map(float,STARTS[r])) for r in STARTS}\n    localizers={r:Localization2D(STARTS[r]) for r in STARTS}\n    events=[];observed=False;posterior=prior;replans=0;operator=False\n    for t in range(max_time):\n        if all(position[r]==tuple(map(float,GOALS[r])) for r in STARTS):break\n        # Each time step t reads the next waypoint from a time-indexed reservation.\n        desired={r:routes[r][min(t+1,len(routes[r])-1)] for r in routes}\n        observation=None\n        if t==pedestrian_tick and not observed:\n            observed=True\n            cell=desired['D']\n            readings=[rng.random()<(sensitivity if hazard else false_alarm) for _ in range(2)]\n            posterior=prior\n            for sample in readings:posterior=bayes(posterior,sample,sensitivity,false_alarm)\n            observation={'cell':cell,'measurements':readings,'posterior':round(posterior,5),'actual':hazard}\n            if posterior>=threshold:\n                walls.add(cell)\n                if not open_cell(STARTS['D']) or any(tuple(round(v) for v in position[r]) in walls for r in STARTS):\n                    raise RuntimeError('obstacle covers robot position')\n                # Recompute actual MDP and RL policies using the observed hazard map.\n                V,mdp=value_iteration(ENG,walls)\n                Q,qpolicy=q_learning(tuple(map(round,position['D'])),ENG,walls,episodes=450,seed=seed)\n                current={r:tuple(map(round,position[r])) for r in STARTS}\n                routes,metrics=plan_two_robots(current,GOALS,open_cell,priority)\n                replans+=1\n                if routes is None:\n                    operator=True\n                    events.append({'tick':t,'type':'operator','reason':'dynamic MAPF infeasible','observation':observation})\n                    break\n                # Reset local reservation time to 0 at replan, and use updated step target.\n                desired={r:routes[r][min(1,len(routes[r])-1)] for r in routes}\n                route_start=t\n            else:\n                route_start=0\n        if not observed:route_start=0\n        if observed and posterior>=threshold:\n            idx=t-route_start+1\n            desired={r:routes[r][min(idx,len(routes[r])-1)] for r in routes}\n        # Rule engine hard-gates desired moves; conservative independent true hazard\n        # proximity safeguard stops after a false-negative observation.\n        allowed,reason=rule_engine(desired['D'],pedestrian=bool(observed and hazard and desired['D'] in walls))\n        audit_ok,audit_checks=safety_audit(1.,False,True,2)\n        if not allowed or not audit_ok:\n            operator=True;events.append({'tick':t,'type':'operator','reason':reason});break\n        if observed and hazard and desired['D']==observation_cell(observation,events):\n            operator=True;events.append({'tick':t,'type':'operator','reason':'unrecognized pedestrian / fail-safe stop'});break\n        old={r:tuple(map(round,position[r])) for r in STARTS}\n        if desired['D']==desired['S'] or (desired['D']==old['S'] and desired['S']==old['D']):\n            raise AssertionError('joint collision in planner')\n        row={'tick':t,'type':'move','waypoints':desired,'observed':observation,'belief':round(posterior,5),\n             'mdp_action':mdp.get(old['D']),'q_action':qpolicy.get(old['D']), 'neural_eta':round(estimated_eta,3),\n             'safety':audit_checks,'robots':{}}\n        for r in STARTS:\n            target=desired[r]\n            velocity=proportional_control(position[r],target,kp=1,max_speed=1)\n            # Grid action executes the reference move exactly in this discrete simulator;\n            # separate noisy encoder/GPS observation is used for state estimation.\n            position[r]=tuple(position[r][k]+velocity[k] for k in range(2))\n            z=tuple(position[r][k]+rng.gauss(0,.17) for k in range(2))\n            estimate,detail=localizers[r].step(velocity,z)\n            row['robots'][r]={'true_pos':position[r],'sensor':z,'estimate':estimate,\n                               'control':velocity,'kalman_gain':[d['gain'] for d in detail]}\n        events.append(row)\n    success=all(tuple(map(round,position[r]))==GOALS[r] for r in GOALS) and not operator\n    result={'success':success,'seed':seed,'task':vars(task),'csp_agenda':agenda,'csp_statistics':csp_stats,\n            'game_priority':priority,'minimax':game,'learning_test_errors':errors,\n            'initial_neural_eta':round(estimated_eta,3),'initial_mdp_value':round(float(V[LIB]),3),\n            'initial_q_action':qpolicy.get(LIB), 'replans':replans,'posterior':round(posterior,5),\n            'final_position':position,'number_of_steps':len([e for e in events if e['type']=='move']),\n            'mapf_statistics':metrics,'events':events,'educational_limitations':\n            ['CSP full generic solver, tiny teaching instance',\n             'Minimax zero-sum 2x2 adversarial traffic game, simplified payoff table',\n             'Prioritized time-expanded MAPF, not globally optimal or complete CBS',\n             'Kalman assumes linear Gaussian measurement noise',\n             'Controller uses simulated ideal grid motion, not a physical robot',\n             'Neural/MDP/Q outputs computed and logged; time-space path remains safety authority']}\n    return result\n",
    "note": "The V6 mission: every week's algorithm called from one function."
  },
  "week9.s2": {
    "kind": "professor",
    "file": "ai_algorithms.py",
    "from": 25,
    "to": 30,
    "src": "class Task:\n    item:str\n    pickup:str\n    dropoff:str\n    deadline:int=30\n",
    "note": "NLP first: turn the sentence into a Task before any search runs."
  },
  "week9.s3": {
    "kind": "professor",
    "file": "ai_algorithms.py",
    "from": 55,
    "to": 70,
    "src": "def search(start,goal,blocked=(),mode='astar',extra=None):\n    \"\"\"BFS求最少格数；A*可加入非负进入代价。\"\"\"\n    extra=extra or {};seq=itertools.count();heap=[(h(start,goal) if mode=='astar' else 0,next(seq),start)]\n    dist={start:0.};parent={start:None};expansions=0\n    while heap:\n        f,_,cur=heapq.heappop(heap)\n        if f>dist[cur]+(h(cur,goal) if mode=='astar' else 0)+1e-9:continue\n        expansions+=1\n        if cur==goal:break\n        for _,nxt in neighbors(cur,blocked):\n            nd=dist[cur]+1+(extra.get(nxt,0) if mode=='astar' else 0)\n            if nd<dist.get(nxt,float('inf')):\n                parent[nxt]=cur;dist[nxt]=nd\n                heapq.heappush(heap,(nd+(h(nxt,goal) if mode=='astar' else 0),next(seq),nxt))\n    return restore(parent,goal),expansions\n",
    "note": "Planning on the live grid, with blocked cells and A* or UCS depending on the mode."
  },
  "week9.s4": {
    "kind": "professor",
    "file": "ai_algorithms.py",
    "from": 80,
    "to": 85,
    "src": "def bayes(prior,positive,sensitivity=.85,false_alarm=.15):\n    \"\"\"P(有障碍|读数)，假定给定真实障碍时读数条件独立。\"\"\"\n    lik1=sensitivity if positive else 1-sensitivity\n    lik0=false_alarm if positive else 1-false_alarm\n    return prior*lik1/(prior*lik1+(1-prior)*lik0)\n",
    "note": "The Bayes detour: update on pedestrian readings, then reroute."
  },
  "week9.s5": {
    "kind": "professor",
    "file": "ai_algorithms.py",
    "from": 90,
    "to": 106,
    "src": "def value_iteration(goal,blocked=(),risk=None,gamma=.9):\n    \"\"\"已知确定性转移模型的MDP，价值迭代。\"\"\"\n    risk=risk or {};states=[(r,c) for r in range(H) for c in range(W) if legal((r,c),blocked)]\n    V={s:0. for s in states};policy={}\n    for _ in range(250):\n        old=V.copy();delta=0\n        for s in states:\n            if s==goal:continue\n            options=[]\n            for a,nxt in neighbors(s,blocked):\n                val=-1-3*risk.get(nxt,0)+(20 if nxt==goal else gamma*old[nxt])\n                options.append((val,a))\n            if options:\n                V[s],policy[s]=max(options);delta=max(delta,abs(V[s]-old[s]))\n        if delta<1e-8:break\n    return V,policy\n",
    "note": "The advisory layer: MDP value, learned Q and predicted time, all reported."
  },
  "week9.s6": {
    "kind": "professor",
    "file": "advanced_algorithms.py",
    "from": 112,
    "to": 124,
    "src": "class Kalman1D:\n    \"\"\"Scalar linear Gaussian filter for x_{k+1}=x_k+u+w, z=x+v.\"\"\"\n    def __init__(self,estimate,variance=0.25,process_variance=0.02,measurement_variance=0.09):\n        self.x=float(estimate);self.P=float(variance)\n        self.Q=process_variance;self.R=measurement_variance\n    def step(self,command,measurement):\n        predicted=self.x+command;prior_var=self.P+self.Q\n        gain=prior_var/(prior_var+self.R)\n        self.x=predicted+gain*(measurement-predicted)\n        self.P=(1-gain)*prior_var\n        return {'prediction':predicted,'measurement':measurement,'gain':gain,'estimate':self.x,'variance':self.P}\n\n",
    "note": "The Kalman filter that smooths the robot's position estimate."
  },
  "week9.s7": {
    "kind": "output",
    "file": "test_v6.py",
    "src": "    def test_mission(self):\n        result=run(seed=5)\n        self.assertTrue(result['success'])\n        self.assertGreaterEqual(result['replans'],1)\n        self.assertTrue(any('estimate' in e['robots']['D'] for e in result['events'] if e['type']=='move'))\n        self.assertIn('pickup',result['csp_agenda'])\n    def test_determinism(self):\n        a,b=run(seed=5),run(seed=5)\n        self.assertEqual(a['number_of_steps'],b['number_of_steps'])\n        self.assertEqual(a['posterior'],b['posterior'])\nif __name__=='__main__':unittest.main()",
    "note": "What the V6 prototype prints when it runs end to end."
  },
  "week9.s8": {
    "kind": "professor",
    "file": "experiments.py",
    "from": 11,
    "to": 35,
    "src": "def main(seeds):\n    results=[run(mode,seed) for seed in seeds for mode in MODES]\n    with (OUT/'ablation_runs.csv').open('w',newline='',encoding='utf-8-sig') as f:\n        writer=csv.DictWriter(f,fieldnames=FIELDS);writer.writeheader();writer.writerows({k:r[k] for k in FIELDS} for r in results)\n    rows=[]\n    for mode in MODES:\n        data=[r for r in results if r['mode']==mode]\n        rows.append({'mode':mode,'success_rate':round(mean(r['success'] for r in data),3),\n                     'mean_ticks_all':round(mean(r['ticks'] for r in data),2),\n                     'mean_collisions':round(mean(r['collisions'] for r in data),2),\n                     'mean_manual_takeovers':round(mean(r['manual_takeovers'] for r in data),2)})\n    (OUT/'ablation_summary.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False),encoding='utf-8')\n    print('环境种子:',seeds,'\\n注意: 各组使用相同种子，失败任务的步数不能直接用于效率比较。')\n    for row in rows:print(row)\n    try:\n        import matplotlib.pyplot as plt\n        fig,ax=plt.subplots(figsize=(10,4.2))\n        ax.bar([r['mode'] for r in rows],[r['success_rate'] for r in rows]);ax.set_ylim(0,1.05)\n        ax.set_title('Paired ablation: mission success rate');ax.set_ylabel('Success rate')\n        fig.tight_layout();fig.savefig(OUT/'ablation_chart.png',dpi=160);plt.close(fig)\n        print('图表:',OUT/'ablation_chart.png')\n    except ImportError: print('Matplotlib not installed: CSV and JSON generated, optional chart skipped.')\n    print('结果文件:',OUT/'ablation_runs.csv',OUT/'ablation_summary.json')\n    return rows\n",
    "note": "The parameter lab: run the mission across seeds and compare."
  }
};
