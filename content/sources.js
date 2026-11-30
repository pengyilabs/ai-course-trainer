/* Where each paper answer comes from.

   CODEREF holds excerpts of the week projects and the CampusAI V6 prototype,
   copied verbatim from the files in the course folder (ai_weekN_*.py and
   Chapter 9/CampusAI_V6/*.py). Line numbers match those files.
   SOURCES maps a paper question to the module and step that teach it, plus
   the excerpt that implements it. */

window.CODEREF = {
  "greedy": {
    "file": "ai_week1_agent_project.py",
    "lines": "lines 57–74",
    "lang": "python",
    "src": "def simple_goal_agent(percept, env):\n    \"\"\"Choose the action that seems to get closer to the goal.\"\"\"\n    state = percept[\"position\"]\n    goal = percept[\"goal\"]\n    # best_action = None\n    best_action = \"Wait\"\n    # best_score = 10**9\n    best_score = manhattan(state, goal)\n\n    for action in ACTIONS:\n        if action == \"wait\":\n            continue\n        next_state = env.transition(state, action)\n        score = manhattan(next_state, goal)\n        if score < best_score:\n            best_score = score\n            best_action = action\n    return best_action",
    "note": "Two lines to read twice: <code>best_score = manhattan(state, goal)</code> (64) turns the search into a strict descent, and <code>best_action = \"Wait\"</code> (62) makes the \"no improvement\" case return a string that <code>ACTIONS</code> does not contain. <code>manhattan</code> itself is lines 53–54."
  },
  "bfs": {
    "file": "ai_week2_search_csp_project.py",
    "lines": "lines 63–92",
    "lang": "python",
    "src": "def bfs(start, goal):\n    frontier = deque([start])\n    parent = {start: None}\n    expanded = 0\n    while frontier:\n        s = frontier.popleft()\n        expanded += 1\n        if s == goal:\n            return reconstruct(parent, goal), expanded\n        for _, ns, _ in neighbors(s):\n            if ns not in parent:\n                parent[ns] = s\n                frontier.append(ns)\n    return None, expanded\n\n\ndef dfs(start, goal):\n    frontier = [start]\n    parent = {start: None}\n    expanded = 0\n    while frontier:\n        s = frontier.pop()\n        expanded += 1\n        if s == goal:\n            return reconstruct(parent, goal), expanded\n        for _, ns, _ in neighbors(s):\n            if ns not in parent:\n                parent[ns] = s\n                frontier.append(ns)\n    return None, expanded",
    "note": "Line 68 and line 84 are the whole difference. The third tuple element from <code>neighbors()</code> (the step cost) is thrown away on line 73 — BFS and DFS ignore costs entirely."
  },
  "ucs": {
    "file": "ai_week2_search_csp_project.py",
    "lines": "lines 95–113",
    "lang": "python",
    "src": "def ucs(start, goal):\n    pq = [(0, start)]\n    parent = {start: None}\n    cost = {start: 0}\n    expanded = 0\n    while pq:\n        g, s = heapq.heappop(pq)\n        if g != cost[s]:\n            continue\n        expanded += 1\n        if s == goal:\n            return reconstruct(parent, goal), cost[goal], expanded\n        for _, ns, step_cost in neighbors(s):\n            ng = g + step_cost\n            if ns not in cost or ng < cost[ns]:\n                cost[ns] = ng\n                parent[ns] = s\n                heapq.heappush(pq, (ng, ns))\n    return None, float(\"inf\"), expanded",
    "note": "Line 102 discards stale heap entries and line 109 accepts a cheaper route to a cell already seen. Because of that a cell can sit in the heap more than once, and <code>cost</code> — not the heap size — is the source of truth."
  },
  "astar": {
    "file": "ai_week2_search_csp_project.py",
    "lines": "lines 140–159",
    "lang": "python",
    "src": "def astar(start, goal):\n    pq = [(manhattan(start, goal), 0, start)]\n    parent = {start: None}\n    cost = {start: 0}\n    expanded = 0\n    while pq:\n        _, g, s = heapq.heappop(pq)\n        if g != cost[s]:\n            continue\n        expanded += 1\n        if s == goal:\n            return reconstruct(parent, goal), cost[goal], expanded\n        for _, ns, step_cost in neighbors(s):\n            ng = g + step_cost\n            if ns not in cost or ng < cost[ns]:\n                cost[ns] = ng\n                parent[ns] = s\n                f = ng + manhattan(ns, goal)\n                heapq.heappush(pq, (f, ng, ns))\n    return None, float(\"inf\"), expanded",
    "note": "Compare with UCS on the previous section: the only additions are the heuristic in the first pushed tuple (line 141), the <code>f</code> on line 157, and pushing <code>f</code> first on line 158. <code>manhattan()</code> itself is lines 116-117."
  },
  "minimax": {
    "file": "ai_week3_game_planning_project.py",
    "lines": "lines 68–84",
    "lang": "python",
    "src": "def minimax(state: GameState, depth: int):\n    if depth == 0 or terminal(state):\n        return utility(state), None\n    if state.turn == \"ROBOT\":\n        best_value, best_action = float(\"-inf\"), None\n        for action, child in successors(state):\n            value, _ = minimax(child, depth - 1)\n            if value > best_value:\n                best_value, best_action = value, action\n        return best_value, best_action\n    else:\n        best_value, best_action = float(\"inf\"), None\n        for action, child in successors(state):\n            value, _ = minimax(child, depth - 1)\n            if value < best_value:\n                best_value, best_action = value, action\n        return best_value, best_action",
    "note": "The same function appears with one spelling difference: the worked version writes <code>best_value, best_action = -float(\"inf\"), None</code> where the project writes <code>float(\"-inf\")</code>; both are the same sentinel, and the recursion is identical line for line."
  },
  "alphabeta": {
    "file": "ai_week3_game_planning_project.py",
    "lines": "lines 87–107",
    "lang": "python",
    "src": "def alphabeta(state: GameState, depth: int, alpha=float(\"-inf\"), beta=float(\"inf\")):\n    if depth == 0 or terminal(state):\n        return utility(state), None\n    if state.turn == \"ROBOT\":\n        best_action = None\n        for action, child in successors(state):\n            value, _ = alphabeta(child, depth - 1, alpha, beta)\n            if value > alpha:\n                alpha, best_action = value, action\n            if alpha >= beta:\n                break\n        return alpha, best_action\n    else:\n        best_action = None\n        for action, child in successors(state):\n            value, _ = alphabeta(child, depth - 1, alpha, beta)\n            if value < beta:\n                beta, best_action = value, action\n            if beta <= alpha:\n                break\n        return beta, best_action",
    "note": "The same function appears with two cosmetic differences: the worked version writes <code>depth-1</code> without spaces and omits the space in <code>alpha=-float(\"inf\")</code>; the logic is identical. The project's version keeps the guard branch's cut as <code>beta &lt;= alpha</code>, the mirror image of the robot's <code>alpha &gt;= beta</code>."
  },
  "planning": {
    "file": "ai_week3_game_planning_project.py",
    "lines": "lines 113–126",
    "lang": "python",
    "src": "@dataclass(frozen=True)\nclass Action:\n    name: str\n    pre: frozenset\n    add: frozenset\n    delete: frozenset\n\n\ndef applicable(action: Action, state: Set[str]):\n    return action.pre.issubset(state)\n\n\ndef apply(action: Action, state: Set[str]):\n    return (state - set(action.delete)) | set(action.add)",
    "note": "The same two functions appear. The <code>Action</code> block is identical; the project's version just sits under a <code>@dataclass(frozen=True)</code> so an action definition cannot be mutated while planning."
  },
  "forward": {
    "file": "ai_week4_logic_reasoning_project.py",
    "lines": "lines 24–38",
    "lang": "python",
    "src": "def forward_chain(facts, rules, goal=None, verbose=True):\n    \"\"\"Rules are pairs: (premises_set, conclusion).\"\"\"\n    facts = set(facts)\n    changed = True\n    while changed:\n        changed = False\n        for premises, conclusion in rules:\n            if premises.issubset(facts) and conclusion not in facts:\n                facts.add(conclusion)\n                changed = True\n                if verbose:\n                    print(f\"derived: {conclusion}   because {sorted(premises)}\")\n                if goal is not None and conclusion == goal:\n                    return True, facts\n    return (goal in facts if goal is not None else False), facts",
    "note": "A shorter version of the same loop exists; this one adds three things: the <code>verbose</code> flag that prints the justification line, the early <code>return True</code> when the goal appears, and the fact that <code>goal=None</code> still runs to full closure but returns <code>False</code> as its flag."
  },
  "bayes": {
    "file": "ai_week5_probability_bayes_project.py",
    "lines": "lines 16–33",
    "lang": "python",
    "src": "def bayes_rule(prior_rain, p_alarm_given_rain, p_alarm_given_no_rain):\n    \"\"\"Compute P(Rain | Alarm) from Bayes rule.\"\"\"\n    numerator = p_alarm_given_rain * prior_rain\n    denominator = numerator + p_alarm_given_no_rain * (1 - prior_rain)\n    return numerator / denominator\n\n\ndef simple_bayes_demo():\n    prior_rain = 0.30\n    # p_alarm_given_rain = 0.80\n    p_alarm_given_rain = 0.90\n    # p_alarm_given_no_rain = 0.15\n    p_alarm_given_no_rain = 0.35\n    posterior = bayes_rule(prior_rain, p_alarm_given_rain, p_alarm_given_no_rain)\n    print(\"P(Rain) =\", prior_rain)\n    print(\"P(Alarm | Rain) =\", p_alarm_given_rain)\n    print(\"P(Alarm | NotRain) =\", p_alarm_given_no_rain)\n    print(\"P(Rain | Alarm) =\", round(posterior, 3))",
    "note": "The lecture version passes 0.80 and 0.15 and gives 0.696; the file's demo passes 0.90 and 0.35 and prints 0.524. The prior is 0.30 in both, so the difference comes only from the two alarm rates. Note also that the code writes the prior of “no rain” as <code>1 - prior_rain</code>, which is why the denominator is the total probability of the evidence."
  },
  "eu": {
    "file": "ai_week6_decision_mdp_rl_project.py",
    "lines": "lines 10–28",
    "lang": "python",
    "src": "def expected_utility(probabilities, utilities):\n    \"\"\"EU(action) = sum_s P(s | action) * U(s).\"\"\"\n    return sum(p * u for p, u in zip(probabilities, utilities))\n\n\ndef route_decision_demo():\n    # states: success, delay, failure\n    # U = [10, 3, -20]\n    U = [10, 3, -50]\n    # Raising the failure cost to −50 lowers all three EUs, widens the gap, Safe C is still best\n    routes = {\n        \"Fast A\":     [0.68, 0.20, 0.12],\n        \"Balanced B\": [0.78, 0.15, 0.07],\n        \"Safe C\":     [0.84, 0.12, 0.04],\n    }",
    "note": "The worked example uses <code>U = [10, 3, -20]</code>; your project file uses <code>-50</code>. The comment on line 19 records why: raising the failure cost lowers every EU but keeps Safe C first."
  },
  "valueit": {
    "file": "ai_week6_decision_mdp_rl_project.py",
    "lines": "lines 62–76",
    "lang": "python",
    "src": "def value_iteration(mdp, iterations=30):\n    V = {s: 0.0 for s in mdp.states()}\n    for _ in range(iterations):\n        newV = V.copy()\n        for s in mdp.states():\n            if s == mdp.goal:\n                newV[s] = 10.0\n                continue\n            values = []\n            for a in range(len(mdp.actions)):\n                ns, r, done = mdp.move(s, a)\n                values.append(r + mdp.gamma * V[ns] * (1 - done))\n            newV[s] = max(values)\n        V = newV\n    return V",
    "note": ""
  },
  "qlearn": {
    "file": "ai_week6_decision_mdp_rl_project.py",
    "lines": "lines 107–137",
    "lang": "python",
    "src": "def q_learning_demo(episodes=140, alpha=0.1, gamma=0.5, epsilon=0.4):\n    mdp = GridMDP(gamma=gamma)\n    n_states = mdp.rows * mdp.cols\n    Q = np.zeros((n_states, 4))\n    def idx(s): return s[0] * mdp.cols + s[1]\n    rewards = []\n    for ep in range(episodes):\n        s = mdp.start\n        total = 0\n        for _ in range(60):\n            if np.random.rand() < epsilon:\n                a = np.random.randint(4)\n            else:\n                a = np.argmax(Q[idx(s)])\n            ns, r, done = mdp.move(s, a)\n            Q[idx(s), a] += alpha * (r + gamma * np.max(Q[idx(ns)]) * (1 - done) - Q[idx(s), a])\n            s = ns\n            total += r\n            if done:\n                break\n        epsilon = max(0.05, epsilon * 0.98)\n        rewards.append(total)",
    "note": "Line 122 is the whole algorithm: <code>Q = old Q + alpha × (target − old Q)</code>, with <code>(1 - done)</code> switching the future off at a terminal state."
  },
  "loop": {
    "file": "ai_week7_neural_networks.py",
    "lines": "lines 10–19",
    "lang": "python",
    "src": "def make_route_data(n=220, seed=7):\n    rng = np.random.default_rng(seed)\n    x1 = rng.uniform(-2.5, 2.5, n)   # road difficulty\n    x2 = rng.uniform(-2.5, 2.5, n)   # weather / crowd difficulty\n    r = np.sqrt((x1 - 0.2) ** 2 + (x2 + 0.1) ** 2)\n    y = ((r < 1.25) | ((x1 > 0.8) & (x2 > 0.6))).astype(float)\n    flip = rng.choice(n, size=18, replace=False)\n    y[flip] = 1 - y[flip]\n    X = np.c_[x1, x2]\n    return X, y.reshape(-1, 1)",
    "note": "Two features, 220 records, one binary label. The label is 1 inside a disc of radius 1.25 centred at (0.2, −0.1), <i>plus</i> the corner where both coordinates are large — then 18 labels are flipped at random. That shape matters later: a disc cannot be separated from its surroundings by a straight line."
  },
  "grad": {
    "file": "ai_week7_neural_networks.py",
    "lines": "lines 90–103",
    "lang": "python",
    "src": "    for epoch in range(epochs):\n        # forward propagation\n        y_hat = X @ w + b\n        error = y_hat - y\n        loss = np.mean(error ** 2)\n        losses.append(loss)\n\n        # backward propagation\n        dw = (2 / n) * X.T @ error\n        db = (2 / n) * np.sum(error)\n\n        # gradient descent update\n        w -= lr * dw\n        b -= lr * db",
    "note": "The three comment banners are literally the three stages of the learning loop. <code>loss</code> is computed <i>before</i> the update, so the number printed for an epoch describes the parameters as they were on entry."
  },
  "logistic": {
    "file": "ai_week7_neural_networks.py",
    "lines": "lines 123–137",
    "lang": "python",
    "src": "    for epoch in range(epochs):\n        # forward propagation\n        z = X @ w + b\n        p = sigmoid(z)\n        loss = binary_cross_entropy(y, p)\n        losses.append(loss)\n\n        # backward propagation\n        dz = (p - y) / n\n        dw = X.T @ dz\n        db = np.sum(dz)\n\n        # gradient descent update\n        w -= lr * dw\n        b -= lr * db",
    "note": "Compare with the linear loop on lines 90–103: the only differences are the sigmoid, the cross-entropy loss, and dropping the factor 2 (the log and the sigmoid cancel it). The update lines are identical — that is the point of the comparison."
  },
  "parse": {
    "file": "ai_week8_integrated_ai_project.py",
    "lines": "lines 24–42",
    "lang": "python",
    "src": "def parse_delivery_command(text: str) -> Task:\n    \"\"\"A small rule-based NLP parser for classroom demonstration.\"\"\"\n    text_lower = text.lower()\n\n    intent = \"deliver\" if \"deliver\" in text_lower else \"unknown\"\n\n    item_match = re.search(r\"deliver (?:a |an |the )?(.+?) from \", text_lower)\n    item = item_match.group(1).strip() if item_match else \"unknown item\"\n\n    pickup_match = re.search(r\"from (.+?) to \", text_lower)\n    pickup = pickup_match.group(1).strip().title() if pickup_match else \"unknown pickup\"\n\n    dropoff_match = re.search(r\" to (.+?)(?: room |$)\", text_lower)\n    dropoff = dropoff_match.group(1).strip().title() if dropoff_match else \"unknown dropoff\"\n\n    room_match = re.search(r\"room (\\w+)\", text_lower)\n    room = room_match.group(1).upper() if room_match else None\n\n    return Task(intent=intent, item=item, pickup=pickup, dropoff=dropoff, room=room)",
    "note": "Line 28 is the intent rule: if the word “deliver” appears, intent is <code>deliver</code>, otherwise <code>unknown</code>. Line 30 skips an optional article (“a”, “an”, “the”) so the item comes out as <code>textbook</code> rather than “a textbook”. Lines 34 and 37 apply <code>.strip().title()</code>, which is why the run prints <code>Library</code> and <code>Engineering Building</code> with capitals the sentence did not have; line 40 applies <code>.upper()</code> to the room code and returns <code>None</code> when no room is found."
  },
  "ethics": {
    "file": "ai_week8_integrated_ai_project.py",
    "lines": "lines 62–71",
    "lang": "python",
    "src": "def audit_decision(decision):\n    \"\"\"A tiny safety/ethics checklist.\"\"\"\n    checks = {\n        \"pedestrian_safety\": decision[\"speed\"] <= 1.5,\n        \"privacy\": not decision[\"stores_face_images\"],\n        \"fairness\": decision[\"served_area_wait_gap\"] <= 5,\n        \"human_oversight\": decision[\"can_stop_by_operator\"],\n    }\n    checks[\"approved\"] = all(checks.values())\n    return checks",
    "note": "Line 70 evaluates <code>all(checks.values())</code> while <code>checks</code> still holds only the four named tests, then stores the result under <code>approved</code>. The demo decision (lines 114–119) is speed 1.2, no face images, wait gap 3.5, operator stop allowed — every test passes, so the run prints <code>approved: True</code>."
  },
  "choose": {
    "file": "ai_week8_integrated_ai_project.py",
    "lines": "lines 45–59",
    "lang": "python",
    "src": "def choose_robot(robots, task_location):\n    \"\"\"Assign a robot by simple total cost: distance + risk + battery penalty.\"\"\"\n    best = None\n    best_cost = float(\"inf\")\n\n    for robot in robots:\n        distance = robot[\"distance_to_\" + task_location]\n        risk = robot[\"risk\"]\n        battery_penalty = max(0, 30 - robot[\"battery\"]) / 10\n        cost = distance + 5 * risk + battery_penalty\n        if cost < best_cost:\n            best = robot[\"name\"]\n            best_cost = cost\n\n    return best, round(best_cost, 2)",
    "note": "Line 51 builds the dictionary key from the location, so <code>choose_robot(robots, \"library\")</code> reads <code>distance_to_library</code>. Line 53 is a hinge: <code>max(0, 30 - battery) / 10</code> is 0 for every robot above 30%, which is why all three penalties in the demo are 0 and the decision is made by distance and risk alone. Line 59 rounds only for printing; the comparison uses the unrounded value."
  },
  "v6bayes": {
    "file": "mission_v6.py",
    "lines": "lines 43–60",
    "lang": "python",
    "src": "        if t==pedestrian_tick and not observed:\n            observed=True\n            cell=desired['D']\n            readings=[rng.random()<(sensitivity if hazard else false_alarm) for _ in range(2)]\n            posterior=prior\n            for sample in readings:posterior=bayes(posterior,sample,sensitivity,false_alarm)\n            observation={'cell':cell,'measurements':readings,'posterior':round(posterior,5),'actual':hazard}\n            if posterior>=threshold:\n                walls.add(cell)\n                if not open_cell(STARTS['D']) or any(tuple(round(v) for v in position[r]) in walls for r in STARTS):\n                    raise RuntimeError('obstacle covers robot position')\n                # Recompute actual MDP and RL policies using the observed hazard map.\n                V,mdp=value_iteration(ENG,walls)\n                Q,qpolicy=q_learning(tuple(map(round,position['D'])),ENG,walls,episodes=450,seed=seed)\n                current={r:tuple(map(round,position[r])) for r in STARTS}\n                routes,metrics=plan_two_robots(current,GOALS,open_cell,priority)\n                replans+=1\n                if routes is None:",
    "note": "Line 46 is the sensor model: a reading is true with probability <code>sensitivity</code> if a hazard is present, otherwise with probability <code>false_alarm</code> — which is why a larger false-alarm rate produces more alarms and lower posteriors — the effect the parameter lab exercises. The replan on line 58 starts from the robots' current rounded positions, not from the original STARTS."
  },
  "v6value": {
    "file": "ai_algorithms.py",
    "lines": "lines 90–105",
    "lang": "python",
    "src": "def value_iteration(goal,blocked=(),risk=None,gamma=.9):\n    \"\"\"已知确定性转移模型的MDP，价值迭代。\"\"\"\n    risk=risk or {};states=[(r,c) for r in range(H) for c in range(W) if legal((r,c),blocked)]\n    V={s:0. for s in states};policy={}\n    for _ in range(250):\n        old=V.copy();delta=0\n        for s in states:\n            if s==goal:continue\n            options=[]\n            for a,nxt in neighbors(s,blocked):\n                val=-1-3*risk.get(nxt,0)+(20 if nxt==goal else gamma*old[nxt])\n                options.append((val,a))\n            if options:\n                V[s],policy[s]=max(options);delta=max(delta,abs(V[s]-old[s]))\n        if delta<1e-8:break\n    return V,policy",
    "note": "Compare this with the Week 6 file: here the goal reward is added <b>undiscounted</b> on line 100 — only ordinary successor values are multiplied by gamma — and line 97 leaves V(goal) at 0 so the goal cell is never scored. That is exactly why the value one step from the goal prints 19.00 (20 − 1) instead of 17.00."
  }
};

