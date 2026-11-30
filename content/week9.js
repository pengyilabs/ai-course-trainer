/* Week 9 — CampusAI V6 prototype: the whole course in one running system.
   All slide images come from the professor's own CampusAI V6 masterclass deck (65 pages).
   All code is quoted from Chapter 9/CampusAI_V6, with line numbers; trace figures come
   from trace_v6.json and from a re-run of mission_v6.run(seed=5). */

window.WEEK9 = {
  id: "week9",
  n: 9,
  title: "CampusAI V6 prototype",
  date: "",
  tagline:
    "Weeks 1 to 8 each built one method. This week those methods run inside a single system, in a fixed order, and you have to say what each one hands to the next.",
  chips: ["65 professor slides", "8 steps", "16 checks", "Full prototype"],
  objectives: [
    "The mission &amp; system roles (10 min) — one scenario, one executable planner, and several supporting AI methods.",
    "Assign and plan (25 min) — NLP, the full workflow; CSP · Minimax · space-time A*.",
    "Respond to a pedestrian (15 min) — Bayes · obstacle update · replanning.",
    "Predict and learn (25 min) — neural network · MDP · Q-learning.",
    "Move and estimate (20 min) — P-control · Kalman filter.",
    "Test understanding (15 min) — parameter lab · review · exit ticket.",
  ],
  sections: [
    {
      id: "s1",
      num: "01",
      title: "One mission, many algorithms",
      goal:
        "Trace one delivery request through the pipeline — understand the request, assign tasks, select a planning priority, compute safe paths — and say which of those modules is advisory in V6 (slides 2, 6 and 7).",
      exam:
        `Paper C · V.1 (20 marks, integrated) — the solid chain on slide 7 is what you write per method: how it evaluates a candidate action, and the information it uses`,
      slides: [
        { n: 1, cap: "Learn AI Through One Campus Delivery" },
        { n: 2, cap: "Teaching Roadmap | 110-Minute Class" },
        { n: 3, cap: "Our Mission" },
        { n: 4, cap: "Map, Start Points, and Goals" },
        { n: 5, cap: "See the Outcome First" },
        { n: 6, cap: "The End-to-End AI Pipeline" },
        { n: 7, cap: "System Architecture | What Actually Drives the Route?" },
      ],
      flow: [
        { p: `The deck opens on its title page: CampusAI V6, a 110-minute English masterclass, with the learning goal on it — explain what each algorithm does and how its output affects the next step.` },
        { slide: 1, cap: "Learn AI Through One Campus Delivery" },
        { p: `Slide 2 is the roadmap: one scenario, one executable planner, and several supporting AI methods, in six blocks from the mission and system roles through to the parameter lab and exit ticket.` },
        { slide: 2, cap: "Teaching Roadmap | 110-Minute Class" },
        { p: `The mission is one sentence: deliver textbooks from the library to Engineering Building, Room 202. <b>D</b> is the delivery robot, <b>S</b> is the support robot, and both share a map with possible pedestrians.` },
        { slide: 3, cap: "Our Mission" },
        { p: `On the map, dark gray is a blocked cell, blue D and orange S are the start points, G marks where each robot must arrive (slides 3 and 4).` },
        { slide: 4, cap: "Map, Start Points, and Goals" },
        { p: `The deck shows the outcome before the theory. With simulation seed 5 the delivery succeeds after <b>16 joint simulation steps</b>; a pedestrian is detected at step 4, the system replans once, and both robots reach their goals (slide 5). All the numbers in this week have to be consistent with that one run — and the deck states its own rule on slide 2: measured V6 outputs are not the illustrative values used for hand calculations.` },
        { slide: 5, cap: "See the Outcome First" },
        { p: `Slide 6 gives the pipeline in one line: understand the request, assign tasks, select a planning priority, compute safe paths — then, during execution, sense obstacles and replan. Time prediction, learned policies and localization "offer additional information".` },
        { slide: 6, cap: "The End-to-End AI Pipeline" },
        { p: `Slide 7 is the slide to memorise, because it draws the difference between <b>control</b> and <b>advice</b>. The solid chain is NLP parse task, then CSP validate jobs, then Minimax choose priority, then space-time A* safe route, then control move robot. Two side arrows feed it: sensors to a Bayesian update, and a blocked cell to replanning. Everything else is listed on that slide as "advisory / display only in V6": neural-network travel time, MDP / Q-learning suggestions, and the Kalman estimated position.` },
        { slide: 7, cap: "System Architecture | What Actually Drives the Route?" },
      ],
      keypoints: [
        `<b>One scenario, one executable planner.</b> The deck's subtitle is explicit: several supporting AI methods feed a single route.`,
        `<b>Authority vs advisory.</b> Only space-time A*, the Bayes-to-replan path and control change what the robot does; NN, MDP, Q-learning and Kalman are logged.`,
        `<b>Seed 5 is the reference run:</b> 16 steps, one pedestrian alarm pair at step 4, one replan, success.`,
      ],
      questions: [
        {
          id: "w9.q1",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `Which group of V6 outputs does slide 7 label as <b>advisory or display only</b>?`,
          options: [
            {
              text: `The neural-network travel time, the MDP / Q-learning action suggestions, and the Kalman estimated position.`,
              correct: true,
              why: `Correct. That is exactly the grey note on slide 7: these are computed and shown, but the route is not steered by them.`,
            },
            {
              text: `The space-time A* route and the proportional-control velocity command.`,
              correct: false,
              why: `Those two are in the solid operational chain: they produce and execute motion.`,
            },
            {
              text: `The CSP agenda and the Minimax planning order.`,
              correct: false,
              why: `They sit on the solid chain before A*. Their outputs are logged, but they are part of the decision path the deck teaches, not the advisory list.`,
            },
            {
              text: `The Bayesian blocked-cell update and the replanning trigger.`,
              correct: false,
              why: `The deck draws "sensors to Bayesian update" and "blocked cell to replan" as operational arrows, not as advisory output.`,
            },
          ],
          explain: `Slide 7 separates the solid dependency chain from advice. The exam-safe sentence is: "In V6 the time-space path remains the safety authority; NN, MDP/Q and Kalman supply additional information." The prototype says the same in its educational_limitations field.`,
        },
      ],
    },

    {
      id: "s2",
      num: "02",
      title: "Language and scheduling: NLP, then CSP",
      goal:
        "Explain how nlp() turns the request sentence into a structured task and how CSP assigns pickup, dropoff and escort to (robot, slot) by backtracking (slides 8–14).",
      slides: [
        { n: 8, cap: "NLP | From Language to Task" },
        { n: 9, cap: "NLP | A Structured Task" },
        { n: 10, cap: "CSP | Who Does What, and When?" },
        { n: 11, cap: "CSP | Backtracking, Step by Step" },
        { n: 12, cap: "Constraints Prune the Search Tree" },
        { n: 13, cap: "CSP | What Happens to Its Output?" },
        { n: 14, cap: "CSP: Follow One Candidate Assignment" },
      ],
      flow: [
        { p: `The request is a sentence. <code>nlp()</code> turns it into a task using simple rules, "not a language model" (slide 8).` },
        { slide: 8, cap: "NLP | From Language to Task" },
        { p: `Slide 9 shows the result in English: <code>Task(item="textbooks", pickup="library", dropoff="engineering", deadline=30)</code>, with LIB and ENG defining the map coordinates.` },
        { slide: 9, cap: "NLP | A Structured Task" },
        { p: `In the prototype the sentence is Chinese — mission_v6.py line 21 calls <code>nlp</code> with the library-and-engineering sentence — and the regex in ai_algorithms.py line 33 only matches that phrasing, so the stored fields are Chinese words. Same structure, different strings: the English on the slide is a translation of what the code returns.` },
        { p: `The task then goes to CSP. There are three jobs — pickup, dropoff, escort — each a variable over (robot, slot) with robots D, S and slots 0 to 4. Pickup must precede dropoff and both must belong to D; S performs the escort. Slide 10 gives one feasible schedule: D picks up in slot 0 and delivers in slot 1, S escorts in slot 0.` },
        { slide: 10, cap: "CSP | Who Does What, and When?" },
        { p: `Slide 11 is the algorithm: assign pickup = (D, 0), test a later D slot for dropoff, assign escort to S; if a constraint fails, undo the latest choice and try another candidate.` },
        { slide: 11, cap: "CSP | Backtracking, Step by Step" },
        { p: `Slide 12 draws the pruning — dropoff = (S, 1) is rejected because pickup and dropoff need the same robot, dropoff = (D, 1) survives because it is the same robot in a later slot.` },
        { slide: 12, cap: "Constraints Prune the Search Tree" },
        { p: `Slide 13 is the honest part. The output <code>{pickup:(D,0), dropoff:(D,1), escort:(S,0)}</code> "is logged"; the route planner still uses fixed STARTS and GOALS, so the slots do not yet constrain physical execution.` },
        { slide: 13, cap: "CSP | What Happens to Its Output?" },
        { p: `Slide 14 repeats it: slots are logical task assignments, not physical arrival times. In the trace the agenda is <code>{dropoff: [D,1], pickup: [D,0], escort: [S,0]}</code> and the solver statistics are 4 nodes expanded with 0 backtracks.` },
        { slide: 14, cap: "CSP: Follow One Candidate Assignment" },
      ],
      keypoints: [
        `<b>NLP is a parser here, not a model.</b> One sentence pattern, one place dictionary, one <code>Task</code> object out.`,
        `<b>CSP output = a valid assignment,</b> not a schedule in seconds. Slots 0 and 1 are logical.`,
        `<b>Logged, not wired.</b> Changing the agenda does not move the V6 route; the planner still reads STARTS and GOALS.`,
      ],
      code: {
        file: "advanced_algorithms.py",
        lines: "lines 32–46",
        lang: "python",
        src: `def allocate_slots(robot_names, tasks, times):
    """CSP assign all named tasks to (robot, slot); no robot can do two tasks in same slot.
    'pickup' must happen before 'dropoff'. The support task must be at different slot from pickup.
    """
    variables=list(tasks)
    ds={task:[(r,t) for r in robot_names for t in times] for task in variables}
    cons=[]
    for i,a in enumerate(variables):
        for b in variables[i+1:]:
            cons.append(((a,b),lambda x,y: x!=y))
    if 'pickup' in variables and 'dropoff' in variables:
        cons.append((('pickup','dropoff'), lambda a,b:a[0]==b[0] and a[1]<b[1]))
    if 'escort' in variables and 'pickup' in variables:
        cons.append((('escort','pickup'),lambda a,b:a[0]!=b[0]))
    return csp_solve(variables,ds,cons)`,
        note: `Line 34 in the docstring says the support task must be at a <i>different slot</i>, but line 45 enforces a different <i>robot</i> (<code>a[0]!=b[0]</code>). The code is what runs, so escort is forced onto the other robot. The pairwise <code>x!=y</code> constraint on lines 41–42 also stops any two tasks sharing one (robot, slot).`,
      },
      questions: [
        {
          id: "w9.q2",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `In advanced_algorithms.py, which constraint actually keeps <b>escort</b> away from <b>pickup</b>?`,
          options: [
            {
              text: `Line 45, <code>lambda a,b:a[0]!=b[0]</code>: it compares the robot name, so escort must go to the other robot.`,
              correct: true,
              why: `Correct. Index 0 of a (robot, slot) pair is the robot, so this constraint is about identity, not time.`,
            },
            {
              text: `Line 43, <code>lambda a,b:a[0]==b[0] and a[1]<b[1]</code>: it forces escort to come before pickup in time.`,
              correct: false,
              why: `Line 43 is the pickup-before-dropoff constraint, on the same robot with an earlier slot. It says nothing about escort.`,
            },
            {
              text: `Lines 41–42, <code>x!=y</code>: it forbids pickup and escort sharing any (robot, slot) pair.`,
              correct: false,
              why: `That pairwise constraint only forbids <i>identical</i> pairs — escort=(S,0) and pickup=(D,0) are different pairs, so it would allow the same slot on different robots.`,
            },
            {
              text: `The MRV heuristic inside <code>csp_solve</code> picks the smallest domain first, which happens to avoid the clash.`,
              correct: false,
              why: `MRV changes search order, not legality. Constraints decide what a solution is.`,
            },
          ],
          explain: `Read the lambda, not the docstring: <code>a[0]</code> is the robot and <code>a[1]</code> is the slot. This is why the run returns escort=(S,0) with pickup=(D,0) — the same slot is fine, the same robot is not.`,
        },
        {
          id: "w9.q3",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `What does V6 actually do with the CSP agenda it computes?`,
          options: [
            {
              text: `It confirms the assignment is feasible and logs it; the route planner still starts from fixed STARTS and GOALS, so the slots do not constrain motion yet.`,
              correct: true,
              why: `Correct, and it is stated twice: slide 13 ("the schedule confirms feasibility and is logged") and slide 14 ("not physical arrival times").`,
            },
            {
              text: `It sets each robot's arrival time in seconds, which A* then obeys.`,
              correct: false,
              why: `The deck explicitly denies this: slots are logical assignments, not physical arrival times.`,
            },
            {
              text: `It decides which robot plans first.`,
              correct: false,
              why: `That is the Minimax module's job, on the next slides.`,
            },
            {
              text: `It permanently blocks the support robot's start cell.`,
              correct: false,
              why: `Nothing in the agenda blocks cells; blocking comes from the Bayesian obstacle update.`,
            },
          ],
          explain: `This is the week's first "logged, not wired" example. Slide 61 asks the follow-up question directly: why does changing the CSP schedule not automatically change the V6 path? Because the path planner never reads it.`,
        },
      ],
    },

    {
      id: "s3",
      num: "03",
      title: "Who plans first, and where can each robot be",
      goal:
        "Explain how Minimax turns congestion costs into a planning order, and how space-time A* uses that order to find a route that avoids same-cell and edge-swap conflicts (slides 15–23).",
      exam:
        `Paper C · V.1(ii)–(iii) — UCS or A* scores a route by g and h, Minimax scores a choice by its worst case (part of the 20-mark integrated question)`,
      slides: [
        { n: 15, cap: "Minimax | Which Robot Plans First?" },
        { n: 16, cap: "Minimax | Work Through the Numbers" },
        { n: 17, cap: "Choose the Smaller Worst Case" },
        { n: 18, cap: "Minimax: From Cost Table to Priority" },
        { n: 19, cap: "A* | Finding a Route" },
        { n: 20, cap: "A* | Calculate g, h, and f" },
        { n: 21, cap: "Space-Time A* | Avoid Collisions" },
        { n: 22, cap: "Space-Time A* | Same Cell vs. Edge Swap" },
        { n: 23, cap: "Space-Time A*: Read a Conflict Table" },
      ],
      flow: [
        { p: `Two robots cannot plan into the same corridor blindly, so someone must go first. Minimax treats that as a small adversarial game: the scheduler picks the priority, and the "disturbance" picks mild or severe congestion (slide 15).` },
        { slide: 15, cap: "Minimax | Which Robot Plans First?" },
        { p: `If D is prioritized the worst case is <b>21</b>; if S is prioritized it is <b>23</b>. Minimise the worst case: min(21, 23) = 21, so D plans first (slides 15 and 16).` },
        { slide: 16, cap: "Minimax | Work Through the Numbers" },
        { p: `Slide 17 draws those two rows: worst case 21 against worst case 23, with the decision line min(21, 23) = 21 — prioritize D in the space-time planner.` },
        { slide: 17, cap: "Choose the Smaller Worst Case" },
        { p: `Slide 18 names the consequence precisely: the output is a planning <i>order</i>, not a collision-avoidance manoeuvre. D plans first, "reserve its space-time cells before planning S". That sentence is the whole handoff from Minimax to A*.` },
        { slide: 18, cap: "Minimax: From Cost Table to Priority" },
        { p: `A* comes next. Each traversable grid cell is a state and candidates are ranked by <code>f(n) = g(n) + h(n)</code>, with g the cost so far and h the estimate of the remaining cost (slide 19).` },
        { slide: 19, cap: "A* | Finding a Route" },
        { p: `Slide 20 works one node: D starts at (0,0), aims for (7,9) and has reached (1,0) after one move, so g = 1, the Manhattan heuristic is |7−1| + |9−0| = 15, and f = 16.` },
        { slide: 20, cap: "A* | Calculate g, h, and f" },
        { p: `A position-only route is not enough when two robots move at once (slide 21). Space-time A* makes the state <code>(row, column, time)</code>, forbids two robots occupying the same cell at the same time, forbids swapping cells head-on, and allows waiting.` },
        { slide: 21, cap: "Space-Time A* | Avoid Collisions" },
        { p: `Slide 22 draws both failures: the same-cell case and the opposite-direction edge swap.` },
        { slide: 22, cap: "Space-Time A* | Same Cell vs. Edge Swap" },
        { p: `Slide 23 reads them off a table: at time t D is at X and S at Y, which is fine; at t+1 D is at Y and S at X, which is an edge swap and is rejected. A safe planner forbids same-cell occupancy <i>and</i> opposite-direction edge swaps.` },
        { slide: 23, cap: "Space-Time A*: Read a Conflict Table" },
      ],
      keypoints: [
        `<b>Minimax here is a 2×2 game,</b> not a full traffic simulation: two priorities against two congestion levels.`,
        `<b>Its output is an order.</b> "D first" means D reserves space-time cells first; it is not a physical avoidance move.`,
        `<b>Space-time A* searches (cell, time).</b> Waiting is a legal action, which is what makes a detour sometimes cheaper than a squeeze.`,
      ],
      code: {
        file: "advanced_algorithms.py",
        lines: "lines 49–58",
        lang: "python",
        src: `def minimax_priority(cost_first, cost_second):
    """Finite zero-sum game: scheduler MAX chooses first mover (D or S);
    disturbance MIN chooses mild/severe congestion. Utilities are negative total delay.
    Cost arrays: {first_robot: {scenario: delay}}.
    """
    tree={who:{scenario:-float(delay) for scenario,delay in outcomes.items()}
          for who,outcomes in {'D':cost_first,'S':cost_second}.items()}
    worst={who:min(outcomes.items(),key=lambda x:x[1]) for who,outcomes in tree.items()}
    priority=max(worst,key=lambda r:(worst[r][1],r=='D'))
    return priority,{'tree':tree,'worst_case':worst,'value':worst[priority][1]}`,
        note: `The code stores utilities as <b>negative</b> delay (line 54), which turns "minimise the worst case" into "maximise the worst utility". With the deck's table the trace records worst_case D = −21.0, S = −23.0 and value = −21.0, plus game_priority = "D". Same decision, sign flipped.`,
      },
      questions: [
        {
          id: "w9.q4",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Using the deck's table — D-first: mild 11, severe 21; S-first: mild 14, severe 23 — what is the <b>worst-case cost</b> of the priority that wins?`,
          answer: 21,
          tol: 0.5,
          unit: "delay",
          steps: [
            "D-first worst case: max(11, 21) = 21",
            "S-first worst case: max(14, 23) = 23",
            "min(21, 23) = 21, so D plans first",
          ],
          explain: `Minimax takes the max inside each option and the min across options. Show both rows: the marks are in the two max values, not in the final min. The code reports the same decision with utilities negated, so its value prints as −21.0.`,
        },
        {
          id: "w9.q5",
          tag: "Calculation",
          type: "numeric",
          marks: 2,
          prompt: `Slide 20: D starts at (0,0), aims for (7,9), and has reached (1,0) after one move. Compute <code>f</code> for that node, using g = 1 and the Manhattan heuristic.`,
          answer: 16,
          tol: 0.01,
          unit: "f",
          steps: [
            "h = |7 − 1| + |9 − 0| = 6 + 9 = 15",
            "f = g + h = 1 + 15 = 16",
          ],
          explain: `Manhattan heuristic is the sum of absolute row and column differences; diagonal moves do not exist on this grid. Note the heuristic uses the goal coordinates, not the start.`,
        },
        {
          id: "w9.q6",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `"Forbidding two robots from being in the same cell at the same time is enough; a head-on swap between two different cells is always safe."`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `Slide 22 shows the swap case explicitly: at t, D is at A and S at B; at t+1, D is at B and S at A. No cell repeats at the same time, yet the robots pass through each other.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. A safe planner rejects same-cell occupancy <i>and</i> opposite-direction edge swaps (slides 22 and 23), and it may insert WAIT instead.`,
            },
          ],
          explain: `Two separately safe paths can still collide. The prototype enforces both rules: temporal_astar skips a next cell equal to the other robot's reservation and a cell that is a reverse swap, and plan_two_robots asserts vertex and swap consistency on the padded routes.`,
        },
      ],
    },

    {
      id: "s4",
      num: "04",
      title: "A pedestrian appears: Bayes turns two alarms into one detour",
      goal:
        "Explain how two sensor alarms raise the occupancy posterior, block D's next cell, and make the planner rerun so the move changes from (5,0) to (4,1) (slides 25–29).",
      exam:
        `Paper C · V.1(iv) — the posterior from Bayes, then expected utility over candidate routes; and why a belief alone cannot deliver a collision-free route`,
      slides: [
        { n: 25, cap: "A Pedestrian Changes the Plan" },
        { n: 26, cap: "Bayes | The First Alarm" },
        { n: 27, cap: "Bayes | The Second Alarm" },
        { n: 28, cap: "See the Action Change" },
        { n: 29, cap: "Bayesian Update: Two Alarms to One Detour" },
      ],
      flow: [
        { p: `At step 4, D is scheduled to enter cell (5,0) and its sensor reports an obstacle — twice. Alarms can be false positives, so the system does not simply stop; it updates the probability that the cell is occupied (slide 25).` },
        { slide: 25, cap: "A Pedestrian Changes the Plan" },
        { p: `The first alarm: prior P(occupied) = 0.20, sensitivity 0.85, false-alarm rate 0.15, so P(occupied | alarm) = (0.85 × 0.20) / (0.85 × 0.20 + 0.15 × 0.80) = <b>0.586</b> (slide 26).` },
        { slide: 26, cap: "Bayes | The First Alarm" },
        { p: `The second alarm uses 0.586 as the new prior and the same likelihoods, giving about <b>0.889</b>, which is above the 0.70 safety threshold, so grid cell (5,0) is marked blocked (slide 27).` },
        { slide: 27, cap: "Bayes | The Second Alarm" },
        { p: `Then the action changes. D is at (4,0); the original plan said (5,0); after the block the new move is (4,1). Slide 28 draws the red cross on the newly blocked cell and the green NEW detour.` },
        { slide: 28, cap: "See the Action Change" },
        { p: `Slide 29 collects the whole chain: prior and sensor model, sequential evidence, threshold, action, replan. Its footnote matters: the two alarms are assumed conditionally independent given occupancy.` },
        { slide: 29, cap: "Bayesian Update: Two Alarms to One Detour" },
        { p: `The prototype implements exactly this order. mission_v6.py samples two readings, feeds them one at a time through <code>bayes</code>, compares the posterior with the threshold, adds the cell to the wall set, recomputes the MDP and Q policies on the new map, replans both routes and increments the replan counter. In trace_v6.json the step-4 event carries cell [5,0], measurements [true, true], posterior 0.88923, actual true — and that same tick already shows D's waypoint as [4,1].` },
      ],
      keypoints: [
        `<b>Two alarms, one posterior, one threshold.</b> 0.586 is not enough; 0.889 is, because the threshold is 0.70.`,
        `<b>Sequential Bayes:</b> the posterior becomes the next prior. Do not average the two alarms.`,
        `<b>Belief changes the map,</b> and the map change is what forces the replan — not the alarm itself.`,
      ],
      code: {
        file: "mission_v6.py",
        lines: "lines 43–60",
        lang: "python",
        src: `        if t==pedestrian_tick and not observed:
            observed=True
            cell=desired['D']
            readings=[rng.random()<(sensitivity if hazard else false_alarm) for _ in range(2)]
            posterior=prior
            for sample in readings:posterior=bayes(posterior,sample,sensitivity,false_alarm)
            observation={'cell':cell,'measurements':readings,'posterior':round(posterior,5),'actual':hazard}
            if posterior>=threshold:
                walls.add(cell)
                if not open_cell(STARTS['D']) or any(tuple(round(v) for v in position[r]) in walls for r in STARTS):
                    raise RuntimeError('obstacle covers robot position')
                # Recompute actual MDP and RL policies using the observed hazard map.
                V,mdp=value_iteration(ENG,walls)
                Q,qpolicy=q_learning(tuple(map(round,position['D'])),ENG,walls,episodes=450,seed=seed)
                current={r:tuple(map(round,position[r])) for r in STARTS}
                routes,metrics=plan_two_robots(current,GOALS,open_cell,priority)
                replans+=1
                if routes is None:`,
        note: `Line 46 is the sensor model: a reading is true with probability <code>sensitivity</code> if a hazard is present, otherwise with probability <code>false_alarm</code> — which is why a larger false-alarm rate produces more alarms and lower posteriors, the parameter lab on slide 55. The replan on line 58 starts from the robots' current rounded positions, not from the original STARTS.`,
      },
      questions: [
        {
          id: "w9.q7",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Prior 0.20, sensitivity 0.85, false-alarm rate 0.15. Two independent alarms arrive. Give the posterior after the <b>second</b> alarm, to 3 decimals.`,
          answer: 0.889,
          tol: 0.003,
          unit: "P(occupied)",
          steps: [
            "After alarm 1: (0.85×0.20) / (0.85×0.20 + 0.15×0.80) = 0.17 / 0.29 = 0.586",
            "Alarm 2 numerator: 0.85 × 0.586 = 0.498",
            "Alarm 2 denominator: 0.498 + 0.15 × 0.414 = 0.498 + 0.062 = 0.560",
            "Posterior = 0.498 / 0.560 = 0.889",
          ],
          explain: `The common mistake is to plug 0.20 in again for the second alarm, which just returns 0.586 twice. Sequential updating means the previous posterior becomes the new prior. 0.889 clears the 0.70 threshold, so the cell is blocked and the route is replanned.`,
        },
      ],
    },

    {
      id: "s5",
      num: "05",
      title: "The advisory layer: predicted time, MDP value, learned Q",
      goal:
        "Distinguish the three advisory outputs — predicted travel time, MDP action values and learned Q-values — and explain why none of them chooses the executed move (slides 30–42).",
      exam:
        `Paper C · V.1(v)–(vi) + V.2 — supervised learning screens routes (classification) and predicts time (regression); Q-learning supplies learned advice, not a route`,
      slides: [
        { n: 30, cap: "Neural Network | Predict Delivery Time" },
        { n: 31, cap: "Neural Network | What Does 3 → 12 → 1 Mean?" },
        { n: 32, cap: "Neural Network: Prediction Is Not a Route" },
        { n: 33, cap: "MDP | Why Does Future Value Matter?" },
        { n: 34, cap: "MDP | States, Actions, Rewards" },
        { n: 35, cap: "MDP | Compare Two Actions" },
        { n: 36, cap: "Future Value Changes the Next Move" },
        { n: 37, cap: "Value Iteration | Reward Propagates Backward" },
        { n: 38, cap: "Q-Learning | Learn by Trial and Error" },
        { n: 39, cap: "Q-learning | One Numeric Update" },
        { n: 40, cap: "MDP vs. Q-Learning | Key Difference" },
        { n: 41, cap: "A* vs. MDP vs. Q-Learning" },
        { n: 42, cap: "MDP vs. A* | Same Grid, Different Questions" },
      ],
      flow: [
        { p: `Three learning modules sit beside the planner, and all three are advisory in V6. The time predictor takes distance, congestion level and rain, and the V6 run predicts <b>23.209 minutes</b> (slide 30).` },
        { slide: 30, cap: "Neural Network | Predict Delivery Time" },
        { p: `Slide 31 unpacks the 3 → 12 → 1: three input features, a hidden layer of twelve neurons, one predicted time. The network learns from 320 synthetic records — 240 for training, 80 for testing.` },
        { slide: 31, cap: "Neural Network | What Does 3 → 12 → 1 Mean?" },
        { p: `Slide 32 makes the role explicit: a regression model estimates time, it "does not choose legal moves".` },
        { slide: 32, cap: "Neural Network: Prediction Is Not a Route" },
        { p: `Slide 33 asks why future value matters: at D = (0,0) right reaches (0,1) and down reaches (1,0), and an MDP evaluates an action plus its possible future rewards, not only the immediate move.` },
        { slide: 33, cap: "MDP | Why Does Future Value Matter?" },
        { p: `The MDP is the same grid seen as decisions. State = current cell, action = legal movement, next state = resulting cell; each move earns −1 and reaching the goal adds +20, with discount γ = 0.9 (slide 34).` },
        { slide: 34, cap: "MDP | States, Actions, Rewards" },
        { p: `Slide 35 compares two actions with teaching values V(0,1) = 8 and V(1,0) = 6: right gives −1 + 0.9×8 = <b>6.2</b>, down gives −1 + 0.9×6 = <b>4.4</b>, so the greedy policy says right.` },
        { slide: 35, cap: "MDP | Compare Two Actions" },
        { p: `Slide 36 draws that one-step decision at D = (0,0): Q(right) = 6.2 against Q(down) = 4.4, with the reminder that space-time A* still decides the safe executable route.` },
        { slide: 36, cap: "Future Value Changes the Next Move" },
        { p: `Slide 37 shows why distant cells become valuable later: goal +20, one step 19.00, two steps 16.10, three steps 13.49.` },
        { slide: 37, cap: "Value Iteration | Reward Propagates Backward" },
        { p: `Q-learning drops the model. The update is <code>Qnew = Qold + α [r + γ max Q(s′,a′) − Qold]</code> and V6 trains for <b>450 episodes</b> (slide 38; mission_v6.py line 30 passes episodes=450).` },
        { slide: 38, cap: "Q-Learning | Learn by Trial and Error" },
        { p: `Slide 39 works one transition: Qold = 2, r = −1, α = 0.5, max Q(s′) = 6, γ = 0.9, so the target is 4.4 and Qnew = 2 + 0.5×(4.4 − 2) = <b>3.2</b>.` },
        { slide: 39, cap: "Q-learning | One Numeric Update" },
        { p: `Slide 40 adds the model-based / model-free distinction, and notes that in this implementation both "primarily supply guidance".` },
        { slide: 40, cap: "MDP vs. Q-Learning | Key Difference" },
        { p: `Slides 41 and 42 give the punchline of the whole week. At t = 0 both MDP and Q-learning suggest "right", but the executed first move is "down".` },
        { slide: 41, cap: "A* vs. MDP vs. Q-Learning" },
        { p: `In trace_v6.json the tick-0 row records mdp_action and q_action as the move right (stored as 右), while D's waypoint is [1,0] — one step down. A recommendation is not a route: A* checks walls, time conflicts and reservations.` },
        { slide: 42, cap: "MDP vs. A* | Same Grid, Different Questions" },
      ],
      keypoints: [
        `<b>Prediction ≠ motion.</b> The network answers "how long?", A* answers "which safe cells, and when?".`,
        `<b>Value iteration assumes the model is known;</b> Q-learning learns from sampled transitions. V6 uses both, and neither drives the robot.`,
        `<b>Right vs down is the exam example:</b> advice can disagree with the executed move, and the planner wins.`,
      ],
      code: {
        file: "ai_algorithms.py",
        lines: "lines 90–105",
        lang: "python",
        src: `def value_iteration(goal,blocked=(),risk=None,gamma=.9):
    """已知确定性转移模型的MDP，价值迭代。"""
    risk=risk or {};states=[(r,c) for r in range(H) for c in range(W) if legal((r,c),blocked)]
    V={s:0. for s in states};policy={}
    for _ in range(250):
        old=V.copy();delta=0
        for s in states:
            if s==goal:continue
            options=[]
            for a,nxt in neighbors(s,blocked):
                val=-1-3*risk.get(nxt,0)+(20 if nxt==goal else gamma*old[nxt])
                options.append((val,a))
            if options:
                V[s],policy[s]=max(options);delta=max(delta,abs(V[s]-old[s]))
        if delta<1e-8:break
    return V,policy`,
        note: `Compare this with the Week 6 file: here the goal reward is added <b>undiscounted</b> on line 100 — only ordinary successor values are multiplied by gamma — and line 97 leaves V(goal) at 0 so the goal cell is never scored. That is exactly why slide 37 prints 19.00 one step from the goal (20 − 1) instead of 17.00.`,
      },
      questions: [
        {
          id: "w9.q8",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `Slide 37 says the value one step from the goal is <b>19.00</b>, not 17.00. Which line in value_iteration explains the 19.00?`,
          options: [
            {
              text: `Line 100: <code>val = -1 - 3*risk.get(nxt,0) + (20 if nxt==goal else gamma*old[nxt])</code> — the goal reward is added whole, only other successor values are discounted.`,
              correct: true,
              why: `Correct: −1 + 20 = 19. A fully discounted version would give −1 + 0.9×20 = 17.`,
            },
            {
              text: `Line 97: <code>if s==goal: continue</code> — skipping the goal adds 20 to its neighbours.`,
              correct: false,
              why: `Line 97 only stops the goal cell from being updated, which is why V(goal) stays 0. It does not add anything.`,
            },
            {
              text: `Line 104: <code>if delta<1e-8: break</code> — early stopping freezes the values at 19.`,
              correct: false,
              why: `That is the convergence test. It decides when to stop sweeping, not what a value equals.`,
            },
            {
              text: `Line 92: the state list excludes blocked cells, so the step cost is skipped near the goal.`,
              correct: false,
              why: `The state list removes blocked cells from the sweep; the −1 step cost is still charged on every move.`,
            },
          ],
          explain: `Line 100 is a one-line reward convention: +20 immediately, gamma only on ordinary successors. It reproduces the deck's 19.00 / 16.10 / 13.49 ladder (each further step: −1 + 0.9 × previous).`,
        },
        {
          id: "w9.q9",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Slide 39: Qold = 2, r = −1, α = 0.5, max Q(s′,·) = 6, γ = 0.9. Compute the new Q value.`,
          answer: 3.2,
          tol: 0.01,
          unit: "Q",
          steps: [
            "target = r + γ·max Q(s′) = −1 + 0.9×6 = 4.4",
            "error = target − Qold = 4.4 − 2 = 2.4",
            "Qnew = 2 + 0.5×2.4 = 3.2",
          ],
          explain: `Target, then error, then new value — the same three lines the exam wants. α multiplies the whole bracket; a common slip is to write α×r only.`,
        },
        {
          id: "w9.q10",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `At t = 0 both the MDP policy and the Q-learning policy suggest "right", yet the robot's first executed move is "down". Why?`,
          options: [
            {
              text: `Because the recommendation is advisory: the space-time A* route checks walls, reservations and time conflicts, and the executed move follows that route.`,
              correct: true,
              why: `Correct. Slides 41 and 42 say it plainly, and the trace shows mdp_action = right with waypoint [1,0].`,
            },
            {
              text: `Because the MDP was solved with the wrong reward function.`,
              correct: false,
              why: `The deck treats the recommendation as valid advice; it is simply not the control law.`,
            },
            {
              text: `Because the Q-table was still empty at t = 0.`,
              correct: false,
              why: `It had 450 training episodes behind it and still recommends right.`,
            },
            {
              text: `Because the controller overrides the planner with its own choice.`,
              correct: false,
              why: `The controller only converts the planner's next cell into a bounded velocity; it does not choose the cell.`,
            },
          ],
          explain: `Slide 42's discussion question is the same idea in reverse: is a learned policy automatically collision-free? No — it never saw the reservations.`,
        },
      ],
    },

    {
      id: "s6",
      num: "06",
      title: "Control and Kalman: from a planned cell to a motion command",
      goal:
        "Explain how proportional control converts the next planned cell into a bounded velocity command, and how a Kalman gain blends the predicted position with a noisy measurement (slides 43–54).",
      slides: [
        { n: 43, cap: "Execution | Control and Kalman Filtering" },
        { n: 44, cap: "Proportional Control | One-Step Target" },
        { n: 45, cap: "Proportional Control | Speed Limit" },
        { n: 46, cap: "Control | Input–Output Chain" },
        { n: 47, cap: "Control: Convert a Planned Cell into Motion" },
        { n: 48, cap: "Kalman Filter | Why Estimate Position?" },
        { n: 49, cap: "Kalman Filter | Trust Model or Sensor?" },
        { n: 50, cap: "Kalman Filter | Step 1: Compute the Gain" },
        { n: 51, cap: "Kalman Filter | Step 2: Correct Position" },
        { n: 52, cap: "Prediction + Measurement = Estimate" },
        { n: 53, cap: "Important | Not a Full Feedback Loop Yet" },
        { n: 54, cap: "Kalman: Follow the Two Numbers" },
      ],
      flow: [
        { p: `Slide 43 sets up execution: a controller converts the next target cell into a bounded motion command, while a noisy position sensor reports observations that a Kalman filter blends with predicted motion.` },
        { slide: 43, cap: "Execution | Control and Kalman Filtering" },
        { p: `A planner produces cells; a controller produces motion. With position (4,0) and A* target (4,1) the error is (0,1) and, with Kp = 1, the command is (0,1) — move one cell horizontally (slide 44).` },
        { slide: 44, cap: "Proportional Control | One-Step Target" },
        { p: `If the target were (4,3) the raw command would be (0,3), but V6 clips each component to [−1,1] with max_speed = 1, so the issued command is (0,1) (slide 45).` },
        { slide: 45, cap: "Proportional Control | Speed Limit" },
        { p: `Slide 46 chains it: planner gives the next target, <code>proportional_control(position, target, kp=1, max_speed=1)</code> gives a velocity, the simulated true position is updated with that velocity, and a sensor then generates the noisy observation z.` },
        { slide: 46, cap: "Control | Input–Output Chain" },
        { p: `Slide 47 adds the honest footnote: the controller uses the simulated true position, not the Kalman estimate.` },
        { slide: 47, cap: "Control: Convert a Planned Cell into Motion" },
        { p: `The filter is the last module. True position (1,0) produces a noisy reading around (0.800, −0.195); blending prediction and measurement gives about <b>(0.850, −0.146)</b> (slide 48).` },
        { slide: 48, cap: "Kalman Filter | Why Estimate Position?" },
        { p: `Slide 49 explains the trade-off: prediction is the previous estimate plus commanded displacement, measurement is the sensor, and the Kalman gain K decides how much to trust each.` },
        { slide: 49, cap: "Kalman Filter | Trust Model or Sensor?" },
        { p: `The arithmetic is two steps. Prior variance P = 0.25, process variance Q = 0.02, so the predicted variance is 0.27; with measurement variance R = 0.09 the gain is K = 0.27/(0.27 + 0.09) = <b>0.75</b> (slide 50).` },
        { slide: 50, cap: "Kalman Filter | Step 1: Compute the Gain" },
        { p: `The corrected estimate is prediction + K × (measurement − prediction) (slide 51).` },
        { slide: 51, cap: "Kalman Filter | Step 2: Correct Position" },
        { p: `Slide 52 puts both numbers on one diagram: prediction (1.000, 0.000), measurement (0.800, −0.195), gain 0.75, estimate ≈ (0.850, −0.146).` },
        { slide: 52, cap: "Prediction + Measurement = Estimate" },
        { p: `Slide 53 then says the thing students forget: this is <b>not a full feedback loop</b>; V6 logs and visualises the estimate, but a real robot would feed it back into control.` },
        { slide: 53, cap: "Important | Not a Full Feedback Loop Yet" },
        { p: `Slide 54 reduces the whole filter to two numbers: predict with P⁻ = 0.27, then apply the gain to correct the position.` },
        { slide: 54, cap: "Kalman: Follow the Two Numbers" },
      ],
      keypoints: [
        `<b>Control is bounded.</b> Kp decides direction and size, max_speed decides the clipping, and clipping is per component.`,
        `<b>Kalman is a weighted blend,</b> and K is computed from variances, not chosen by taste.`,
        `<b>Logged, not fed back.</b> Slide 53 is an explicit limitation of V6, and the trace's educational_limitations repeats it.`,
      ],
      code: {
        file: "advanced_algorithms.py",
        lines: "lines 132–136",
        lang: "python",
        src: `def proportional_control(position,target,kp=1,max_speed=1):
    """P controller: velocity limited per step; simulated actuator movement."""
    out=[]
    for x,t in zip(position,target):out.append(max(-max_speed,min(max_speed,kp*(t-x))))
    return tuple(out)`,
        note: `Line 135 is the whole controller: the error for one axis is <code>t-x</code>, scaled by <code>kp</code>, then clamped by <code>min(max_speed, ...)</code> and <code>max(-max_speed, ...)</code>. mission_v6.py line 89 calls it with kp=1 and max_speed=1, and line 92 adds the returned velocity to the simulated position.`,
      },
      questions: [
        {
          id: "w9.q11",
          tag: "Calculation",
          type: "numeric",
          marks: 2,
          prompt: `Prior variance P = 0.25, process variance Q = 0.02, measurement variance R = 0.09. Compute the Kalman gain K.`,
          answer: 0.75,
          tol: 0.01,
          unit: "K",
          steps: [
            "Predicted variance: P⁻ = P + Q = 0.25 + 0.02 = 0.27",
            "K = P⁻ / (P⁻ + R) = 0.27 / 0.36",
            "K = 0.75",
          ],
          explain: `K is the weight on the measurement. 0.75 means three quarters of the innovation is applied — the sensor is trusted more than the model here. If R grew, K would fall.`,
        },
        {
          id: "w9.q12",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `After the first correction the filter sets <code>P = (1 − K) × 0.27</code> and runs the same update again with Q = 0.02 and R = 0.09. What is the gain on the <b>second</b> step? Give 3 decimals.`,
          answer: 0.493,
          tol: 0.003,
          unit: "K",
          steps: [
            "P after correction = (1 − 0.75) × 0.27 = 0.0675",
            "P⁻ = 0.0675 + 0.02 = 0.0875",
            "K = 0.0875 / (0.0875 + 0.09) = 0.0875 / 0.1775",
            "K ≈ 0.493",
          ],
          explain: `trace_v6.json records exactly this: the tick-0 gain is 0.7500 and the tick-1 gain is 0.49296. The gain keeps falling as the estimate tightens — the code updates P on line 121 of advanced_algorithms.py.`,
        },
        {
          id: "w9.q13",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `In proportional_control, why does position (4,0) with target (4,3) return (0,1) instead of (0,3)?`,
          options: [
            {
              text: `Line 135 clamps each axis: <code>min(max_speed, kp*(t-x))</code> gives min(1, 3) = 1, then <code>max(-max_speed, ...)</code> keeps the sign.`,
              correct: true,
              why: `Correct, and it matches slide 45: the raw command is (0,3), the issued command is (0,1).`,
            },
            {
              text: `Because the error is divided by max_speed before applying kp.`,
              correct: false,
              why: `There is no division; the clamp is a min/max, which is what makes the speed limit absolute.`,
            },
            {
              text: `Because the Kalman gain 0.75 scales the command down to 1.`,
              correct: false,
              why: `The controller in V6 does not use the Kalman estimate or gain at all (slide 53).`,
            },
            {
              text: `Because the loop stops after the first axis.`,
              correct: false,
              why: `The list comprehension covers every axis via <code>zip(position, target)</code>.`,
            },
          ],
          explain: `The clamp is applied per component, so a diagonal command can be (1,1) but never (2,1). That is why the robot advances at most one cell per axis per tick.`,
        },
        {
          id: "w9.q14",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `"In V6 the proportional controller steers using the Kalman estimated position."`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `Slide 53 says the opposite: the controller uses the simulated true position; the estimate is logged and visualised.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. mission_v6.py line 89 passes <code>position[r]</code> — the simulated true position — into proportional_control, and the estimate is only written into the event row.`,
            },
          ],
          explain: `This is the cleanest example of a loop that is drawn but not closed. Closing it is the natural next step: feed the estimate back as the controller's input.`,
        },
      ],
    },

    {
      id: "s7",
      num: "07",
      title: "The running system: log, server, tests",
      goal:
        "Read the run itself — the first four logged steps, the seeded trace, the server's parameter checks and the six regression tests — and say what each handoff in the table produces (slides 24, 59, 60).",
      slides: [
        { n: 24, cap: "First Four Steps of the Run" },
        { n: 59, cap: "Final System Trace: Explain Each Handoff" },
        { n: 60, cap: "One Mission, Four Different Questions" },
      ],
      flow: [
        { p: `Slide 24 shows the first four steps read off the V6 log, both robots moving simultaneously: D walks (1,0), (2,0), (3,0), (4,0) and S walks (0,8), (0,7), (0,6), (0,5). Nothing is asserted here that the trace cannot show you — that is the point of the slide.` },
        { slide: 24, cap: "First Four Steps of the Run" },
        { p: `The run itself is reproducible. <code>python3 mission_v6.py --seed 5</code> writes trace_v6.json, and the file records success true, seed 5, number_of_steps 16, replans 1, posterior 0.88923, initial_neural_eta 23.209, initial_mdp_value −4.029, mapf_statistics {expanded 36, makespan 12, waits 0}, and final positions D (7,9), S (0,2). Re-running <code>run(seed=5)</code> in Python reproduces the same 16 steps and the same 0.88923 posterior.` },
        { p: `The classroom front end is server.py: a standard-library HTTP server on 127.0.0.1:8765 with <code>/api/v6</code> wired to <code>run_v6</code>. Its <code>param()</code> function validates the inputs before anything runs — probabilities must lie strictly between 0 and 1, the seed must be 0 to 10000, event_tick must be 0 to 35, and a cell may not be blocked if it is a start or a destination. That validation is the practical version of the parameter lab on slide 55: it stops you from "experimenting" with a configuration the simulator cannot honour.` },
        { p: `test_v6.py is the regression layer: six unittest cases covering CSP satisfiable and unsatisfiable instances, the Minimax decision, the time-aware joint path, the Kalman and controller helpers, the mission itself, and determinism. Running it gives "Ran 6 tests in 0.647s — OK". Slides 59 and 60 are the exam-shaped summary of the same system: slide 59 is the handoff table (request → structured task, tasks → feasible agenda, congestion costs → D-first priority, map and reservations → safe timed route, sensor alarms → blocked cell and replanning, next cell → bounded motion command).` },
        { slide: 59, cap: "Final System Trace: Explain Each Handoff" },
        { p: `Slide 60 turns that into four different questions — who does the work, who plans first, where can they move, where are they now.` },
        { slide: 60, cap: "One Mission, Four Different Questions" },
      ],
      keypoints: [
        `<b>Log first, claim second.</b> Every number in this week can be checked against trace_v6.json or a re-run.`,
        `<b>Determinism is tested,</b> not assumed: the same seed must give the same step count and the same posterior.`,
        `<b>Four questions, four modules:</b> CSP, Minimax, space-time A*, Kalman (slide 60).`,
      ],
      code: {
        file: "test_v6.py",
        lines: "lines 32–42",
        lang: "python",
        src: `    def test_mission(self):
        result=run(seed=5)
        self.assertTrue(result['success'])
        self.assertGreaterEqual(result['replans'],1)
        self.assertTrue(any('estimate' in e['robots']['D'] for e in result['events'] if e['type']=='move'))
        self.assertIn('pickup',result['csp_agenda'])
    def test_determinism(self):
        a,b=run(seed=5),run(seed=5)
        self.assertEqual(a['number_of_steps'],b['number_of_steps'])
        self.assertEqual(a['posterior'],b['posterior'])
if __name__=='__main__':unittest.main()`,
        note: `test_mission asserts four separate facts about one run: delivery succeeds, at least one replan happened, the Kalman estimate really is written into every move event, and the CSP agenda exists. test_determinism pins the seed: sensor readings come from the run's own random generator, so the same seed must reproduce the same alarms, the same posterior and the same step count.`,
      },
      questions: [
        {
          id: "w9.q15",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `What does <code>test_determinism</code> in test_v6.py actually guarantee?`,
          options: [
            {
              text: `That the same seed reproduces the same sampled sensor outcomes, and therefore the same posterior and the same number of steps.`,
              correct: true,
              why: `Correct. The readings are drawn from the run's own seeded generator, so two runs with seed 5 must agree on both fields.`,
            },
            {
              text: `That the A* route is optimal for every seed.`,
              correct: false,
              why: `The test compares two identical seeds; it says nothing about optimality, and the MAPF layer is explicitly not globally optimal.`,
            },
            {
              text: `That the number of Kalman updates is independent of the robot's speed.`,
              correct: false,
              why: `The filter runs once per tick; nothing here compares speeds.`,
            },
            {
              text: `That the CSP solver never backtracks.`,
              correct: false,
              why: `Backtracking is exercised by the earlier CSP cases; the statistics in this trace happen to report 0 backtracks, but this test does not check the solver.`,
            },
          ],
          explain: `Determinism is what makes the classroom experiment on slide 55 meaningful: change one parameter and keep the seed fixed, otherwise you cannot tell which change caused the difference.`,
        },
      ],
    },

    {
      id: "s8",
      num: "08",
      title: "Limits, the parameter lab, and the exit ticket",
      goal:
        "State the V6 limits in the deck's own terms, and use the parameter lab's one-parameter-one-seed comparison to explain the causal chain from belief to replanning (slides 55–65).",
      exam:
        `Paper C · V.1 (20 marks) — the exit ticket on slide 64 rehearses it: before motion, during motion, and which V6 outputs are demonstration only`,
      slides: [
        { n: 55, cap: "Class Experiment | Change One Parameter" },
        { n: 56, cap: "One Case, Many AI Algorithms" },
        { n: 57, cap: "Two Alarms Trigger One Detour" },
        { n: 58, cap: "Takeaway | Follow the Causal Chain" },
        { n: 61, cap: "Concept Check | CSP vs. Minimax" },
        { n: 62, cap: "Concept Check | Planning vs. Learning" },
        { n: 63, cap: "Worked Check | Bayes and Kalman" },
        { n: 64, cap: "Exit Ticket | Explain the Entire System" },
        { n: 65, cap: "Instructor Key | Three Fast Checks" },
      ],
      flow: [
        { p: `Slide 55 is the class experiment: raise the false-alarm rate and watch the posteriors and the replanning frequency; then change the Minimax congestion costs and see whether the planning priority moves — keeping everything else and the random seed fixed.` },
        { slide: 55, cap: "Class Experiment | Change One Parameter" },
        { p: `Slide 56 restates the cast of one case: NLP parses requests, CSP assigns work, Minimax selects planning order, A* finds safe paths, Bayes assesses risk, control executes, Kalman estimates state.` },
        { slide: 56, cap: "One Case, Many AI Algorithms" },
        { p: `Slide 57 is the causal chain worth repeating in an exam: original plan D → (5,0); alarm 1 posterior 0.586; alarm 2 posterior 0.889; 0.889 ≥ 0.70; replan, D → (4,1). The caption under it is the sentence that describes the architecture: "Bayesian belief → block unsafe cell → rerun space-time path planning".` },
        { slide: 57, cap: "Two Alarms Trigger One Detour" },
        { p: `Slide 58 says the same in one line — explain why D changes from (5,0) to (4,1) and you understand the core integration.` },
        { slide: 58, cap: "Takeaway | Follow the Causal Chain" },
        { p: `The paired comparison lives in experiments.py, which sweeps six modes — full, no_bayes, no_nn, no_coord, no_replan, no_safety — over the seeds given to it (default 5 6 7 8), writing ablation_runs.csv and ablation_summary.json, with a bar chart only if matplotlib is installed. Read the import: it drives <code>mission_v2.run</code>, the earlier weekly version of the system, not mission_v6 — so the ablation table is evidence about the weekly prototype, and the V6 trace is the evidence for this week's numbers. The script also warns that failed missions have shorter step counts, so time cannot be compared naively across modes.` },
        { p: `Slide 61 separates the two pre-planning modules as questions: CSP asks which robot handles each task in which logical slot, Minimax asks which robot should be prioritized — and its discussion asks why changing the CSP schedule does not automatically change the V6 path.` },
        { slide: 61, cap: "Concept Check | CSP vs. Minimax" },
        { p: `Slide 62 makes the same point about learning: A* outputs a concrete sequence of valid space-time cells, MDP an action recommended by a computed value function, Q-learning an action recommended by experience-based Q-values.` },
        { slide: 62, cap: "Concept Check | Planning vs. Learning" },
        { p: `Slide 63 works both uncertain updates side by side: the Bayesian update asks whether cell (5,0) is occupied, posterior after two alarms ≈ 0.889; the Kalman update asks where D is, blending predicted and measured position with K = 0.75.` },
        { slide: 63, cap: "Worked Check | Bayes and Kalman" },
        { p: `Finally the deck's own limits, which the prototype repeats in its educational_limitations list: the CSP instance is tiny and the agenda is logged rather than executed; Minimax is a 2×2 traffic game with a simplified payoff table; the MAPF layer is prioritized time-expanded search, not a globally optimal or complete CBS; Kalman assumes linear Gaussian noise; the controller moves on an ideal grid, not a physical robot; and the neural, MDP and Q outputs are computed and logged while "time-space path remains safety authority". Slide 64 is the exit ticket built on exactly those three questions: before motion, during motion, and what is only demonstration.` },
        { slide: 64, cap: "Exit Ticket | Explain the Entire System" },
        { p: `Slide 65 gives the answers. (A) With more false alarms, a positive alarm carries less evidence, so the posterior typically falls. (B) S-first becomes preferable when the D-first worst case exceeds 23. (C) With γ = 0.5 the same MDP comparison gives right = −1 + 0.5×8 = 3 and down = −1 + 0.5×6 = 2.` },
        { slide: 65, cap: "Instructor Key | Three Fast Checks" },
      ],
      keypoints: [
        `<b>One parameter, one seed.</b> That is what makes an ablation an experiment rather than a demo.`,
        `<b>experiments.py runs mission_v2;</b> the V6 numbers come from mission_v6.py and trace_v6.json.`,
        `<b>State the limits in the deck's own terms:</b> logged agenda, prioritized MAPF, no feedback loop, ideal grid.`,
      ],
      code: {
        file: "experiments.py",
        lines: "lines 7–8",
        lang: "python",
        src: `from mission_v2 import run,OUT
MODES=['full','no_bayes','no_nn','no_coord','no_replan','no_safety']`,
        note: `Line 7 imports from mission_v2, so every row of the ablation table comes from the earlier weekly simulator. Line 8 lists the six mechanisms that get switched off; main() then runs every mode on every seed, so the pairing is by seed, as the script's docstring requires.`,
      },
      questions: [
        {
          id: "w9.q16",
          tag: "Exam skill",
          type: "numeric",
          marks: 3,
          prompt: `Instructor key C on slide 65: with V(0,1) = 8, V(1,0) = 6, step reward −1 and γ = 0.5, what is the Q value of moving <b>right</b>?`,
          answer: 3,
          tol: 0.01,
          unit: "Q",
          steps: [
            "Q(right) = −1 + 0.5 × 8",
            "= −1 + 4 = 3",
            "compare Q(down) = −1 + 0.5 × 6 = 2, so right still wins",
          ],
          explain: `Lowering γ from 0.9 to 0.5 shrinks both Q values from 6.2 and 4.4 to 3.0 and 2.0 but keeps the ranking. Write the substitution, then the comparison — the method marks are in the two Q lines, not in the word "right".`,
        },
      ],
    },
  ],
};
