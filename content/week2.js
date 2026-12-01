/* Week 2 — Search and Constraint Solving.
   All slide images come from the professor's own Week 2 deck (34 pages).
   All code is quoted from ai_week2_search_csp_project.py, with line numbers.
   Every number about the map, the costs, the expansion counts and the schedule
   was produced by running that file, not copied from a slide. */

window.WEEK2 = {
  id: "week2",
  n: 2,
  title: "Search and Constraint Solving",
  date: "",
  tagline:
    "Week 1 gave the robot a body and a goal. This week it gets a method: write the map down as states and costs, let a frontier decide the order, then check feasibility with constraints.",
  chips: ["34 professor slides", "9 steps", "22 checks", "1 Python project"],
  objectives: [
    "Turn a campus delivery task into a search problem: initial state, action set, transition model, goal test and path cost.",
    "Explain the frontier as the core of search, and why graph search is tree search plus duplicate removal.",
    "Master BFS and DFS: layer-by-layer search that returns the fewest steps, and deep search that saves memory but guarantees no shortest path.",
    "Master UCS: expand the smallest accumulated cost g(n) when roads cost different amounts.",
    "Master greedy and A*: estimate with h(n), rank by f(n) = g(n) + h(n), and choose a strategy from the task's conditions rather than from memory.",
    "Use CSP to model time windows, capacity and conflicts, solve it with backtracking and MRV, and read the lab's paths, costs and schedule the way the exam reads them.",
  ],
  sections: [
    {
      id: "s1",
      num: "01",
      title: "From an agent to a search problem",
      goal:
        "Turn a campus delivery task into a search problem — initial state, action set, transition model, goal test and path cost.",
      exam: "Paper C · III.1 — states, moves and summed path cost (7 marks)",
      slides: [
        { n: 1, cap: "Week 2 title: search and constraint solving" },
        { n: 2, cap: "This week in the 8-week course" },
        { n: 3, cap: "Task: dormitory-to-library delivery" },
        { n: 4, cap: "Five components of a search problem" },
      ],
      flow: [
        { p: `This week is <i>Search and Constraint Solving</i>, one of eight core weeks in the AIMA4 32-hour edition.` },
        { slide: 1, cap: "Week 2 title: search and constraint solving" },
        { p: `Week 1 ended with a definition: an agent is something that perceives and acts. That definition says nothing about <i>which</i> action to take. The shift is precise — Week 1 defined the robot as an agent, Week 2 makes it find an action sequence, "from knowing the goal to finding the path".` },
        { slide: 2, cap: "This week in the 8-week course" },
        { p: `The running example is a campus delivery robot that has to get from a dormitory to the library on a grid with blocked cells. The exercise is careful about what it is not: drawing a map by hand is not the point; letting the program find the path, compare the costs of different paths, and then check time, risk and battery is the point.` },
        { slide: 3, cap: "Task: dormitory-to-library delivery" },
        { p: `Everything else is built on one object: <b>problem = (initial, actions, transition, goal_test, path_cost)</b>. Five parts, and the project implements all five. The start and goal cells come from a scan of the grid (line 33, <code>START, GOAL = find("S"), find("G")</code>). The action set is a dictionary of four moves with a base cost attached (lines 17 to 22). The transition model is <code>neighbors()</code>, which turns a cell and a move into the next cell and refuses to step on a wall (lines 46 to 51). The goal test is the comparison <code>s == goal</code> inside each search loop (line 70 for BFS). The path cost is that base plus whatever the destination cell adds (line 51, <code>base + EXTRA_COST.get(ns, 0)</code>).` },
        { slide: 4, cap: "Five components of a search problem" },
        { p: `Notice how much work the fifth component does. The action dictionary stores a base of 1 for every move, so at first sight every step is equal. Line 23 then declares three expensive cells: <code>EXTRA_COST = {(1, 3): 3, (2, 2): 2, (3, 4): 2}</code>, labelled crowd, slope and wet road. Entering one of those cells costs more than entering an ordinary one. That single line is what separates this week's project from a toy: it makes path cost different from step count, which is exactly the distinction that separates UCS from BFS.` },
      ],
      keypoints: [
        `<b>Five parts, not three.</b> States alone are not a search problem; you also need actions, a transition model, a goal test and a cost.`,
        `<b>The cost is attached to the transition,</b> not to the cell you leave — line 51 adds the extra cost of the cell you enter.`,
        `<b>All five parts are in the file:</b> lines 17-23 (actions and extra costs), 46-51 (transition), 33 (start and goal), 70 (goal test).`,
      ],
      questions: [
        {
          id: "w2.q1",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `A search problem reduces to five components. Which list is the one this week's project actually implements?`,
          options: [
            {
              text: `Initial state, action set, transition model, goal test, path cost.`,
              correct: true,
              why: `Correct. That is the five-part tuple, and every part maps onto a line of the file: START and GOAL on line 33, ACTIONS on lines 17-22, neighbors() on lines 46-51, the goal test on line 70, and the step cost on line 51.`,
            },
            {
              text: `States, actions, transition probabilities, rewards, discount factor.`,
              correct: false,
              why: `That is an MDP. It appears later in the course, when actions can fail. Here every action succeeds, so there are no transition probabilities and no discount.`,
            },
            {
              text: `Variables, domains, constraints.`,
              correct: false,
              why: `That is the CSP triple. It is the second half of this week, used for the schedule, not for the route.`,
            },
            {
              text: `Frontier, explored set, frontier rule.`,
              correct: false,
              why: `Those are the machinery that <i>runs</i> a search. They are not the problem definition — change the frontier rule and the problem stays the same.`,
            },
          ],
          explain: `The five components are the problem; BFS, DFS, UCS and A* are five different ways of solving the same problem. That separation is why one can say "algorithm differences = different rules for taking from the frontier".`,
        },
      ],
    },

    {
      id: "s2",
      num: "02",
      title: "Search tree, state graph and the frontier",
      goal:
        "Explain why a grid needs graph search — tree search plus duplicate removal — and what the frontier does in every algorithm.",
      exam: "Paper C · I.2 — the 'fewest moves' guarantee rests on visiting each state once (2 marks)",
      slides: [
        { n: 5, cap: "Search tree and state graph" },
        { n: 6, cap: "The frontier is the core of search" },
      ],
      flow: [
        { p: `A search tree records how we could move from the start; a state graph records the map itself. The two are not the same object. On a grid, the same cell is reachable by several different routes, so the tree contains that cell several times while the graph contains it once. The consequence is blunt: without an explored set, nodes may be expanded repeatedly, and <b>graph search = tree search + duplicate removal</b>.` },
        { slide: 5, cap: "Search tree and state graph" },
        { p: `The word this week is built on comes next. The <b>frontier</b> is the set of discovered nodes that have not yet been expanded. It sharpens into three sets: <code>unvisited</code> (not seen yet), <code>frontier</code> (discovered, waiting), <code>explored</code> (already expanded, do not repeat). All four algorithms share those three sets; they differ only in the rule for taking a node out of the frontier.` },
        { slide: 6, cap: "The frontier is the core of search" },
        { p: `The project has no separate explored set, and that is worth understanding rather than copying. In <code>bfs()</code> the <code>parent</code> dictionary does two jobs at once: it is the visited test (line 73 only queues a cell <code>if ns not in parent</code>) and it is the tree (line 74 records where the cell came from). Because a cell is put into <code>parent</code> the moment it is first queued, it can never be queued twice — duplicate removal for free, without a second data structure.` },
        { p: `The last piece is the one students forget when writing the exam: search finds the goal, but the answer is a <i>path</i>. Nothing in the search loop builds that path. <code>reconstruct()</code> walks the tree backwards — from the goal, follow <code>parent</code> until you reach <code>None</code>, then reverse. Without the tree there is a solution but no route.` },
      ],
      keypoints: [
        `<b>Graph search = tree search + duplicate removal</b>. On a grid this is not optional: without it the search can loop.`,
        `<b>One structure, two jobs.</b> In the project <code>parent</code> is both the visited set and the search tree, which is why BFS needs no third container.`,
        `<b>The frontier rule is the algorithm.</b> Same problem, same neighbour function, four different pop rules.`,
      ],
      code: {
        file: "ai_week2_search_csp_project.py",
        lines: "lines 54–60",
        lang: "python",
        src: `def reconstruct(parent, goal):
    path = []
    cur = goal
    while cur is not None:
        path.append(cur)
        cur = parent[cur]
    return list(reversed(path))`,
        note: `Each cell stores the cell it was reached from, so the route is read backwards from the goal and then reversed. The start is in the dictionary with value <code>None</code>, which is what stops the while loop.`,
      },
      questions: [
        {
          id: "w2.q3",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `In <code>bfs()</code>, <code>parent</code> is the only container besides the frontier. Which pair of jobs does it do?`,
          code: `def reconstruct(parent, goal):
    path = []
    cur = goal
    while cur is not None:
        path.append(cur)
        cur = parent[cur]
    return list(reversed(path))`,
          options: [
            {
              text: `It is the visited test and the search tree: a cell enters it once, and it remembers where the cell came from.`,
              correct: true,
              why: `Correct. Line 73 queues a cell only if it is not already a key, so a key means "seen"; line 74 stores the predecessor, which is exactly the edge of the search tree.`,
            },
            {
              text: `It stores the accumulated cost of every cell, so the path cost can be read off at the end.`,
              correct: false,
              why: `That is the <code>cost</code> dictionary in UCS and A*. BFS and DFS never compute a weighted cost at all.`,
            },
            {
              text: `It stores the heuristic value of every cell, so A* can reuse it.`,
              correct: false,
              why: `Heuristics live in <code>manhattan()</code> (lines 116-117) and are recomputed at line 157; nothing is cached in <code>parent</code>.`,
            },
            {
              text: `It stores which cells are blocked, replacing the grid lookup.`,
              correct: false,
              why: `Blocked cells are filtered earlier, in <code>passable()</code> (lines 41-43), and they never enter the frontier at all.`,
            },
          ],
          explain: `The doubling-up is the reason the project's BFS is only fourteen lines: one dictionary gives both duplicate removal and the tree that <code>reconstruct()</code> needs.`,
        },
      ],
    },

    {
      id: "s3",
      num: "03",
      title: "BFS and DFS: two rules for taking from the frontier",
      videos: [
        {
          url: "https://www.youtube.com/shorts/D_jtANtO3Gk",
          label: "Video explainer · breadth-first search",
        },
        {
          url: "https://www.youtube.com/shorts/8kucL88Ci8E",
          label: "Video explainer · BFS and DFS together",
        },
        {
          url: "https://www.youtube.com/shorts/umHJzIKFGIU",
          label: "Video explainer · queue and processed",
        },
        {
          url: "https://www.youtube.com/shorts/5KI3L3kdGbs",
          label: "Video explainer · depth-first search",
        },
      ],
      goal:
        "Apply BFS and DFS and say what each frontier rule buys — fewest steps for BFS, memory saving without optimality for DFS.",
      exam: "Paper C · I.2 + II.1 — BFS fewest moves; DFS not minimum total cost (4 marks)",
      slides: [
        { n: 7, cap: "BFS: search layer by layer" },
        { n: 8, cap: "DFS: go deep along one path first" },
      ],
      flow: [
        { p: `BFS takes the node that was discovered first. That is a queue, first in first out, and the effect is that the search finishes the whole of layer k before touching layer k+1. The consequence is that BFS returns a solution with the fewest steps, which is optimal <i>only because</i> every step costs the same. Its weakness is just as plain — the frontier can become very large.` },
        { slide: 7, cap: "BFS: search layer by layer" },
        { p: `DFS takes the node that was discovered most recently. That is a stack, last in first out. It dives down one branch, and if that branch dead-ends it backs up. The memory saving is real, and the warning is immediate: no shortest-path guarantee, and it may spend a long time in a deep branch.` },
        { slide: 8, cap: "DFS: go deep along one path first" },
        { p: `In the project the two functions are copies of each other with one line changed: line 68 is <code>s = frontier.popleft()</code> and line 84 is <code>s = frontier.pop()</code>. Everything else — the parent dictionary, the expanded counter, the goal test, the neighbour loop — is identical. This is the clearest possible demonstration of the claim that the algorithm <i>is</i> the frontier rule.` },
        { p: `Running the file on the 5x6 map separates them concretely. BFS returns nine cells (8 steps) after expanding 21 nodes; DFS returns eleven cells (10 steps) after expanding only 12. Fewer expansions, worse route — precisely the "No" DFS gets in an optimality column. Note also that <code>expanded</code> is incremented on line 69 <i>before</i> the goal test on line 70, so the goal cell itself is counted as expanded in both algorithms.` },
        { p: `One honest difference from the classic presentation. The textbook BFS and DFS snippets push every neighbour with no visited test: <code>frontier.append(next_state)</code> unconditionally. That is fine for a tree picture, but on a grid with cycles it would queue the same cell over and over. The project's line 73, <code>if ns not in parent</code>, is the missing guard, and it is the practical form of "graph search = tree search + duplicate removal".` },
      ],
      keypoints: [
        `<b>BFS = FIFO = fewest steps</b>, optimal only when all steps cost the same.`,
        `<b>DFS = LIFO = deep first</b>, saves memory, gives no shortest-path guarantee.`,
        `<b>In the code the difference is one call:</b> <code>popleft()</code> on line 68 versus <code>pop()</code> on line 84.`,
        `<b>Measured:</b> BFS 8 steps / 21 expanded, DFS 10 steps / 12 expanded on the same map.`,
      ],
      pointer: {
        step: 8,
        tag: "Homework",
        title: "Chapter 2 · basic task 2 asks you to record this",
        text: "BFS returns 9 cells with 21 expansions; the sheet wants both numbers written down.",
      },
      code: {
        file: "ai_week2_search_csp_project.py",
        lines: "lines 63–92",
        lang: "python",
        src: `def bfs(start, goal):
    frontier = deque([start])
    parent = {start: None}
    expanded = 0
    while frontier:
        s = frontier.popleft()
        expanded += 1
        if s == goal:
            return reconstruct(parent, goal), expanded
        for _, ns, _ in neighbors(s):
            if ns not in parent:
                parent[ns] = s
                frontier.append(ns)
    return None, expanded


def dfs(start, goal):
    frontier = [start]
    parent = {start: None}
    expanded = 0
    while frontier:
        s = frontier.pop()
        expanded += 1
        if s == goal:
            return reconstruct(parent, goal), expanded
        for _, ns, _ in neighbors(s):
            if ns not in parent:
                parent[ns] = s
                frontier.append(ns)
    return None, expanded`,
        note: `Line 68 and line 84 are the whole difference. The third tuple element from <code>neighbors()</code> (the step cost) is thrown away on line 73 — BFS and DFS ignore costs entirely.`,
      },
      questions: [
        {
          id: "w2.q4",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `Compare <code>dfs()</code> above with <code>bfs()</code> two functions earlier. Line 84 is the only functional change. What does it produce on this map?`,
          code: `def dfs(start, goal):
    frontier = [start]
    parent = {start: None}
    expanded = 0
    while frontier:
        s = frontier.pop()
        expanded += 1
        if s == goal:
            return reconstruct(parent, goal), expanded
        for _, ns, _ in neighbors(s):
            if ns not in parent:
                parent[ns] = s
                frontier.append(ns)
    return None, expanded`,
          options: [
            {
              text: `Last in, first out: the newest cell is expanded, the search dives, and the route is longer — 10 steps instead of 8.`,
              correct: true,
              why: `Correct. A plain list used with <code>pop()</code> is a stack, so the most recently appended neighbour is expanded next. The run returns eleven cells and 12 expansions.`,
            },
            {
              text: `First in, first out, so the fewest-step route is still guaranteed.`,
              correct: false,
              why: `That is what <code>popleft()</code> gives you. With <code>pop()</code> the order reverses and the guarantee disappears.`,
            },
            {
              text: `Cheapest-first order, so the weighted cost stays at 13.`,
              correct: false,
              why: `There is no priority queue here and the step cost is discarded on line 73, so cost plays no part. The DFS route costs 15, not 13.`,
            },
            {
              text: `The same order as BFS, because both start from the same cell.`,
              correct: false,
              why: `Both start at S, but the order of removal differs, so the whole expansion order differs: 21 versus 12 expansions.`,
            },
          ],
          explain: `A list plus <code>pop()</code> is a stack; a deque plus <code>popleft()</code> is a queue. BFS and DFS differ exactly on this point, and the project makes it in one line.`,
        },
        {
          id: "w2.q5",
          tag: "Calculation",
          type: "numeric",
          marks: 2,
          prompt: `Run the file and read the <code>expanded</code> column. BFS expands 21 nodes; how many does DFS expand on the same map with the same start and goal?`,
          answer: 12,
          tol: 0,
          unit: "nodes",
          steps: [
            "The program prints: BFS expanded=21, DFS expanded=12.",
            "DFS reaches the goal after popping 12 nodes, nine fewer than BFS.",
          ],
          explain: `Fewer expansions is not the same as a better answer: DFS's route is 10 steps and costs 15, while BFS's route is 8 steps and costs 13. The comparison table lists DFS as optimal "No" for exactly this reason. Also note that the goal cell itself is counted, because <code>expanded += 1</code> on line 85 runs before the goal test on line 86.`,
        },
      ],
    },

    {
      id: "s4",
      num: "04",
      title: "UCS: when steps cost different amounts",
      video: {
        url: "https://www.youtube.com/watch?v=dRMvK76xQJI",
        label: "Video explainer · uniform-cost search",
      },
      goal:
        "Compute g(n) and expand the smallest accumulated cost first, as UCS must when roads cost different amounts.",
      exam: "Paper C · I.3 + III.1 — smallest g; three route costs and the UCS winner (9 marks)",
      slides: [
        { n: 9, cap: "UCS: expand the lowest-cost path" },
      ],
      flow: [
        { p: `UCS starts from a failure of BFS: if campus roads have different costs, the fewest steps is not the lowest total cost. A short crowded road and a long clear road are not the same thing. The fix is to stop counting steps and start counting <b>g(n)</b>, the accumulated cost from the start to n.` },
        { slide: 9, cap: "UCS: expand the lowest-cost path" },
        { p: `The UCS rule is then one sentence: sort the frontier by g(n) and always take the smallest. The condition that makes the guarantee hold is that all step costs are nonnegative. With a negative edge, a cheap-looking node could still be improved later, and "first time we pop the goal" would no longer mean "optimal".` },
        { p: `In the project, UCS reads its weights from the same <code>neighbors()</code> that BFS throws away: line 51 yields <code>base + EXTRA_COST.get(ns, 0)</code>, so the crowded cell (1,3) costs 4 to enter, the slope (2,2) costs 3, the wet road (3,4) costs 3, and every other cell costs 1. On this map the optimal route is the same nine cells BFS finds, and it costs 13.` },
        { p: `That 13 decomposes honestly: 8 steps of base cost 1 give 8, and the route pays the surcharge twice, +3 for entering (1,3) and +2 for entering (3,4). The +3 is unavoidable — deleting (1,3) from the grid disconnects S from G, since it is the only gap between the left and right halves of the map, so every route pays it. The last part is a genuine tie: reaching (4,4) through (3,4) costs 5, and going round through (1,5), (2,5), (3,5), (4,5) also costs 5. So a second route exists — 10 steps, cost 13. Fewest steps and lowest cost are not the same route set here, which is exactly the difference UCS exists to handle.` },
        { p: `Two lines of the code deserve reading practice. Line 102, <code>if g != cost[s]: continue</code>, throws away a heap entry that has been made obsolete by a cheaper route discovered later — the file re-pushes improved costs on line 109, so the heap can hold more than one entry per cell. And line 109, <code>if ns not in cost or ng < cost[ns]</code>, is what makes the improvement possible. The classic four-line UCS sketch has neither: it pushes unconditionally and never checks for improvement, which is fine as a picture and wrong as code on a graph with cycles.` },
        { p: `The price of that bookkeeping shows up in the counter: UCS expands 24 nodes, more than BFS's 21, because it cannot stop at the first path it stumbles on; it must keep pulling the cheapest unfinished option. The comparison table, read in full in step 06, says UCS is optimal "Yes" and best for "different costs" — the extra expansions are what "Yes" costs.` },
      ],
      keypoints: [
        `<b>UCS sorts by g(n)</b>, the cost already spent, and needs nonnegative edge costs for its guarantee.`,
        `<b>Cost lives in the transition:</b> line 51 adds the extra cost of the cell entered, not the cell left.`,
        `<b>Measured:</b> optimal cost 13 for 8 steps; UCS expands 24 nodes.`,
        `<b>Step count and cost diverge:</b> a 10-step route also costs 13, so "fewest steps" is not the same instruction as "cheapest".`,
      ],
      code: {
        file: "ai_week2_search_csp_project.py",
        lines: "lines 95–113",
        lang: "python",
        src: `def ucs(start, goal):
    pq = [(0, start)]
    parent = {start: None}
    cost = {start: 0}
    expanded = 0
    while pq:
        g, s = heapq.heappop(pq)
        if g != cost[s]:
            continue
        expanded += 1
        if s == goal:
            return reconstruct(parent, goal), cost[goal], expanded
        for _, ns, step_cost in neighbors(s):
            ng = g + step_cost
            if ns not in cost or ng < cost[ns]:
                cost[ns] = ng
                parent[ns] = s
                heapq.heappush(pq, (ng, ns))
    return None, float("inf"), expanded`,
        note: `Line 102 discards stale heap entries and line 109 accepts a cheaper route to a cell already seen. Because of that a cell can sit in the heap more than once, and <code>cost</code> — not the heap size — is the source of truth.`,
      },
      questions: [
        {
          id: "w2.q6",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `UCS and A* both report <code>cost=13</code> for the route (0,0), (0,1), (0,2), (1,2), (1,3), (1,4), (2,4), (3,4), (4,4). Rebuild that 13 from the map. Give the total cost.`,
          answer: 13,
          tol: 0.01,
          unit: "cost",
          steps: [
            "The route has 8 edges, each with base cost 1 → 8.",
            "Entering (1,3) adds EXTRA_COST 3, so that edge costs 4 → +3.",
            "Entering (3,4) adds EXTRA_COST 2, so that edge costs 3 → +2.",
            "8 + 3 + 2 = 13",
          ],
          explain: `The surcharge is paid on entry, so a cell with extra cost 3 adds 3 to the total, not 3 plus its base. (2,2) also carries a surcharge of 2 but the optimal route never enters it. Deleting (1,3) disconnects S from G, so its +3 cannot be routed around on this map.`,
        },
        {
          id: "w2.q7",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `UCS pops an entry whose stored cost no longer matches the current best cost for that cell. What do lines 102-103 do about it?`,
          code: `        g, s = heapq.heappop(pq)
        if g != cost[s]:
            continue
        expanded += 1`,
          options: [
            {
              text: `Skip the entry without counting it: a cheaper route to that cell was found after this entry was pushed, so this copy is obsolete.`,
              correct: true,
              why: `Correct. The guard sits before <code>expanded += 1</code>, so stale copies are neither expanded nor counted. That is why UCS's 24 is a count of real expansions.`,
            },
            {
              text: `Add the difference to the cell's cost and then expand it.`,
              correct: false,
              why: `Nothing is adjusted here. <code>cost[s]</code> already holds the smaller value, written on line 110 when the cheaper route was found.`,
            },
            {
              text: `Raise an exception, because a heap should never contain two entries for one cell.`,
              correct: false,
              why: `Duplicate entries are expected: line 112 pushes a new entry on every improvement, and heap entries cannot be edited in place.`,
            },
            {
              text: `Expand the entry but leave the counter alone.`,
              correct: false,
              why: `The <code>continue</code> abandons the iteration entirely — the neighbour loop and the goal test below it never run.`,
            },
          ],
          explain: `This is lazy deletion: instead of locating and editing a heap entry, the file allows duplicates and filters them on the way out. The classic UCS sketch omits the guard because it also omits the improvement check.`,
        },
      ],
    },

    {
      id: "s5",
      num: "05",
      title: "Heuristics and A*",
      video: {
        url: "https://www.youtube.com/watch?v=6TsL96NAZCo",
        label: "Video explainer · A* and heuristics",
      },
      goal:
        "Rank nodes by f(n) = g(n) + h(n) with an admissible h, and see why greedy's h alone is not enough.",
      exam: "Paper C · I.4 + II.2 + III.2 — meaning of g; h = 0 turns A* into UCS; compute f (10 marks)",
      slides: [
        { n: 10, cap: "Greedy: move toward the closest goal" },
        { n: 11, cap: "A*: combine past cost and future estimate" },
        { n: 12, cap: "A* core code" },
      ],
      flow: [
        { p: `A heuristic h(n) estimates the remaining cost from n to the goal. For a grid where moves are up, down, left and right, the standard choice is Manhattan distance, |r1-r2| + |c1-c2|, and it is implemented in the project at lines 116-117. It is simple, fast, easy to explain, and deliberately blind: it ignores walls and it ignores the extra costs on crowded cells.` },
        { slide: 10, cap: "Greedy: move toward the closest goal" },
        { p: `<b>Greedy</b> search sorts the frontier by h(n) alone. It therefore ignores everything already spent, which is why greedy may be fast but does not guarantee optimality. On this project's map greedy happens to return the optimal route with only 9 expansions — fewer than any other algorithm. That is luck, not a guarantee: h only knows the straight-line estimate, so a dead end that looks close is exactly the trap that adding g removes.` },
        { p: `<b>A*</b> adds the two terms: <b>f(n) = g(n) + h(n)</b>. g is what the route has already paid, h is what it still expects to pay. Because g is present, A* will not follow a cheap-looking cell into a cul-de-sac for ever; because h is present, it will not sweep the map evenly the way UCS does.` },
        { p: `<p><b>Three algorithms, three different things being ranked.</b> Keep this separate from the names, because it is what the exam actually tests:<ul><li><b>UCS</b> ranks by money spent — <code>g</code>, and that is a <b>fact</b>.</li><li><b>Greedy</b> ranks by money still to be spent — <code>h</code>, and that is a <b>guess</b>.</li><li><b>A*</b> ranks by the sum — <code>g + h</code>, <b>fact plus guess</b>.</li></ul>Drop <code>h</code> and A* becomes UCS; drop <code>g</code> and it becomes greedy. And neither term is "the cost": <code>g</code> is what has been paid, <code>h</code> is what you expect to pay, and the two only coincide with the truth at the goal, where <code>h = 0</code> and <code>g</code> is the real bill. (For completeness, BFS ranks by number of moves — it is UCS in a world where every step costs 1, which is why it prints 8 where UCS prints 13 on the same nine-cell path.)</p>` },
        { slide: 11, cap: "A*: combine past cost and future estimate" },
        { p: `The condition for optimality is that h must not overestimate the true remaining cost. That is an <b>admissible</b> heuristic. Manhattan satisfies it here, and the numbers prove it: h at the start is 8 (row distance 4 plus column distance 4), while the true cheapest cost is 13, and every edge costs at least 1, so Manhattan can never exceed the real remaining cost on this map. Lines 140-159 are the implementation; line 157 recomputes <code>f = ng + manhattan(ns, goal)</code> and line 158 pushes the triple.` },
        { p: `The measured gain is smaller than the description might suggest, and that is the honest lesson. A* expands 22 nodes against UCS's 24 — a saving of 2. It even expands one more node than BFS's 21. On a map where every route must pass through the same single corridor, a geometric heuristic cannot prune much: it has no idea that (1,3) is unavoidable, and it cannot see the +2 waiting on (3,4). A* buys optimality plus a small constant-factor saving here, not an order-of-magnitude one. The advice step 06 applies is the right way to read that: use A* when the heuristic is reliable; "reliable" is a property of the map, not of the algorithm.` },
        { slide: 12, cap: "A* core code" },
        { p: `Reading the triple on line 141 is a good exam habit. <code>(f, g, state)</code> is ordered so that the heap sorts by f first; g is the second key, so two entries with the same f are broken by the smaller accumulated cost; the cell tuple only matters if both are equal. And line 147, <code>if g != cost[s]: continue</code>, is the same stale-entry guard as in UCS, for the same reason.` },
      ],
      keypoints: [
        `<b>What each one ranks:</b> UCS by <code>g</code> (fact), greedy by <code>h</code> (guess), A* by <code>g + h</code> (fact + guess). Drop <code>h</code> and A* is UCS; drop <code>g</code> and it is greedy.`,
        `<b>Greedy uses h only</b>; A* uses g + h. Adding g is what removes the "looks close" trap.`,
        `<b>Admissible means never overestimating.</b> Here h(start) = 8 and the true cost is 13, so Manhattan is safe.`,
        `<b>Measured:</b> A* cost 13 with 22 expansions, UCS cost 13 with 24, greedy 13 with 9.`,
        `<b>Heap order is (f, g, cell)</b> — f decides, g breaks ties (line 141, line 158).`,
      ],
      pointer: {
        step: 8,
        tag: "Homework",
        title: "Chapter 2 · basic task 3 asks why these disagree",
        text: "A* 22 expansions, UCS 24, greedy 9 — the sheet wants the reason, not just the counts.",
      },
      code: {
        file: "ai_week2_search_csp_project.py",
        lines: "lines 140–159",
        lang: "python",
        src: `def astar(start, goal):
    pq = [(manhattan(start, goal), 0, start)]
    parent = {start: None}
    cost = {start: 0}
    expanded = 0
    while pq:
        _, g, s = heapq.heappop(pq)
        if g != cost[s]:
            continue
        expanded += 1
        if s == goal:
            return reconstruct(parent, goal), cost[goal], expanded
        for _, ns, step_cost in neighbors(s):
            ng = g + step_cost
            if ns not in cost or ng < cost[ns]:
                cost[ns] = ng
                parent[ns] = s
                f = ng + manhattan(ns, goal)
                heapq.heappush(pq, (f, ng, ns))
    return None, float("inf"), expanded`,
        note: `Compare with UCS on the previous section: the only additions are the heuristic in the first pushed tuple (line 141), the <code>f</code> on line 157, and pushing <code>f</code> first on line 158. <code>manhattan()</code> itself is lines 116-117.`,
      },
      questions: [
        {
          id: "w2.q8",
          tag: "Calculation",
          type: "numeric",
          marks: 2,
          prompt: `On the route the project returns, the cell (1,3) is reached with accumulated cost g = 7, and its Manhattan estimate to the goal (4,4) is h = 4. What is f for that cell?`,
          answer: 11,
          tol: 0,
          unit: "f",
          steps: [
            "g = 7: the cells entered so far cost 1, 1, 1 and then 4 for the crowded (1,3).",
            "h = |1 - 4| + |3 - 4| = 3 + 1 = 4",
            "f = g + h = 7 + 4 = 11",
          ],
          explain: `These are exactly the numbers in the class exercise on the f value (g = 7, h = 4, answer D = 11), and they occur at a real cell of the real map — the exercise is not invented. Note that (1,3) carries a surcharge of 3, which is why g is already 7 only four edges into the route.`,
        },
        {
          id: "w2.q9",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `"Because A* uses a heuristic, it returns an optimal route whatever heuristic you give it."`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `A heuristic that overestimates can pull the search toward an expensive route and away from the cheap one. Optimality is a property of h, not of the algorithm's name.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. The condition is h must not overestimate the true remaining cost — that is what admissible means. Only then is A* optimal.`,
            },
          ],
          explain: `On this map the condition holds: h at the start is 8 and the true cost is 13. The run confirms it, with A* returning the same cost 13 as UCS. A heuristic that ignored the surcharges and overestimated them instead would lose that guarantee.`,
        },
        {
          id: "w2.q10",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `A* pushes the tuple <code>(f, ng, ns)</code> and, on an improvement, pushes the same cell again. Why is f the first element?`,
          code: `                parent[ns] = s
                f = ng + manhattan(ns, goal)
                heapq.heappush(pq, (f, ng, ns))`,
          options: [
            {
              text: `Because the heap compares tuple elements in order, so the smallest f is popped first, and equal f values are broken by the smaller g.`,
              correct: true,
              why: `Correct. Python compares tuples left to right. Putting f first makes A*'s rule — expand the smallest f — literally the sort key, and g as second element breaks ties toward the cheaper route.`,
            },
            {
              text: `Because the heap sorts by cell coordinates first, which keeps the grid in reading order.`,
              correct: false,
              why: `The cell is the last element, so it is only consulted when f and g are both equal. It is a tie-breaker of last resort.`,
            },
            {
              text: `Because storing f avoids recomputing h when the node is popped.`,
              correct: false,
              why: `h is not recomputed at pop time either way; the pushed f is simply discarded on line 146 (<code>_, g, s = ...</code>) and the pop only reads g.`,
            },
            {
              text: `Because tuples of three elements are faster to compare than tuples of two.`,
              correct: false,
              why: `Size is not the reason. The order of the fields is what implements the expansion rule.`,
            },
          ],
          explain: `The same cell may sit in the heap several times with different f values. Line 147's guard throws away the obsolete copies, so a cell is expanded once at its best known cost — which is why A* still expands 22 nodes rather than growing without bound.`,
        },
      ],
    },

    {
      id: "s6",
      num: "06",
      title: "Which search strategy fits the task?",
      goal:
        "Choose a search strategy from the task's conditions — equal costs, differing costs, a reliable heuristic — instead of from memory.",
      exam: "Paper C · V.1(ii) — what UCS or A* uses to score a route, in one sentence (part of 10 marks)",
      slides: [
        { n: 13, cap: "Comparing the four search algorithms" },
        { n: 14, cap: "How to choose a search algorithm" },
      ],
      flow: [
        { p: `The comparison table the last four steps were building towards sorts the five algorithms by a single column — the frontier rule — and then reads off what that rule buys. BFS expands shallower nodes first and is optimal "Yes, if costs are equal"; DFS expands the newest first and is never optimal; UCS expands the lowest g(n) and is optimal "Yes"; greedy expands the lowest h(n) and is not; A* expands the lowest g(n)+h(n) and is optimal "Yes, if conditions hold". The third column turns each rule into the job it suits: fewest-step path, low memory with any solution, different costs, quickly approaching the goal, common optimal search.` },
        { slide: 13, cap: "Comparing the four search algorithms" },
        { p: `The same table rewrites as a decision list, in the order the questions usually arrive: are all step costs the same → consider BFS; do road costs differ → use UCS or A*; is there a reliable heuristic → prefer A*; do you need only one solution with little memory → consider DFS; are there extra constraints → move to CSP. The instruction is the point of the exercise: "Do not memorise answers; look at the task conditions", and this course "does not require mechanical memorization".` },
        { slide: 14, cap: "How to choose a search algorithm" },
        { p: `Run this map through that list and the choice is not a matter of taste. Step costs differ — line 23 makes (1,3) cost 4 to enter rather than 1 — so the first question already rules BFS out: its optimality is conditional on equal costs, and the run shows the consequence, an 8-step route that is not the 13-unit optimum. A reliable heuristic exists here (Manhattan distance, admissible on this map), so the third question points at A*, and the run agrees: cost 13 with 22 expansions against UCS's 24.` },
        { p: `The table also explains greedy without any new theory. Greedy sits in the "No" row, and this map shows why that row has to stay separate: greedy returns the optimal route with only 9 expansions, the smallest count of the five, yet nothing in its rule prevents a dead end. A lucky map is not a guarantee, and the optimality column is about guarantees.` },
        { p: `Two honest readings of the numbers. A* saves just 2 expansions over UCS here, so "common optimal search" is a claim about the guarantee, not a promise of a large saving: every route has to pass through (1,3), and a geometric heuristic cannot see that. And the last branch of that decision list is the door to the rest of the week — once the task adds a time window, a battery limit or two jobs that clash, no frontier rule helps, the problem has to be re-modelled as a CSP, which is the next step.` },
      ],
      keypoints: [
        `<b>One column decides everything:</b> the frontier rule. Optimality is a consequence of that rule, not a separate property to memorise.`,
        `<b>Ask about the costs first</b>: equal costs → BFS; costs differ → UCS or A*.`,
        `<b>Greedy's 9 expansions prove nothing.</b> It is in the "No" row; this map simply happens to reward a heuristic that points at the goal.`,
        `<b>Extra constraints end the search discussion</b> — the last branch re-models the task as a CSP (next step).`,
      ],
      questions: [
        {
          id: "w2.q2",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `"On this week's map every move costs 1, so the route with the fewest steps is always the cheapest route."`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `This would only hold if EXTRA_COST were empty, which is exactly the "Yes, if costs are equal" clause in the comparison table. Line 23 gives three cells extra cost, so step count and total cost come apart immediately.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. Each move has base 1, but line 51 adds the extra cost of the destination cell. The cheapest route costs 13 for 8 steps, and a 10-step route also costs 13 — so the cost question belongs before the algorithm question.`,
            },
          ],
          explain: `The base cost of 1 is only the first term. Running the file shows BFS printing 8 (steps) while UCS prints 13 (weighted cost) for the same nine-cell route — two different currencies, not a contradiction, and the reason BFS's optimality is conditional.`,
        },
      ],
    },

    {
      id: "s7",
      num: "07",
      title: "CSP: variables, domains, constraints",
      video: {
        url: "https://www.youtube.com/watch?v=_e64FiDWvqs",
        label: "Video explainer · constraint satisfaction",
      },
      goal:
        "Model time windows, capacity and conflicts as a CSP and trace backtracking with MRV to a schedule.",
      slides: [
        { n: 15, cap: "Beyond search: real tasks have constraints" },
        { n: 16, cap: "Three components of a CSP" },
        { n: 17, cap: "CSP example: schedule three delivery tasks" },
        { n: 18, cap: "Backtracking search: try, and back up if it fails" },
        { n: 19, cap: "MRV: handle the hardest variable first" },
        { n: 20, cap: "Constraint propagation narrows choices" },
        { n: 21, cap: "AC-3: keep binary constraints consistent" },
        { n: 22, cap: "CSP backtracking code" },
        { n: 23, cap: "Search problems vs CSPs" },
      ],
      flow: [
        { p: `A route is not yet a plan. Several questions survive after the path is found: can it arrive before 10:00, is the battery enough, are some roads forbidden, do two tasks conflict, is capacity exceeded. These are not questions about which way to walk, so no amount of frontier engineering answers them.` },
        { slide: 15, cap: "Beyond search: real tasks have constraints" },
        { p: `The second formalism is <b>CSP</b>: a problem of variables, domains and constraints.` },
        { slide: 16, cap: "Three components of a CSP" },
        { p: `Three delivery tasks make it concrete. Variables are lab, library and office. Domains are the available times: lab 09 or 10, library 09, 10 or 11, office 10 or 11. Constraints are: no two tasks at the same time, lab must be earlier than office, and every task must be scheduled. The project copies the example exactly into lines 163-168 — same three names, same slot lists, in the same order.` },
        { slide: 17, cap: "CSP example: schedule three delivery tasks" },
        { p: `The two constraints are not the same kind, and the file treats them differently. "No two tasks at the same time" is checked with <code>if value in assignment.values()</code> (line 173), which needs no knowledge of which variable is which. "Lab before office" needs a comparison between two specific variables, and because a variable may be assigned before or after its partner, the file checks it from both sides: lines 176-177 fire when office is assigned while lab exists, lines 178-179 fire when lab is assigned while office exists. A one-sided check would accept a bad schedule half the time.` },
        { p: `<b>Backtracking</b> is the search method for CSPs: pick an unassigned variable, try a value, check the constraints, recurse if it is consistent, and undo the assignment if the whole subtree fails. The one-line summary is exact — backtracking = DFS plus constraint checking — and the project's recursion on lines 189-202 is that sentence written out, with <code>del assignment[var]</code> on line 201 as the undo.` },
        { slide: 18, cap: "Backtracking search: try, and back up if it fails" },
        { p: `<b>MRV</b> chooses the variable with the fewest remaining values, on the theory that the most constrained variable should fail early. The project implements it in three lines, but note the tie: at the start lab has 2 values and office has 2, so the keys are equal. <code>min()</code> returns the first of the equal minima, and <code>TASKS</code> lists lab before office, so lab is chosen first — by list order, not by cleverness. That is honest behaviour, not a bug, but you should be able to say it.` },
        { slide: 19, cap: "MRV: handle the hardest variable first" },
        { p: `Propagation goes one step further than the project does: it removes values that become impossible after an assignment.` },
        { slide: 20, cap: "Constraint propagation narrows choices" },
        { p: `AC-3 keeps binary constraints arc-consistent by deleting values with no compatible partner.` },
        { slide: 21, cap: "AC-3: keep binary constraints consistent" },
        { p: `The file has neither: it checks consistency per assignment and stops there, which is the standard backtracking skeleton plus MRV. This is worth knowing for the exam, because a question that asks what the program does versus what propagation would add is testing exactly that gap.` },
        { slide: 22, cap: "CSP backtracking code" },
        { p: `Running the file gives <code>{'lab': '09:00', 'office': '10:00', 'library': '11:00'}</code>. MRV picks lab, 09:00 is consistent; then office, 10:00 is consistent and later than lab; then library, where 09:00 and 10:00 collide with assigned slots and 11:00 works. Five consistency checks, and the recursion never has to undo anything — the first value tried for each variable happens to be the right one. The distinction is the summary: search walks a state graph, CSP assigns values to variables; route problems feel like search, scheduling and assignment problems feel like CSP.` },
        { slide: 23, cap: "Search problems vs CSPs" },
      ],
      keypoints: [
        `<b>CSP = (Variables, Domains, Constraints)</b>, and the goal is an assignment, not a path.`,
        `<b>Backtracking = DFS + consistency check</b>, with undo on failure (line 201).`,
        `<b>MRV = fewest remaining values first</b>; in the file the lab/office tie is broken by TASKS order, so lab goes first.`,
        `<b>Propagation and AC-3 are covered but not in the file</b> — the program checks, it does not prune domains.`,
        `<b>Not on Paper C.</b> No question in the paper asks for variables, domains, constraints, backtracking or MRV; this half of the week is checked by the lab and by the quiz.`,
        `<b>Measured:</b> 5 consistency checks, no backtracking, schedule lab 09:00 / office 10:00 / library 11:00.`,
      ],
      pointer: {
        step: 8,
        tag: "Homework",
        title: "Chapter 2 · advanced tasks 2 to 4 start here",
        text: "Add a fourth variable and its slots, then decide whether the CSP can still find a schedule.",
      },
      code: {
        file: "ai_week2_search_csp_project.py",
        lines: "lines 171–202",
        lang: "python",
        src: `def consistent(var, value, assignment):
    # constraint 1: no two tasks share the same time slot
    if value in assignment.values():
        return False
    # constraint 2: lab must be before office
    if var == "office" and "lab" in assignment and assignment["lab"] >= value:
        return False
    if var == "lab" and "office" in assignment and value >= assignment["office"]:
        return False
    return True


def select_unassigned_variable(assignment):
    # MRV: choose the variable with the smallest remaining domain
    unassigned = [v for v in TASKS if v not in assignment]
    return min(unassigned, key=lambda v: len(DOMAINS[v]))


def backtracking_search(assignment=None):
    if assignment is None:
        assignment = {}
    if len(assignment) == len(TASKS):
        return assignment
    var = select_unassigned_variable(assignment)
    for value in DOMAINS[var]:
        if consistent(var, value, assignment):
            assignment[var] = value
            result = backtracking_search(assignment)
            if result is not None:
                return result
            del assignment[var]
    return None`,
        note: `The skeleton ends at the recursive call; the project adds <code>consistent()</code> with two constraints, checked from both sides so "lab before office" holds whichever variable is assigned first. Slots are compared as strings, which works because every slot is the fixed form HH:MM.`,
      },
      questions: [
        {
          id: "w2.q11",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `MRV should choose the variable with the fewest remaining values. At the empty assignment lab has 2 values and office has 2. Which variable does the file select first, and why?`,
          code: `TASKS = ["lab", "library", "office"]
DOMAINS = {
    "lab": ["09:00", "10:00"],
    "library": ["09:00", "10:00", "11:00"],
    "office": ["10:00", "11:00"],
}


def select_unassigned_variable(assignment):
    unassigned = [v for v in TASKS if v not in assignment]
    return min(unassigned, key=lambda v: len(DOMAINS[v]))`,
          options: [
            {
              text: `lab, because lab and office tie at 2 values and <code>min()</code> keeps the first of equal minima, which is the one listed first in TASKS.`,
              correct: true,
              why: `Correct. MRV only ranks by domain size here; the tie is resolved by list order. Verified by running: lab first, then office, then library.`,
            },
            {
              text: `office, because its slots are later in the day and therefore more constrained.`,
              correct: false,
              why: `Domain size is 2 for both. The <code>key</code> function looks at nothing but <code>len(DOMAINS[v])</code>.`,
            },
            {
              text: `library, because it has the largest domain and therefore the most freedom.`,
              correct: false,
              why: `That is the opposite of MRV. Library has 3 values, so it is chosen last — which is what happens.`,
            },
            {
              text: `It changes between runs, because <code>min()</code> over equal keys is random.`,
              correct: false,
              why: `<code>min()</code> is deterministic: it returns the first minimal element in iteration order, and <code>TASKS</code> fixes that order.`,
            },
          ],
          explain: `MRV is a ranking, not a tie-breaker. A stricter version would break ties by degree (how many constraints touch the variable); the file does not, and its results are still correct — just less general. The MRV worked example assumed lab has fewer options than library, which the domains do satisfy.`,
        },
        {
          id: "w2.q12",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Running the file, how many times is <code>consistent()</code> called before <code>backtracking_search()</code> returns the schedule?`,
          answer: 5,
          tol: 0,
          unit: "calls",
          steps: [
            "lab: 09:00 is consistent — 1 call, assignment becomes lab = 09:00.",
            "office: 10:00 is consistent and later than lab — 1 call, total 2.",
            "library: 09:00 collides, 10:00 collides, 11:00 is free — 3 calls, total 5.",
            "5 calls, and the recursion never backtracks.",
          ],
          explain: `The count is cross-checked by instrumenting the file. Zero backtracks means the first value of each domain succeeded — a consequence of MRV ordering plus a lucky domain, not a property that will hold for every CSP.`,
        },
        {
          id: "w2.q13",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `"Backtracking search is depth-first search plus a constraint check before each assignment."`,
          answer: true,
          options: [
            {
              text: "True",
              correct: true,
              why: `Correct. That is the standard one-line summary, and lines 189-202 are the recursion: one variable per level, <code>consistent()</code> as the filter, <code>del assignment[var]</code> as the undo.`,
            },
            {
              text: "False",
              correct: false,
              why: `The alternative readings are wrong: it is not breadth-first, and it is not blind enumeration, because every candidate value is tested before it is committed.`,
            },
          ],
          explain: `The difference from plain enumeration is the pruning: a value that violates a constraint is never assigned, so the whole subtree below it is never generated. Propagation and AC-3 extend that idea by shrinking domains instead of merely rejecting values.`,
        },
      ],
    },

    {
      id: "s8",
      num: "08",
      title: "Reading the lab output — and what the exam asks",
      goal:
        "Read the lab's paths, costs, expansion counts and schedule, and answer the exam's own question shapes from them.",
      exam: "Paper C · IV.2 — dict of (g, h) → scores and best, and why that node ranks first (5 marks)",
      slides: [
        { n: 25, cap: "Lab: route search + CSP program" },
        { n: 26, cap: "Class exercise 1: who will BFS expand first?" },
        { n: 27, cap: "Class exercise 2: the f value in A*" },
        { n: 28, cap: "Class exercise 3: search or CSP?" },
        { n: 31, cap: "Weekly summary" },
        { n: 33, cap: "Supporting code file notes" },
      ],
      flow: [
        { p: `The program is expected to print the campus map, the paths and costs of the five algorithms, the number of nodes each expanded, and the CSP schedule.` },
        { slide: 25, cap: "Lab: route search + CSP program" },
        { p: `Read that output carefully, because the <code>cost</code> column does not mean the same thing on every line. <code>print_path()</code> unpacks two-element results as (path, expanded) and three-element results as (path, cost, expanded). BFS and DFS return two elements, so their cost is computed as <code>len(path) - 1</code> — a step count. UCS, A* and greedy return three, so their cost is the weighted sum. That is why BFS prints 8 and UCS prints 13 for the identical nine-cell route: 8 steps, 13 units of cost. Neither line is wrong, and the exam will happily ask you to explain the difference.` },
        { p: `The run also settles a claim you might otherwise take on faith. Greedy returns the same optimal route with only 9 expansions — the best of the five — but greedy is still not optimal as a rule, and that verdict is right: this map just happens to reward a heuristic that points roughly at the goal. DFS expands only 12 and yet returns a 10-step route costing 15. Four numbers, three different lessons: expansions measure effort, cost measures quality, and neither implies the other.` },
        { p: `The first class exercise asks which nodes BFS adds in the first layer when the action order is right, down, left, up, and the printed answer is B — the right and down nodes. Run the project and the answer is confirmed on its own map: <code>neighbors((0, 0))</code> yields exactly two cells, down and right, because the left and up neighbours fall outside the grid. One caution: the project's <code>ACTIONS</code> dictionary is ordered up, down, left, right (lines 17-22), so the program produces down first, while the exercise assumes right first. The set of first-layer nodes is the same; only the printing order differs.` },
        { slide: 26, cap: "Class exercise 1: who will BFS expand first?" },
        { p: `The second class exercise is worth doing once by hand, because the same numbers appear on the real map: at cell (1,3) the accumulated cost is 7 and the Manhattan estimate is 4, so f = 11 — answer D.` },
        { slide: 27, cap: "Class exercise 2: the f value in A*" },
        { p: `The classification exercise is the other reliable exam shape: "find the shortest path" is search, "schedule three deliveries" is CSP, "lowest-cost route avoiding crowded roads" is search, "assign robot, route and time under constraints" is CSP.` },
        { slide: 28, cap: "Class exercise 3: search or CSP?" },
        { p: `Seven sentences compress the week. If you can rebuild each one with a line of code or a number from the run, you have the week: five components; BFS by layers and equal-cost steps; DFS deep and memory-light but not optimal; UCS by accumulated cost; greedy by h alone while A* uses g + h; CSP as variables, domains and constraints; and backtracking with MRV and propagation as the pruning toolkit.` },
        { slide: 31, cap: "Weekly summary" },
        { p: `The run command is <code>python3 ai_week2_search_csp_project.py</code>, and the output is reproduced in the code block below.` },
        { slide: 33, cap: "Supporting code file notes" },
      ],
      keypoints: [
        `<b>BFS's cost column is a step count, UCS's is a weighted cost</b> — <code>print_path()</code> unpacks two different tuple shapes.`,
        `<b>Expansions and quality are independent:</b> greedy 9 expansions and optimal, DFS 12 expansions but a cost of 15 against 13.`,
        `<b>Answer B is confirmed by the map,</b> but the project enumerates down before right because of the ACTIONS order.`,
        `<b>Exam method marks live in the middle lines:</b> the products, the g + h, the consistency check.`,
      ],
      code: {
        file: "expected output of ai_week2_search_csp_project.py",
        lines: "produced by python3 ai_week2_search_csp_project.py",
        lang: "text",
        src: `Campus map:
S..#..
.#....
...#..
.##...
...#G.
start: (0, 0) goal: (4, 4)
BFS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=8, expanded=21
DFS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (1, 5), (2, 5), (3, 5), (3, 4), (4, 4)], cost=10, expanded=12
Greedy : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=8, expanded=9
UCS    : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=13, expanded=24
A*     : path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)], cost=13, expanded=22
CSP schedule: {'lab': '09:00', 'office': '10:00', 'library': '11:00'}`,
        note: `BFS and greedy print 8 because <code>print_path()</code> computes <code>len(path) - 1</code> for two-element results; UCS and A* print 13 because they return the weighted cost. Same nine-cell route.`,
      },
      questions: [
        {
          id: "w2.q14",
          tag: "Exam skill",
          type: "mcq",
          marks: 2,
          prompt: `Your run prints BFS cost=8 and UCS cost=13 for the same nine-cell route. What should you conclude?`,
          options: [
            {
              text: `Nothing is wrong: <code>print_path()</code> reports a step count for BFS and a weighted cost for UCS. The route is identical, and 8 steps cost 13 because two cells carry a surcharge of 3 and 2.`,
              correct: true,
              why: `Correct. Two-element results are unpacked as (path, expanded) and cost becomes <code>len(path) - 1</code>; three-element results carry the real cost. 8 + 3 + 2 = 13.`,
            },
            {
              text: `BFS found a cheaper route, so UCS is malfunctioning.`,
              correct: false,
              why: `Both returned the same list of cells. There is no cheaper route: 13 is the minimum weighted cost on this map.`,
            },
            {
              text: `The route changed between the two calls, so the comparison is invalid.`,
              correct: false,
              why: `The path lists in the output are identical cell for cell.`,
            },
            {
              text: `UCS's 13 includes a penalty for expanding more nodes than BFS.`,
              correct: false,
              why: `Expansions are reported separately in their own column. Cost is a sum of step costs only.`,
            },
          ],
          explain: `In a written exam, state the currency before comparing: "BFS's 8 is a step count, UCS's 13 is a weighted cost." Then show 8 steps plus 3 for (1,3) plus 2 for (3,4). That sentence is usually worth as much as the arithmetic.`,
        },
      ],
    },

    {
      id: "s9",
      num: "09",
      title: "Chapter 2 homework — the professor's two task sheets",
      goal:
        "Do the Chapter 2 homework the way the sheet asks: run the project, record what BFS, UCS and A* return, explain why they differ, then change one input at a time — a cost, an obstacle, a new task variable — and read the new output against the old one.",
      exam: "Lab report · the same four observation shapes come back in Paper C's search questions",
      slides: [],
      flow: [
        { p: `Chapter 2 arrives as two sheets, and neither of them introduces new theory. The <b>basic</b> half is about reading a program you already have: run <code>ai_week2_search_csp_project.py</code>, record the paths and the expansion counts of BFS, UCS and A*, and explain why three algorithms on one map disagree. The <b>advanced</b> half is about editing it: add an obstacle, add a delivery-task variable, give that variable its time slots, and observe whether the CSP still finds a schedule.` },
        { p: `Both halves are graded on the same thing — whether the numbers in your report match a real run. So run it first, and keep the terminal open. This is the baseline the sheet expects you to write down:` },
        { p: `<ul class="plain">
          <li><b>BFS</b> — 9 cells, 8 steps, <code>expanded=21</code></li>
          <li><b>DFS</b> — 11 cells, 10 steps, <code>expanded=12</code></li>
          <li><b>Greedy</b> — 9 cells, <code>expanded=9</code>, and the <code>cost</code> column is a step count here</li>
          <li><b>UCS</b> — 9 cells, weighted <code>cost=13</code>, <code>expanded=24</code></li>
          <li><b>A*</b> — 9 cells, weighted <code>cost=13</code>, <code>expanded=22</code></li>
          <li><b>CSP</b> — <code>{'lab': '09:00', 'office': '10:00', 'library': '11:00'}</code></li>
        </ul>` },
        { p: `The right-hand column of this page carries those lines as they came out of a real run, on this step and on the four steps before it. Compare yours against them rather than against memory: the sheet's first two tasks are marked on whether the paths and the counts are right.` },
        { p: `The three edits the advanced sheet asks for touch three different lines of the file, and that separation is the point of the exercise. The cost table is line 23, one row of <code>GRID</code> is lines 7 to 13, and the CSP's variables and domains are lines 163 to 168. Change one at a time and re-run; change two and you can no longer say which edit produced which difference.` },
        { p: `Two of the results are worth predicting before you run them, because they are the two lessons hiding in the sheet. Adding cost to an ordinary cell does not necessarily raise the cheapest total — UCS and A* simply stop routing through that cell, and the total stays 13. Adding one obstacle either forces a detour or, if it is chosen badly, cuts the map in half: then every search prints <code>path=None</code> and the CSP is unaffected, which is the sharpest observation available in this file.` },
        { p: `The last observation is the one most reports get wrong. The schedule line has nothing to do with the map: <code>backtracking_search()</code> reads <code>TASKS</code> and <code>DOMAINS</code> and never touches <code>GRID</code>. An obstacle therefore cannot make the CSP infeasible. A domain can — give the new cafeteria task only <code>["09:00"]</code>, and the program prints <code>CSP schedule: None</code>.` },
      ],
      keypoints: [
        `<b>Baseline to memorise:</b> BFS 21, DFS 12, greedy 9, UCS 24, A* 22 expansions; BFS 8 steps; UCS and A* cost 13.`,
        `<b>Same nine cells, two currencies:</b> BFS's 8 is a step count, UCS's 13 is a weighted cost.`,
        `<b>Change one input at a time.</b> The search lines move when <code>GRID</code> or <code>EXTRA_COST</code> changes; the schedule line moves only when <code>TASKS</code> or <code>DOMAINS</code> changes.`,
        `<b>An obstacle cannot break the schedule</b>, and an over-tight domain is what actually prints <code>CSP schedule: None</code>.`,
        `<b>Every answer below is a real run</b>, including the edited variants — run them yourself before you trust them.`,
      ],
      questions: [
        {
          id: "w2.h1",
          tag: "Basic task 1",
          type: "mcq",
          marks: 2,
          prompt: `Task 1 of the basic sheet is just "run the file". You run <code>python3 ai_week2_search_csp_project.py</code> unchanged. Which set of expansion counts is the one it prints?`,
          options: [
            {
              text: `BFS 21, DFS 12, UCS 24, A* 22.`,
              correct: true,
              why: `Correct — that is the run, line for line. Greedy sits between them at 9. If your numbers differ, you edited the map or the cost table before running.`,
            },
            {
              text: `BFS 21, DFS 12, UCS 22, A* 24.`,
              correct: false,
              why: `UCS and A* are swapped. UCS expands more (24) because it has no heuristic to aim it; A* expands 22.`,
            },
            {
              text: `BFS 12, DFS 21, UCS 24, A* 22.`,
              correct: false,
              why: `BFS and DFS are swapped. BFS expands 21 — it sweeps whole layers — while DFS reaches the goal after 12.`,
            },
            {
              text: `All five algorithms expand 21, because the map is the same.`,
              correct: false,
              why: `Only BFS lands on 21. The expansion count is precisely where the algorithms differ; the map is identical for all five.`,
            },
          ],
          explain: `Every later task in the sheet is a comparison against this run, so it has to be your own terminal output, not a screenshot. The four numbers above are quoted in the code column from a real run of the unchanged file.`,
        },
        {
          id: "w2.h2",
          tag: "Basic task 2",
          type: "numeric",
          marks: 2,
          prompt: `Task 2 asks you to record the paths. The BFS line is <code>path=[(0, 0), (0, 1), (0, 2), (1, 2), (1, 3), (1, 4), (2, 4), (3, 4), (4, 4)]</code>. How many cells does that route contain, counting the start and the goal?`,
          answer: 9,
          tol: 0,
          unit: "cells",
          steps: [
            "Count the tuples: (0,0), (0,1), (0,2), (1,2), (1,3), (1,4), (2,4), (3,4), (4,4).",
            "Nine cells, so eight moves — which is why the BFS line prints cost=8.",
          ],
          explain: `Write the route and the move count separately in the report: nine cells, eight edges. <code>print_path()</code> computes <code>len(path) - 1</code> for BFS, so the printed 8 is the edge count. UCS and A* print the same nine cells but report 13, the weighted cost.`,
        },
        {
          id: "w2.h3",
          tag: "Basic task 2",
          type: "numeric",
          marks: 2,
          prompt: `Same task, the other column. How many nodes does <b>UCS</b> expand on the unchanged map?`,
          answer: 24,
          tol: 0,
          unit: "nodes",
          steps: [
            "The run prints: BFS 21, DFS 12, greedy 9, UCS 24, A* 22.",
            "UCS expands 24 — more than BFS — because it cannot stop at the first goal it touches.",
          ],
          explain: `The comparison the sheet is fishing for: A* expands 22, two fewer than UCS, because f = g + h orders the frontier with a guess about the remaining distance. Greedy expands only 9, and that number proves nothing about optimality — it is in the "No" row of the table.`,
        },
        {
          id: "w2.h4",
          tag: "Basic task 3",
          type: "mcq",
          marks: 3,
          prompt: `Task 3 is the one that earns the marks: explain why BFS, UCS and A* give different results on one map. Which explanation is correct?`,
          options: [
            {
              text: `They return the same nine cells, but the reported figures are not the same quantity: BFS reports 8 steps, UCS and A* report a weighted cost of 13, and the expansion counts differ because the frontier order differs — UCS settles cost with no guidance from h, A* adds h and saves two expansions.`,
              correct: true,
              why: `Correct, and it separates the two questions the sheet is testing: what the algorithm returns (route, currency, count) and why the order changed (the frontier rule).`,
            },
            {
              text: `BFS is wrong here, because the cheapest route costs 13 and BFS reports 8.`,
              correct: false,
              why: `BFS never computes a weighted cost. It returns two values, so <code>print_path()</code> reports <code>len(path) - 1</code>. The 8 is a step count, not a competing cost.`,
            },
            {
              text: `A* is faster only because it stops as soon as it touches the goal cell.`,
              correct: false,
              why: `UCS stops the same way — both test the goal when a node is popped. The saving comes from the order: f = g + h pulls the search toward the goal.`,
            },
            {
              text: `The three results differ between runs, so no fixed comparison is possible.`,
              correct: false,
              why: `All three are deterministic. The same file prints the same five lines every time until you change an input.`,
            },
          ],
          explain: `The strongest answer states the currency first, then the frontier rule, then the measured consequence: 8 steps versus 13 cost, and 24 expansions versus 22 because of h. That is the shape of the answer Paper C rewards, and it is also what the homework report is asking for.`,
        },
        {
          id: "w2.h5",
          tag: "Basic task 4",
          type: "mcq",
          marks: 2,
          prompt: `Task 4: increase the extra cost of one <i>ordinary</i> cell — add <code>(2, 4): 5</code> to <code>EXTRA_COST</code> on line 23 — and run again. What changes?`,
          code: `EXTRA_COST = {(1, 3): 3, (2, 2): 2, (3, 4): 2, (2, 4): 5}`,
          options: [
            {
              text: `UCS and A* stop routing through (2, 4): both detour through (1, 5), (2, 5), (3, 5), (4, 5), still cost 13, and expansions fall to 21 (UCS) and 20 (A*). BFS is unchanged — 8 steps, 21 expansions.`,
              correct: true,
              why: `Correct. The expensive cell is simply avoided; the +3 at (1, 3) is unavoidable, so the minimum stays 13. BFS ignores costs entirely, which is why its line does not move.`,
            },
            {
              text: `UCS's cost rises from 13 to 18, because the new surcharge is paid on the old route.`,
              correct: false,
              why: `UCS does not keep the old route. It searches again, finds the detour at the same total of 13, and pays no surcharge at (2, 4) at all.`,
            },
            {
              text: `Nothing changes anywhere, because (2, 4) is already on the cheapest route.`,
              correct: false,
              why: `The paths do change: UCS and A* leave the old route and go round through column 5. Their cost stays 13, but the route lists differ.`,
            },
            {
              text: `The CSP schedule changes too, because the map got more expensive.`,
              correct: false,
              why: `<code>TASKS</code> and <code>DOMAINS</code> never read the map or the cost table, so the schedule line is identical.`,
            },
          ],
          explain: `This is the lesson of the task: a cost edit changes <i>which</i> route is optimal without necessarily changing <i>how much</i> it costs. The run prints the detour for UCS and A*, and the same 13. If you picked a cell every route must cross, the total would have moved instead — try (1, 3) to see the difference.`,
        },
        {
          id: "w2.h6",
          tag: "Advanced task 1",
          type: "mcq",
          marks: 2,
          prompt: `Advanced task 1: add one obstacle. You change the third row of <code>GRID</code> from <code>"...#.."</code> to <code>"...##."</code>, blocking (2, 4). What does the run show?`,
          code: `GRID = [
    "S..#..",
    ".#....",
    "...##.",
    ".##...",
    "...#G.",
]`,
          options: [
            {
              text: `Every search detours down the right-hand column: BFS needs 10 steps and 22 expansions, UCS still costs 13 with 21 expansions, A* 13 with 20 — and the schedule is untouched.`,
              correct: true,
              why: `Correct. The old route ran through (2, 4), so it is gone; the replacement goes (1, 4), (1, 5), (2, 5), (3, 5), (4, 5), (4, 4). Ten steps, but still 13, because the surcharge at (3, 4) is no longer paid.`,
            },
            {
              text: `The searches fail, because their previous best route is now blocked.`,
              correct: false,
              why: `Each search starts from scratch; nothing is cached between runs. Failure only happens when the obstacle <i>disconnects</i> start from goal — blocking (1, 4) instead of (2, 4) does exactly that, and prints <code>path=None</code> for all five.`,
            },
            {
              text: `UCS's cost rises to 15, because the route is two steps longer.`,
              correct: false,
              why: `Ten steps at base cost 1 plus the unavoidable +3 at (1, 3) is 13. The longer route skips the +2 at (3, 4), which is why the total does not move.`,
            },
            {
              text: `The CSP schedule becomes infeasible.`,
              correct: false,
              why: `The schedule does not read the grid. It prints the same three assignments as before.`,
            },
          ],
          explain: `Adding an obstacle tests whether you understand that search re-runs from the start. Whether the map stays solvable depends on the obstacle, not on the algorithm: block (2, 4) and every route detours; block (1, 4) and the left half is cut off, so BFS prints <code>path=None</code>, UCS and A* print <code>cost=inf</code>, all with 13 expansions.`,
        },
        {
          id: "w2.h7",
          tag: "Advanced tasks 2-3",
          type: "mcq",
          marks: 2,
          prompt: `Tasks 2 and 3: add a delivery-task variable and set its time slots. You append <code>"cafeteria"</code> to <code>TASKS</code> and give it <code>["09:00", "11:00", "12:00"]</code>. What does the schedule line become?`,
          code: `TASKS = ["lab", "library", "office", "cafeteria"]
DOMAINS = {
    "lab": ["09:00", "10:00"],
    "library": ["09:00", "10:00", "11:00"],
    "office": ["10:00", "11:00"],
    "cafeteria": ["09:00", "11:00", "12:00"],
}`,
          options: [
            {
              text: `<code>{'lab': '09:00', 'office': '10:00', 'library': '11:00', 'cafeteria': '12:00'}</code> — the new variable is assigned last, and 12:00 is its only free slot.`,
              correct: true,
              why: `Correct. MRV still ranks lab and office first (2 values each, tie broken by TASKS order), then library and cafeteria (3 each, library listed first). By the time cafeteria is assigned, 09:00 and 11:00 are taken, so 12:00 is the first consistent value.`,
            },
            {
              text: `<code>{'cafeteria': '09:00', 'lab': '10:00', 'office': '11:00', 'library': '...'}</code> — the newest variable goes first.`,
              correct: false,
              why: `MRV ranks by domain size, not by recency. Cafeteria has three values, so it is one of the last variables chosen, and 09:00 is already occupied by lab.`,
            },
            {
              text: `<code>None</code> — four tasks cannot fit in three usable slots.`,
              correct: false,
              why: `There are four distinct slots across 09:00 to 12:00. The printout is a full assignment, not None.`,
            },
            {
              text: `A <code>ValueError</code>, because all domains must have the same length.`,
              correct: false,
              why: `Nothing in the file requires equal domain sizes; MRV works precisely because domains differ. Only an empty unassigned list would break the call to <code>min()</code>.`,
            },
          ],
          explain: `Adding a variable is the clean way to see MRV work: the new task has the largest domain, so it waits, and the assignment order is read straight off the domain sizes and the TASKS list. The sheet wants that ordering stated, not just the final dictionary.`,
        },
        {
          id: "w2.h8",
          tag: "Advanced task 4",
          type: "mcq",
          marks: 3,
          prompt: `Task 4: observe whether the CSP can still find a solution — after the new obstacle and the new variable. What is the correct observation?`,
          options: [
            {
              text: `Yes, and the obstacle was never able to affect it: <code>backtracking_search()</code> reads <code>TASKS</code> and <code>DOMAINS</code> only. What does make it fail is a domain: cafeteria with just <code>["09:00"]</code> prints <code>CSP schedule: None</code>.`,
              correct: true,
              why: `Correct. Map edits change the five search lines and nothing else. Tighten the domains — one slot that collides with lab, or office restricted to 09:00 — and the search really does return None.`,
            },
            {
              text: `No: the new obstacle blocks the route, so no schedule is possible.`,
              correct: false,
              why: `The schedule has no notion of routes or cells. Blocking a cell changes the search lines; the schedule line stays the same.`,
            },
            {
              text: `Yes, but only because backtracking now has to undo assignments.`,
              correct: false,
              why: `This variant still assigns every variable on its first consistent value, so there is nothing to undo. A failing domain is what forces the undo path.`,
            },
            {
              text: `The program crashes: adding a fourth task causes an index error in <code>select_unassigned_variable()</code>.`,
              correct: false,
              why: `The selection is a list comprehension over <code>TASKS</code> plus <code>min()</code>; it works for any number of variables as long as the domains are non-empty.`,
            },
          ],
          explain: `This is the honest conclusion to write in the report: the two halves of the file are independent. The search half is infeasible when the map disconnects (<code>path=None</code>), the CSP half is infeasible when the domains leave no consistent value (<code>CSP schedule: None</code>), and neither condition can cause the other.`,
        },
      ],
    },
  ],
};