window.SOURCES = {
  paperc: {
  "pc1": {
    "refs": [
      {
        "m": 4,
        "s": 4,
        "code": "forward"
      }
    ]
  },
  "pc2": {
    "refs": [
      {
        "m": 2,
        "s": 2,
        "code": "bfs"
      }
    ]
  },
  "pc3": {
    "refs": [
      {
        "m": 2,
        "s": 3,
        "code": "ucs"
      }
    ]
  },
  "pc4": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "pc5": {
    "refs": [
      {
        "m": 3,
        "s": 1,
        "code": "minimax"
      }
    ]
  },
  "pc6": {
    "refs": [
      {
        "m": 3,
        "s": 4,
        "code": "planning"
      }
    ]
  },
  "pc7": {
    "refs": [
      {
        "m": 4,
        "s": 4,
        "code": "forward"
      }
    ]
  },
  "pc8": {
    "refs": [
      {
        "m": 5,
        "s": 2,
        "code": "bayes"
      }
    ]
  },
  "pc9": {
    "refs": [
      {
        "m": 7,
        "s": 1
      },
      {
        "m": 7,
        "s": 0,
        "code": "loop"
      }
    ]
  },
  "pc10": {
    "refs": [
      {
        "m": 6,
        "s": 6,
        "code": "qlearn"
      }
    ]
  },
  "pc11": {
    "refs": [
      {
        "m": 2,
        "s": 2,
        "code": "bfs"
      }
    ]
  },
  "pc12": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "pc13": {
    "refs": [
      {
        "m": 3,
        "s": 2,
        "code": "alphabeta"
      }
    ]
  },
  "pc14": {
    "refs": [
      {
        "m": 7,
        "s": 3,
        "code": "logistic"
      }
    ]
  },
  "pc15": {
    "refs": [
      {
        "m": 6,
        "s": 6,
        "code": "qlearn"
      }
    ]
  },
  "pc16": {
    "refs": [
      {
        "m": 2,
        "s": 3,
        "code": "ucs"
      }
    ]
  },
  "pc17": {
    "refs": [
      {
        "m": 2,
        "s": 3,
        "code": "ucs"
      }
    ]
  },
  "pc18": {
    "refs": [
      {
        "m": 2,
        "s": 3,
        "code": "ucs"
      }
    ]
  },
  "pc19": {
    "refs": [
      {
        "m": 2,
        "s": 3,
        "code": "ucs"
      }
    ]
  },
  "pc20": {
    "refs": [
      {
        "m": 2,
        "s": 3,
        "code": "ucs"
      }
    ]
  },
  "pc21": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "pc22": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "pc23": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "pc24": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "pc25": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "pc26": {
    "refs": [
      {
        "m": 3,
        "s": 1,
        "code": "minimax"
      }
    ]
  },
  "pc27": {
    "refs": [
      {
        "m": 3,
        "s": 1,
        "code": "minimax"
      }
    ]
  },
  "pc28": {
    "refs": [
      {
        "m": 3,
        "s": 1,
        "code": "minimax"
      }
    ]
  },
  "pc29": {
    "refs": [
      {
        "m": 5,
        "s": 2,
        "code": "bayes"
      }
    ]
  },
  "pc30": {
    "refs": [
      {
        "m": 5,
        "s": 2,
        "code": "bayes"
      }
    ]
  },
  "pc31": {
    "refs": [
      {
        "m": 5,
        "s": 2
      },
      {
        "m": 6,
        "s": 1,
        "code": "eu"
      }
    ]
  },
  "pc32": {
    "refs": [
      {
        "m": 5,
        "s": 2
      },
      {
        "m": 6,
        "s": 1,
        "code": "eu"
      }
    ]
  },
  "pc33": {
    "refs": [
      {
        "m": 6,
        "s": 1,
        "code": "eu"
      }
    ]
  },
  "pc34": {
    "refs": [
      {
        "m": 7,
        "s": 3,
        "code": "logistic"
      }
    ]
  },
  "pc35": {
    "refs": [
      {
        "m": 7,
        "s": 3,
        "code": "logistic"
      }
    ]
  },
  "pc36": {
    "refs": [
      {
        "m": 7,
        "s": 3,
        "code": "logistic"
      }
    ]
  },
  "pc37": {
    "refs": [
      {
        "m": 7,
        "s": 2,
        "code": "grad"
      }
    ]
  },
  "pc38": {
    "refs": [
      {
        "m": 7,
        "s": 2,
        "code": "grad"
      }
    ]
  },
  "pc39": {
    "refs": [
      {
        "m": 7,
        "s": 3,
        "code": "logistic"
      }
    ]
  },
  "pc40": {
    "refs": [
      {
        "m": 1,
        "s": 6,
        "code": "greedy"
      }
    ]
  },
  "pc41": {
    "refs": [
      {
        "m": 1,
        "s": 6,
        "code": "greedy"
      }
    ]
  },
  "pc42": {
    "refs": [
      {
        "m": 1,
        "s": 6,
        "code": "greedy"
      }
    ]
  },
  "pc43": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "pc44": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "pc45": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "pc46": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "pc47": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "pc48": {
    "refs": [
      {
        "m": 6,
        "s": 6,
        "code": "qlearn"
      }
    ]
  },
  "pc49": {
    "refs": [
      {
        "m": 6,
        "s": 6,
        "code": "qlearn"
      }
    ]
  },
  "pc50": {
    "refs": [
      {
        "m": 4,
        "s": 4,
        "code": "forward"
      }
    ]
  },
  "pc51": {
    "refs": [
      {
        "m": 2,
        "s": 3,
        "code": "ucs"
      },
      {
        "m": 2,
        "s": 4
      }
    ]
  },
  "pc52": {
    "refs": [
      {
        "m": 3,
        "s": 1,
        "code": "minimax"
      }
    ]
  },
  "pc53": {
    "refs": [
      {
        "m": 5,
        "s": 2,
        "code": "bayes"
      },
      {
        "m": 6,
        "s": 1,
        "code": "eu"
      }
    ]
  },
  "pc54": {
    "refs": [
      {
        "m": 7,
        "s": 1
      },
      {
        "m": 7,
        "s": 3
      }
    ]
  },
  "pc55": {
    "refs": [
      {
        "m": 6,
        "s": 6,
        "code": "qlearn"
      }
    ]
  },
  "pc56": {
    "refs": [
      {
        "m": 5,
        "s": 2
      },
      {
        "m": 3,
        "s": 4,
        "code": "planning"
      },
      {
        "m": 9,
        "s": 3,
        "code": "v6bayes"
      }
    ]
  },
  "pc57": {
    "refs": [
      {
        "m": 7,
        "s": 3,
        "code": "logistic"
      }
    ]
  },
  "pc58": {
    "refs": [
      {
        "m": 7,
        "s": 3
      },
      {
        "m": 6,
        "s": 1
      }
    ]
  },
  "pc59": {
    "refs": [
      {
        "m": 7,
        "s": 1
      }
    ]
  },
  "pc60": {
    "refs": [
      {
        "m": 6,
        "s": 1,
        "code": "eu"
      }
    ]
  },
  "pc61": {
    "refs": [
      {
        "m": 7,
        "s": 0,
        "code": "loop"
      },
      {
        "m": 7,
        "s": 2,
        "code": "grad"
      }
    ]
  },
  "pc62": {
    "refs": [
      {
        "m": 3,
        "s": 4,
        "code": "planning"
      },
      {
        "m": 8,
        "s": 2
      },
      {
        "m": 9,
        "s": 0
      }
    ]
  }
},
  exam: {
  "e1": {
    "refs": [
      {
        "m": 1,
        "s": 6,
        "code": "greedy"
      }
    ]
  },
  "e2": {
    "refs": [
      {
        "m": 2,
        "s": 3,
        "code": "ucs"
      }
    ]
  },
  "e3": {
    "refs": [
      {
        "m": 3,
        "s": 2,
        "code": "alphabeta"
      }
    ]
  },
  "e4": {
    "refs": [
      {
        "m": 4,
        "s": 4,
        "code": "forward"
      }
    ]
  },
  "e5": {
    "refs": [
      {
        "m": 5,
        "s": 2,
        "code": "bayes"
      }
    ]
  },
  "e6": {
    "refs": [
      {
        "m": 6,
        "s": 4,
        "code": "valueit"
      }
    ]
  },
  "e7": {
    "refs": [
      {
        "m": 6,
        "s": 4,
        "code": "valueit"
      }
    ]
  },
  "e8": {
    "refs": [
      {
        "m": 6,
        "s": 6,
        "code": "qlearn"
      }
    ]
  },
  "e9": {
    "refs": [
      {
        "m": 7,
        "s": 3,
        "code": "logistic"
      }
    ]
  },
  "e10": {
    "refs": [
      {
        "m": 8,
        "s": 5,
        "code": "choose"
      }
    ]
  },
  "e11": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "e12": {
    "refs": [
      {
        "m": 3,
        "s": 1,
        "code": "minimax"
      }
    ]
  },
  "e13": {
    "refs": [
      {
        "m": 5,
        "s": 2,
        "code": "bayes"
      }
    ]
  },
  "e14": {
    "refs": [
      {
        "m": 6,
        "s": 6,
        "code": "qlearn"
      }
    ]
  },
  "e15": {
    "refs": [
      {
        "m": 6,
        "s": 4,
        "code": "valueit"
      }
    ]
  },
  "e16": {
    "refs": [
      {
        "m": 2,
        "s": 3,
        "code": "ucs"
      }
    ]
  },
  "e17": {
    "refs": [
      {
        "m": 2,
        "s": 3,
        "code": "ucs"
      }
    ]
  },
  "e18": {
    "refs": [
      {
        "m": 2,
        "s": 3,
        "code": "ucs"
      }
    ]
  },
  "e19": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "e20": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "e21": {
    "refs": [
      {
        "m": 2,
        "s": 4,
        "code": "astar"
      }
    ]
  },
  "e22": {
    "refs": [
      {
        "m": 3,
        "s": 1,
        "code": "minimax"
      }
    ]
  },
  "e23": {
    "refs": [
      {
        "m": 3,
        "s": 1,
        "code": "minimax"
      }
    ]
  },
  "e24": {
    "refs": [
      {
        "m": 3,
        "s": 2,
        "code": "alphabeta"
      }
    ]
  },
  "e25": {
    "refs": [
      {
        "m": 5,
        "s": 2,
        "code": "bayes"
      }
    ]
  },
  "e26": {
    "refs": [
      {
        "m": 6,
        "s": 1,
        "code": "eu"
      }
    ]
  },
  "e27": {
    "refs": [
      {
        "m": 6,
        "s": 1,
        "code": "eu"
      }
    ]
  },
  "e28": {
    "refs": [
      {
        "m": 6,
        "s": 1,
        "code": "eu"
      }
    ]
  },
  "e29": {
    "refs": [
      {
        "m": 7,
        "s": 3,
        "code": "logistic"
      }
    ]
  },
  "e30": {
    "refs": [
      {
        "m": 7,
        "s": 3,
        "code": "logistic"
      }
    ]
  },
  "e31": {
    "refs": [
      {
        "m": 7,
        "s": 3,
        "code": "logistic"
      }
    ]
  },
  "e32": {
    "refs": [
      {
        "m": 7,
        "s": 2,
        "code": "grad"
      }
    ]
  },
  "e33": {
    "refs": [
      {
        "m": 2,
        "s": 2,
        "code": "bfs"
      }
    ]
  },
  "e34": {
    "refs": [
      {
        "m": 2,
        "s": 2,
        "code": "bfs"
      }
    ]
  },
  "e35": {
    "refs": [
      {
        "m": 6,
        "s": 6,
        "code": "qlearn"
      }
    ]
  },
  "e36": {
    "refs": [
      {
        "m": 6,
        "s": 6,
        "code": "qlearn"
      }
    ]
  },
  "e37": {
    "refs": [
      {
        "m": 8,
        "s": 5,
        "code": "choose"
      }
    ]
  },
  "e38": {
    "refs": [
      {
        "m": 8,
        "s": 5,
        "code": "choose"
      }
    ]
  },
  "e39": {
    "refs": [
      {
        "m": 6,
        "s": 1,
        "code": "eu"
      }
    ]
  },
  "e40": {
    "refs": [
      {
        "m": 6,
        "s": 1,
        "code": "eu"
      }
    ]
  },
  "e41": {
    "refs": [
      {
        "m": 6,
        "s": 1,
        "code": "eu"
      }
    ]
  },
  "e42": {
    "refs": [
      {
        "m": 6,
        "s": 4,
        "code": "valueit"
      }
    ]
  },
  "e43": {
    "refs": [
      {
        "m": 6,
        "s": 4,
        "code": "valueit"
      }
    ]
  },
  "e44": {
    "refs": [
      {
        "m": 8,
        "s": 1,
        "code": "parse"
      }
    ]
  },
  "e45": {
    "refs": [
      {
        "m": 8,
        "s": 1,
        "code": "parse"
      }
    ]
  },
  "e46": {
    "refs": [
      {
        "m": 8,
        "s": 5,
        "code": "choose"
      }
    ]
  },
  "e47": {
    "refs": [
      {
        "m": 8,
        "s": 4,
        "code": "ethics"
      }
    ]
  },
  "e48": {
    "refs": [
      {
        "m": 8,
        "s": 4,
        "code": "ethics"
      }
    ]
  }
},
};
