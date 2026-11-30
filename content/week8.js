/* Week 8 — Integrated AI Systems.
   All slide images come from the professor's own Week 8 deck (35 pages).
   All code is quoted from ai_week8_integrated_ai_project.py, with line numbers. */

window.WEEK8 = {
  id: "week8",
  n: 8,
  title: "NLP, Robotics, Multi-Agent Systems & Ethics",
  date: "",
  tagline:
    "Seven weeks of algorithms, and then one sentence from a user: “Please deliver a textbook from the library to Engineering Building Room 202.” Week 8 is the wiring between the two.",
  chips: ["35 professor slides", "7 steps", "14 checks", "1 Python project"],
  objectives: [
    "Understand natural-language tasks.",
    "Turn natural language into structured goals.",
    "Connect perception, localization, and control to decisions.",
    "Coordinate multiple robots.",
    "Add safety, privacy, fairness, and human oversight.",
    "Build a complete, explainable project loop.",
  ],
  sections: [
    {
      id: "s1",
      num: "01",
      title: "NLP: one sentence becomes a task",
      goal:
        "Turn a natural-language request into a structured task — intent, item, pickup, drop-off and constraints — before any algorithm runs.",
      exam:
        "No separate Paper C item — Section V.1 assumes the sentence is already parsed into task fields.",
      slides: [
        { n: 1, cap: "Week 8 title card" },
        { n: 2, cap: "Where Week 8 fits" },
        { n: 3, cap: "Final project: complete delivery loop" },
        { n: 4, cap: "The final task starts with one sentence" },
        { n: 5, cap: "NLP: bringing tasks into the system" },
      ],
      flow: [
        { p: `Week 7 ended with a model that predicts from data. Week 8 adds no new learning algorithm.` },
        { p: `Slide 1 is the deck's title card: Week 8 — Integrated AI Systems, covering NLP, robotics, multi-agent systems and ethics, plus the final project.` },
        { slide: 1, cap: "Week 8 title card" },
        { p: `Slide 2 puts the two columns side by side: what Weeks 1–7 built (agents, search and CSP, planning and games, logic and probability, decision and learning) and what is still missing — turning language into structured goals, connecting perception, localization and control to decisions, coordinating several robots, and adding safety, privacy, fairness and human oversight.` },
        { slide: 2, cap: "Where Week 8 fits" },
        { p: `Slide 3 calls it “one explainable, runnable, and evaluable system”. That is the whole argument of the week in one line: a system is not a pile of algorithms, it is a chain in which each stage hands a well-defined object to the next.` },
        { slide: 3, cap: "Final project: complete delivery loop" },
        { p: `The vehicle is the campus delivery robot. The entire project begins with one ordinary sentence, quoted on slide 4: “Please deliver a textbook from the library to Engineering Building Room 202.” Slide 4 splits the work into three duties. <b>Understand</b>: what is the item, where is pickup, where is the drop-off, what are the constraints. <b>Act</b>: select a robot, plan a route, avoid risks, complete delivery. <b>Be responsible</b>: ensure safety, protect privacy, provide fair service, allow oversight.` },
        { slide: 4, cap: "The final task starts with one sentence" },
        { p: `NLP is the entry ramp. Slide 5 states the transformation plainly: <b>text → intent + entities + constraints</b>. For this sentence that means intent <code>deliver</code>, item <code>textbook</code>, pickup <code>Library</code>, drop-off <code>Engineering Building Room 202</code>, and a constraint that may be normal delivery, a deadline, or priority. Everything downstream reads those fields, never the English.` },
        { slide: 5, cap: "NLP: bringing tasks into the system" },
      ],
      keypoints: [
        `<b>Week 8 is the integration week.</b> The examinable idea is how the modules connect, not a new formula.`,
        `<b>Three duties:</b> understand the sentence, act in the world, be responsible for the action.`,
        `<b>Slots are the interface.</b> Once the sentence becomes fields, the Week 2–7 algorithms can consume it unchanged.`,
        `<b>The input is genuinely open-ended.</b> A user will not speak in the format your parser expects.`,
      ],
      questions: [
        {
          id: "w8.q1",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Slide 5 says NLP turns a user sentence into intent, entities and constraints. Why must that happen before anything else in the system runs?`,
          options: [
            {
              text: `Because route planning needs a start, a goal and constraints as fields — English prose cannot be handed to a search algorithm.`,
              correct: true,
              why: `Correct. Slide 6 gives exactly this reason: step one is start and goal, step two is goal and actions, and language modifiers must become system fields.`,
            },
            {
              text: `Because the robot cannot accept typed input, only speech.`,
              correct: false,
              why: `Slide 5 is about the form of the representation, not the input device. Parsed text works the same either way.`,
            },
            {
              text: `Because the parser has to compute the shortest route itself.`,
              correct: false,
              why: `Routing is Week 2's job. The parser produces the fields the router consumes.`,
            },
            {
              text: `Because the task must be translated into the robot's programming language.`,
              correct: false,
              why: `The parser outputs a data structure, not code. Slide 5 shows a structured task, not a program.`,
            },
          ],
          explain: `The parser is the boundary between human language and machine fields. Without it, weeks 2 to 7 have nothing typed to work on.`,
        },
        {
          id: "w8.q2",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“Once the command has been parsed into a task, safety, privacy and fairness are no longer part of the problem.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `Slide 4 lists “System Must Be Responsible” as a third duty, alongside understanding and acting — not as a preprocessing step.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. Slide 4 keeps ensuring safety, protecting privacy, providing fair service and allowing oversight as permanent requirements on every action.`,
            },
          ],
          explain: `Understanding the sentence is one of three duties, not the whole job. Slides 18–22 add the responsibility layer on top of every decision, and slide 22 makes it an explicit gate.`,
        },
      ],
    },

    {
      id: "s2",
      num: "02",
      title: "Intent, slots and parsing — and where the rules break",
      goal:
        "Parse the sentence into task fields with case-folding and four regular expressions, then name the four ways rule-based parsing fails.",
      exam:
        "Paper C IV.1 · 5 marks — rule priority: read if-rules and explain why the second call differs.",
      slides: [
        { n: 6, cap: "From sentence to slots" },
        { n: 7, cap: "NLP methods: rules, statistics, deep models" },
        { n: 8, cap: "Python: parse a delivery command" },
        { n: 9, cap: "Limits of rule-based parsing" },
      ],
      flow: [
        { p: `Slide 6 answers “why extract slots?” with three consumers. Route planning needs start, goal and constraints. Robot control needs goals and actions. Language modifiers — “urgent”, “before 3pm”, “handle carefully” — have to become system fields. Once structured, later algorithms can use the task.` },
        { slide: 6, cap: "From sentence to slots" },
        { p: `Slide 7 lays out three families with their honest trade-offs. <b>Rule-based</b>: keyword and template matching, simple and explainable, but inflexible. <b>Statistical</b>: learn language patterns from data, adapts to variation, but needs data. <b>Deep models</b>: learn semantic representations with neural networks, strong understanding, but harder to train and explain. The professor's recommendation is a sequence, not a choice: start with rules, later replace them with learned models.` },
        { slide: 7, cap: "NLP methods: rules, statistics, deep models" },
        { p: `The project takes the first step. The parser is case-folded once at the top, then four regular expressions pull the fields out: one for the item (stopping at “ from ”), one for pickup (between “from ” and “ to ”), one for the drop-off, and one for the room code. The output is a <code>Task</code> dataclass — a plain structured object that the rest of the program can read.` },
        { slide: 8, cap: "Python: parse a delivery command" },
        { p: `Notice that the slide and the file do not match word for word. Slide 8 prints a shortened version: it has no drop-off pattern and no fallbacks on item and pickup. The file adds the drop-off regex ending in <code>(?: room |$)</code>, which is why the building and the number come out as two separate fields — the real run prints drop-off <code>Engineering Building</code> and room <code>202</code>. The <code>if ... else</code> fallbacks keep the function total: a malformed sentence yields “unknown item” instead of an exception.` },
        { slide: 9, cap: "Limits of rule-based parsing" },
        { p: `Slide 9 is the honest counterweight. Rules fail on different wording (“Take a book to Engineering”), on missing information (“Send it to the usual place”), on ambiguity (Building A or B?) and on conflicting goals (fastest and safest). Real systems answer with trained NLU or large language models, with context and clarification dialogue, by passing uncertainty into probabilistic reasoning, and by asking the user to confirm critical tasks. Language understanding is interactive, not one-shot.` },
      ],
      keypoints: [
        `<b>Case-fold first.</b> <code>text.lower()</code> on line 26 is what makes every later pattern case-insensitive.`,
        `<b>Each regex produces one slot.</b> Item, pickup, drop-off, room — four patterns, four fields.`,
        `<b>Slide code is shortened code.</b> The file's drop-off regex and its fallbacks are extra, and they change the printed task.`,
        `<b>Rules are a baseline, not the end state</b> — slide 7 says to start with them and replace them later.`,
      ],
      code: {
        file: "ai_week8_integrated_ai_project.py",
        lines: "lines 24–42",
        lang: "python",
        src: `def parse_delivery_command(text: str) -> Task:
    """A small rule-based NLP parser for classroom demonstration."""
    text_lower = text.lower()

    intent = "deliver" if "deliver" in text_lower else "unknown"

    item_match = re.search(r"deliver (?:a |an |the )?(.+?) from ", text_lower)
    item = item_match.group(1).strip() if item_match else "unknown item"

    pickup_match = re.search(r"from (.+?) to ", text_lower)
    pickup = pickup_match.group(1).strip().title() if pickup_match else "unknown pickup"

    dropoff_match = re.search(r" to (.+?)(?: room |$)", text_lower)
    dropoff = dropoff_match.group(1).strip().title() if dropoff_match else "unknown dropoff"

    room_match = re.search(r"room (\\w+)", text_lower)
    room = room_match.group(1).upper() if room_match else None

    return Task(intent=intent, item=item, pickup=pickup, dropoff=dropoff, room=room)`,
        note: `Line 28 is the intent rule: if the word “deliver” appears, intent is <code>deliver</code>, otherwise <code>unknown</code>. Line 30 skips an optional article (“a”, “an”, “the”) so the item comes out as <code>textbook</code> rather than “a textbook”. Lines 34 and 37 apply <code>.strip().title()</code>, which is why the run prints <code>Library</code> and <code>Engineering Building</code> with capitals the sentence did not have; line 40 applies <code>.upper()</code> to the room code and returns <code>None</code> when no room is found.`,
      },
      questions: [
        {
          id: "w8.q3",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `The project's drop-off pattern is <code>r" to (.+?)(?: room |$)"</code> (line 36). Why is the <code>(?: room |$)</code> part there?`,
          options: [
            {
              text: `It stops the drop-off just before the word “room”, so the building name and the room number become two separate fields.`,
              correct: true,
              why: `Correct. Without it the drop-off would swallow “ room 202”; with it the group ends at the building, and line 39 captures the room separately. The <code>$</code> branch lets a command with no room still match.`,
            },
            {
              text: `It removes the word “room” from the sentence so the item regex can run again.`,
              correct: false,
              why: `The regex is non-destructive; the sentence is never rewritten. Each line matches against the same lowered string.`,
            },
            {
              text: `It makes the match case-insensitive.`,
              correct: false,
              why: `That is done once by <code>text.lower()</code> on line 26. The suffix is a non-capturing group, not a flag.`,
            },
            {
              text: `It handles sentences that contain no “to” at all.`,
              correct: false,
              why: `A missing “ to ” makes <code>re.search</code> return None, which is exactly what the fallback on line 37 catches.`,
            },
          ],
          explain: `The pattern separates the building from the room number. The run proves it: dropoff <code>Engineering Building</code>, room <code>202</code>.`,
        },
        {
          id: "w8.q4",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `According to slide 7, what is the stated trade-off of deep neural models for NLP?`,
          options: [
            {
              text: `Strong understanding, but harder to train and explain.`,
              correct: true,
              why: `Correct — the slide pairs “strong understanding” with “harder to train and explain”.`,
            },
            {
              text: `Simple and explainable, but inflexible.`,
              correct: false,
              why: `That is the rule-based column.`,
            },
            {
              text: `Adapts to variation, but needs data.`,
              correct: false,
              why: `That is the statistical column.`,
            },
            {
              text: `Needs no data and no training.`,
              correct: false,
              why: `Deep models are the most data-hungry of the three; the slide's cost is training and explainability.`,
            },
          ],
          explain: `Three columns, three trade-offs: rules are explainable but rigid, statistics adapt but need data, deep models understand best but are hardest to train and explain. The course starts at column one.`,
        },
        {
          id: "w8.q5",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“A keyword-and-template parser handles rewording well, so “Take a book to Engineering” is parsed correctly by the project's rules.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `Slide 9 lists “Take a book to Engineering” as the first example of rules failing: the word “deliver” is absent, so even the intent rule on line 28 returns “unknown”.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. Rewording is exactly where rules break, because the patterns were written for the original phrasing.`,
            },
          ],
          explain: `The parser looks for “deliver”, for “ from ”, for “ to ”, and for “room”. Reorder or replace those words and the patterns miss. Slide 9's remedy is learned models plus clarification dialogue, not more patterns.`,
        },
      ],
    },

    {
      id: "s3",
      num: "03",
      title: "Robotics: perceive, estimate, act",
      goal:
        "Describe a robot as perceive + estimate state + act, and run the closed loop from sensor readings to control.",
      exam:
        "Paper C V.1 (iv) · Bayes and expected utility — the estimate perception hands to the decision layer.",
      slides: [
        { n: 10, cap: "Robotics: acting in the real world" },
        { n: 11, cap: "Sensor fusion" },
        { n: 12, cap: "Robot control loop" },
        { n: 13, cap: "Python: robot state update" },
      ],
      flow: [
        { p: `Slide 10 divides robotics into three columns. <b>Perception</b> lists the sensors: camera, LiDAR, GPS, IMU, ultrasonic. <b>Localization</b> asks three questions — where am I, where am I on the map, and how large is the error? <b>Control</b> asks three more — how fast next, which way to turn, how to avoid people. The slide's summary is the formula to remember: <b>robot = perceive + estimate state + act</b>.` },
        { slide: 10, cap: "Robotics: acting in the real world" },
        { p: `Localization is where the word “estimate” earns its place. The robot never knows its pose; it has a belief about it with an error bar. That is why slide 10 asks how large the error is, and why every downstream decision inherits some uncertainty.` },
        { p: `Slide 11 explains fusion. GPS may drift indoors, cameras depend on lighting, LiDAR is stable for geometry — so no single sensor is trustworthy everywhere. Fusing them usually reduces localization error. The slide's closing line is the conceptual point: <b>perception is estimation, not just seeing</b>.` },
        { slide: 11, cap: "Sensor fusion" },
        { p: `The control loop on slide 12 has five boxes: perceive environment, estimate state, choose action, execute control, observe result — and then round again. A robot does not plan only once; it perceives again after acting and re-decides when the environment changes. The slide also ties the loop back: search and planning produce action sequences, probability and learning update the state estimates, and control turns actions into motion.` },
        { slide: 12, cap: "Robot control loop" },
        { p: `Slide 13 makes the abstraction explicit with a tiny <code>move(state, action)</code> function: up adds 1 to y, down subtracts 1, left subtracts 1 from x, right adds 1. Starting from <code>(0, 0)</code> and applying right, right, up gives <code>(2, 1)</code>. Real motion is far more complex, but algorithmically it is a state transition — the same object used in search, in planning and in MDPs. Slide 13 calls abstraction a key AI skill, and this is the clearest example in the course.` },
        { slide: 13, cap: "Python: robot state update" },
      ],
      keypoints: [
        `<b>Three columns:</b> perception (sensors), localization (where and how wrong), control (speed, heading, avoidance).`,
        `<b>Perception is estimation.</b> The output is a belief with an error, not a fact.`,
        `<b>Fusion usually helps.</b> GPS indoors, cameras in the dark, LiDAR for geometry — the weaknesses are complementary.`,
        `<b>Closed loop:</b> perceive → estimate → choose → execute → observe, then again.`,
        `<b>Motion as (x, y) transitions</b> is the same abstraction as a search node or an MDP state.`,
      ],
      questions: [
        {
          id: "w8.q6",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Which of these belongs to <b>localization</b> rather than to perception or control, as slide 10 splits them?`,
          options: [
            {
              text: `“Where am I on the map, and how large is the error?”`,
              correct: true,
              why: `Correct. Slide 10 puts exactly these three questions in the localization column.`,
            },
            {
              text: `“Which sensors does the robot carry?”`,
              correct: false,
              why: `Sensor choice is the perception column: camera, LiDAR, GPS, IMU, ultrasonic.`,
            },
            {
              text: `“Which way should the wheels turn next?”`,
              correct: false,
              why: `That is control: how fast next, which way to turn, how to avoid people.`,
            },
            {
              text: `“How many tasks are waiting in the queue?”`,
              correct: false,
              why: `That is task allocation, the multi-agent topic on slides 14–17.`,
            },
          ],
          explain: `Perception = sensors. Localization = where am I and how big is the error. Control = how fast, which way, avoid people. The class quiz on slide 29 asks the same question.`,
        },
        {
          id: "w8.q7",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“Sensor fusion guarantees that localization error becomes zero.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `Slide 11 says fusion <i>usually</i> reduces the error. Every sensor still has its own failure mode, and fusion combines estimates rather than removing uncertainty.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. Fusion reduces error on average; it does not eliminate it, and slide 11 keeps the uncertainty explicitly (“usually”).`,
            },
          ],
          explain: `The word on the slide is “usually”, and the same slide lists why: GPS drifts indoors, cameras depend on lighting. Fusion is a better estimate, not a perfect one.`,
        },
      ],
    },

    {
      id: "s4",
      num: "04",
      title: "Multi-agent systems: who does what",
      goal:
        "Assign one task per robot at minimum total cost, and coordinate routes so local choices do not congest the fleet.",
      exam:
        "Paper C III.1 · 7 marks — total each candidate's cost, then pick the minimum.",
      slides: [
        { n: 14, cap: "Multi-agent AI" },
        { n: 15, cap: "Multi-robot task allocation" },
        { n: 16, cap: "Python: small task allocation" },
        { n: 17, cap: "Multi-agent conflicts" },
      ],
      flow: [
        { p: `Slide 14 asks why more than one robot. Many tasks and limited time; robots differ in location and battery level; some routes need coordinated avoidance; and the locally optimal choice for each robot is not the globally optimal choice for the fleet. A multi-agent system must therefore solve four problems: <b>task allocation</b> (who does what), <b>route coordination</b> (how to avoid conflicts), <b>information sharing</b> (who knows what), and the balance between efficiency and fairness. The summary line is the theme: local decisions plus communication produce global performance.` },
        { slide: 14, cap: "Multi-agent AI" },
        { p: `Slide 15 turns allocation into a matrix. Each row is a robot, each column is a task, smaller numbers mean lower cost, and the goal is one task per robot with minimum total cost:` },
        { p: `<p class="formula">minimize Σ cost(robot, task)</p>` },
        { slide: 15, cap: "Multi-robot task allocation" },
        { p: `The project solves it by brute force. With n robots there are n! possible assignments; the loop tries each permutation, sums the diagonal of the permuted matrix, and keeps the permutation with the smallest total. Slide 16 says the quiet part out loud: with 3 robots brute force is feasible, larger fleets need better algorithms, and the core is constrained optimisation.` },
        { slide: 16, cap: "Python: small task allocation" },
        { p: `One detail in the code is worth an exam mark. The update is a strict <code>if total &lt; best_cost</code>, so an equal-cost permutation arriving later does not replace the incumbent. In the demo, <code>(1, 0, 2)</code> and <code>(1, 2, 0)</code> both total 13 — 4 + 5 + 4 and 4 + 3 + 6 — and the program prints the first one it met, which is <code>(1, 0, 2)</code>, exactly as slide 28 shows. Ties are broken by enumeration order, not by any tie-breaking rule.` },
        { p: `Slide 17 lists the conflicts that no single-robot planner sees: two robots entering a narrow path together, robots competing for one charger, local avoidance producing global congestion, and communication delay desynchronising decisions. The answers are to share maps and plans, prioritise critical routes, use a coordinator or negotiation, and keep safety distance with emergency-stop rules. Coordination is the core of multi-agent systems.` },
        { slide: 17, cap: "Multi-agent conflicts" },
      ],
      keypoints: [
        `<b>Matrix semantics:</b> rows are robots, columns are tasks, smaller is cheaper, one task per robot.`,
        `<b>n! not n²:</b> three robots give six candidate assignments — cheap; a fleet does not.`,
        `<b>Strict less-than</b> means the first minimal permutation wins, so ties are resolved by enumeration order.`,
        `<b>Local greed is not global optimum.</b> Each robot's shortest path can congest the corridor for everyone.`,
      ],
      code: {
        file: "ai_week8_integrated_ai_project.py",
        lines: "lines 74–86",
        lang: "python",
        src: `def allocate_multi_robot_tasks(cost_matrix):
    """Brute-force assignment for a small classroom example."""
    n = len(cost_matrix)
    best_perm = None
    best_cost = float("inf")

    for perm in itertools.permutations(range(n)):
        total = sum(cost_matrix[i][perm[i]] for i in range(n))
        if total < best_cost:
            best_perm = perm
            best_cost = total

    return best_perm, best_cost`,
        note: `<code>perm[i]</code> is the task given to robot i, so <code>cost_matrix[i][perm[i]]</code> reads one cell per robot and the sum is the fleet's total cost. The demo matrix (lines 105–109) is <code>[[7, 4, 6], [5, 8, 3], [6, 5, 4]]</code>.`,
      },
      questions: [
        {
          id: "w8.q8",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `The demo cost matrix is <code>[[7, 4, 6], [5, 8, 3], [6, 5, 4]]</code> (rows are robots, columns are tasks). The program returns the assignment <code>(1, 0, 2)</code>. What is its total cost?`,
          answer: 13,
          tol: 0.01,
          unit: "total cost",
          steps: [
            "Robot 0 takes task 1: cost 4",
            "Robot 1 takes task 0: cost 5",
            "Robot 2 takes task 2: cost 4",
            "Total = 4 + 5 + 4 = 13",
          ],
          explain: `Read each cell as robot-then-task. The alternative <code>(1, 2, 0)</code> also totals 13 (4 + 3 + 6), so this instance has two optimal assignments; the program prints the first one it reaches.`,
        },
        {
          id: "w8.q9",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `Two permutations of the demo matrix total 13: <code>(1, 0, 2)</code> and <code>(1, 2, 0)</code>. The printed result is <code>(1, 0, 2)</code>. Why?`,
          options: [
            {
              text: `Because the comparison on line 82 is a strict less-than, so an equal total found later never replaces the current best.`,
              correct: true,
              why: `Correct. <code>itertools.permutations</code> walks the tuples in a fixed order beginning with (0, 1, 2), so the first 13-cost permutation is kept and the tie is never revisited.`,
            },
            {
              text: `Because the function re-sorts the permutation before returning it.`,
              correct: false,
              why: `There is no sorting call. Line 86 returns <code>best_perm</code> exactly as the loop stored it.`,
            },
            {
              text: `Because <code>(1, 2, 0)</code> would assign two robots to the same task.`,
              correct: false,
              why: `Every permutation of range(n) is a bijection, so one task per robot is guaranteed by construction.`,
            },
            {
              text: `Because it has the smallest value in the first column.`,
              correct: false,
              why: `The comparison uses the whole-row total, not a single column. <code>(1, 2, 0)</code> reads column 0 only at robot 2.`,
            },
          ],
          explain: `A strict less-than makes the algorithm keep the first optimum it encounters. With a non-strict comparison it would keep the last one instead and print <code>(1, 2, 0)</code> — same cost, different tie-break.`,
        },
      ],
    },

    {
      id: "s5",
      num: "05",
      title: "Ethics: can does not mean should",
      goal:
        "Convert safety, privacy, fairness and human oversight into checkable requirements that gate every action.",
      exam:
        "Paper C V.2 (a) · 4 marks — a learned safe/unsafe screen is the trained form of this gate.",
      slides: [
        { n: 18, cap: "AI ethics: can does not mean should" },
        { n: 19, cap: "Privacy: what should the robot not know" },
        { n: 20, cap: "Fairness must be measurable" },
        { n: 21, cap: "Human oversight" },
        { n: 22, cap: "Python: safety and ethics check" },
      ],
      flow: [
        { p: `Slide 18 is a three-column checklist. <b>Safety</b>: do not hit people, do not speed through crowds, stop when abnormal conditions occur. <b>Privacy</b>: collect less, store less, allow anonymisation, allow deletion. <b>Fairness</b>: avoid large service gaps across areas, do not repeatedly ignore underserved users, and keep rules explainable. Its summary is the sentence to quote in an exam: <b>trustworthy AI = capability + boundaries + accountability</b>.` },
        { slide: 18, cap: "AI ethics: can does not mean should" },
        { p: `Slide 19 asks the sharper question — what should the robot <i>not</i> know? The risks are concrete: cameras may capture faces, route logs may reveal habits, voice commands may contain personal information, and logs may be misused. The design principles follow from the risks: do not store face images by default, keep only task-required information, encrypt sensitive data, support review, deletion and human appeal. The closing line is the design rule: the best privacy protection is not collecting unnecessary data.` },
        { slide: 19, cap: "Privacy: what should the robot not know" },
        { p: `Slide 20 refuses vague fairness. Fairness must be measured: define metrics, for example average wait time by area, treat large gaps as a signal that scheduling must change, and keep monitoring, because fairness is ongoing rather than a one-time test.` },
        { slide: 20, cap: "Fairness must be measurable" },
        { p: `Slide 21 makes automation interruptible. Humans intervene when a high-risk situation is detected, when sensors disagree, on a user complaint or task anomaly, and when the robot cannot decide what to do next. The system must therefore provide an emergency stop, decision records and explanations, human approval for high-risk actions, and traceable logs. Humans are part of the safety boundary, not an afterthought.` },
        { slide: 21, cap: "Human oversight" },
        { p: `Slide 22 turns all of it into four boolean expressions. The project's <code>audit_decision</code> is the same idea: pedestrian safety checks that speed stays at or below 1.5, privacy checks that face images are not stored, fairness checks that the served-area wait gap is at most 5, oversight checks that an operator can stop the robot. Then <code>approved</code> is the conjunction of all four. The slide is careful about what this is worth: it does not replace real ethical assessment, but it shows that principles can become checkable requirements, and every action should pass a safety gate.` },
        { slide: 22, cap: "Python: safety and ethics check" },
      ],
      keypoints: [
        `<b>Three columns, three duties:</b> safety, privacy, fairness — plus oversight, which makes them enforceable.`,
        `<b>Privacy by not collecting.</b> The cheapest data to protect is the data you never stored.`,
        `<b>Fairness needs a metric.</b> “Average wait time by area” can be measured and compared; “be fair” cannot.`,
        `<b>Thresholds are design choices.</b> 1.5 m/s, 5 minutes, no face storage — these are the project's numbers, and they are arguable.`,
      ],
      code: {
        file: "ai_week8_integrated_ai_project.py",
        lines: "lines 62–71",
        lang: "python",
        src: `def audit_decision(decision):
    """A tiny safety/ethics checklist."""
    checks = {
        "pedestrian_safety": decision["speed"] <= 1.5,
        "privacy": not decision["stores_face_images"],
        "fairness": decision["served_area_wait_gap"] <= 5,
        "human_oversight": decision["can_stop_by_operator"],
    }
    checks["approved"] = all(checks.values())
    return checks`,
        note: `Line 70 evaluates <code>all(checks.values())</code> while <code>checks</code> still holds only the four named tests, then stores the result under <code>approved</code>. The demo decision (lines 114–119) is speed 1.2, no face images, wait gap 3.5, operator stop allowed — every test passes, so the run prints <code>approved: True</code>.`,
      },
      questions: [
        {
          id: "w8.q10",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `In <code>audit_decision</code>, suppose only <code>served_area_wait_gap</code> were changed to 6.0 and everything else stayed as in the demo. What would the function return?`,
          options: [
            {
              text: `The same four keys with fairness False, and approved False.`,
              correct: true,
              why: `Correct. 6.0 &lt;= 5 is False, so <code>fairness</code> fails; <code>all()</code> then makes <code>approved</code> False while the other three checks stay True.`,
            },
            {
              text: `An exception, because a failing check has no value.`,
              correct: false,
              why: `Each entry is a comparison, so it evaluates to False rather than raising. Nothing here can throw.`,
            },
            {
              text: `approved True, because three of four checks still pass.`,
              correct: false,
              why: `<code>all()</code> is a conjunction, not a majority vote. One False is enough.`,
            },
            {
              text: `It would drop the fairness key from the dictionary.`,
              correct: false,
              why: `The key is always created on line 67; only its boolean value changes.`,
            },
          ],
          explain: `The audit is a gate: four tests, one conjunction. This is also the honest weakness of the approach — a single hard threshold decides, so the threshold itself must be defensible.`,
        },
        {
          id: "w8.q11",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Slide 19 states the strongest privacy principle of the week. Which option states it?`,
          options: [
            {
              text: `Do not collect unnecessary data — the best protection is not collecting it at all.`,
              correct: true,
              why: `Correct. The slide's closing line is exactly this, and its first design principle is not storing face images by default.`,
            },
            {
              text: `Collect everything, then encrypt it.`,
              correct: false,
              why: `Encryption is one of the slide's principles, but it is listed after “keep only task-required information”, and it does not justify collecting more.`,
            },
            {
              text: `Store logs forever so behaviour can always be audited.`,
              correct: false,
              why: `The slide asks for review, deletion and human appeal — the opposite of permanent storage.`,
            },
            {
              text: `Anonymise by deleting the logs at the end of each day.`,
              correct: false,
              why: `Anonymisation is mentioned, but the principle stated as best protection is not collecting in the first place.`,
            },
          ],
          explain: `Slide 19 lists the risks first (faces, habits in route logs, personal data in voice commands, misuse of logs) and then the principle that removes most of them: collect less.`,
        },
      ],
    },

    {
      id: "s6",
      num: "06",
      title: "One system, many methods",
      goal:
        "Connect language, perception, reasoning, decision, learning and ethics into one explainable program, and report each output block as one module.",
      exam:
        "Paper C V.1 · 10 marks — six methods, one delivery problem; V.2 · 10 marks — ML predicting time and risk.",
      slides: [
        { n: 23, cap: "Integrated system architecture" },
        { n: 24, cap: "How all 8 weeks fit one project" },
        { n: 25, cap: "From command to action" },
        { n: 26, cap: "How to run the integrated program" },
        { n: 27, cap: "Four functions in the program" },
        { n: 28, cap: "How to explain the output" },
      ],
      flow: [
        { p: `Slide 23 gives the architecture in one sentence: a complete AI system is a chain from input and understanding to reasoning, decision, execution and learning.` },
        { slide: 23, cap: "Integrated system architecture" },
        { p: `Slide 24 fills the chain with the course: Week 1 defines robot, environment and goal; Week 2 finds routes and satisfies constraints; Week 3 handles dynamic obstacles and generates plans; Week 4 explains route choices with rules; Week 5 handles sensor and environment uncertainty; Week 6 acts for utility and long-term reward; Week 7 predicts time and risk from historical data; Week 8 connects the complete system.` },
        { slide: 24, cap: "How all 8 weeks fit one project" },
        { p: `Slide 25 numbers the loop in seven steps: receive the natural-language command, parse the task fields, select a robot, plan and assess risk, execute and log, run the safety and ethics audit, report results. The promised outputs are a route, a risk, an explanation and a log. Note the order — the audit is a gate on the finished action, not a preliminary remark.` },
        { slide: 25, cap: "From command to action" },
        { p: `Slide 26 is the practical part. The file is <code>ai_week8_integrated_ai_project.py</code>, it uses only the Python standard library, and it shows command parsing, robot selection, task allocation and the ethics audit. The slide's abbreviated output is a task line, “chosen robot: R1”, an assignment tuple, and “approved: True”. The goal is complete system logic, not complex code.` },
        { slide: 26, cap: "How to run the integrated program" },
        { p: `Slide 27 names the four functions and what each one answers: <code>parse_delivery_command</code> converts natural language into a structured task; <code>choose_robot</code> chooses by distance, risk and battery; <code>allocate_multi_robot_tasks</code> assigns multiple tasks to multiple robots; <code>audit_decision</code> checks safety, privacy, fairness and oversight. The slide's summary is the thesis of the week: an integrated system is simple modules connected correctly.` },
        { slide: 27, cap: "Four functions in the program" },
        { p: `Robot selection deserves its own line of arithmetic, because it is the only place where three different considerations are traded off. The cost is distance plus five times the risk plus a battery penalty that only starts once the battery drops below 30. On the demo fleet, R1 costs 2.6, R2 costs 2.8 and R3 costs 3.2, so R1 is chosen. R2 is the closest robot at 1.3, yet it loses: its risk of 0.30 contributes 1.5, while R1's 0.12 contributes only 0.6. Being close is not enough if the route is risky.` },
        { p: `Slide 28 closes the reporting side of the project: each output block maps to one AI module, so the demo is presented by modules rather than by lines of code.` },
        { slide: 28, cap: "How to explain the output" },
      ],
      keypoints: [
        `<b>Seven steps, one loop:</b> command → fields → robot → plan and risk → execute and log → audit → report.`,
        `<b>Each output block maps to one module</b> — that mapping is how you present the project.`,
        `<b>Cost = distance + 5 × risk + battery penalty</b>, with the penalty active only below 30% battery.`,
        `<b>Closest is not best.</b> R2 wins on distance and loses on risk.`,
      ],
      code: {
        file: "ai_week8_integrated_ai_project.py",
        lines: "lines 45–59",
        lang: "python",
        src: `def choose_robot(robots, task_location):
    """Assign a robot by simple total cost: distance + risk + battery penalty."""
    best = None
    best_cost = float("inf")

    for robot in robots:
        distance = robot["distance_to_" + task_location]
        risk = robot["risk"]
        battery_penalty = max(0, 30 - robot["battery"]) / 10
        cost = distance + 5 * risk + battery_penalty
        if cost < best_cost:
            best = robot["name"]
            best_cost = cost

    return best, round(best_cost, 2)`,
        note: `Line 51 builds the dictionary key from the location, so <code>choose_robot(robots, "library")</code> reads <code>distance_to_library</code>. Line 53 is a hinge: <code>max(0, 30 - battery) / 10</code> is 0 for every robot above 30%, which is why all three penalties in the demo are 0 and the decision is made by distance and risk alone. Line 59 rounds only for printing; the comparison uses the unrounded value.`,
      },
      questions: [
        {
          id: "w8.q12",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Robot R2 in the demo has distance 1.3, risk 0.30 and battery 42. Using the project's cost rule, what is R2's total cost?`,
          answer: 2.8,
          tol: 0.01,
          unit: "cost",
          steps: [
            "battery_penalty = max(0, 30 − 42) / 10 = 0 / 10 = 0",
            "distance term = 1.3",
            "risk term = 5 × 0.30 = 1.5",
            "cost = 1.3 + 1.5 + 0 = 2.80",
          ],
          explain: `The battery is above 30, so the penalty is switched off entirely — do not write a negative penalty. R2's 2.80 loses to R1's 2.60, which is the point of the question: 0.7 of distance advantage is eaten by 0.9 of extra risk.`,
        },
        {
          id: "w8.q13",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `R1 costs 2.6 with distance 2.0 and risk 0.12; R2 costs 2.8 with distance 1.3 and risk 0.30. What does this comparison demonstrate about the design of <code>choose_robot</code>?`,
          options: [
            {
              text: `The weight of 5 on risk makes a risky route expensive enough to lose to a longer but safer one.`,
              correct: true,
              why: `Correct. R2 saves 0.7 on distance but pays 0.9 more on risk (1.5 versus 0.6), so R1 wins by 0.2.`,
            },
            {
              text: `The nearest robot is always selected, because distance is listed first.`,
              correct: false,
              why: `The terms are added, so order does not matter. R2 is nearest and is not selected.`,
            },
            {
              text: `Battery decided the outcome, because R2 has less charge.`,
              correct: false,
              why: `Both batteries are above 30, so both penalties are 0. Battery had no effect in this demo.`,
            },
            {
              text: `The function is non-deterministic and could equally return R2.`,
              correct: false,
              why: `The loop is deterministic and the costs differ by 0.2, so R1 is chosen every run.`,
            },
          ],
          explain: `A weighted sum lets a designer state a preference — here, that a 0.01 increase in risk is worth 0.05 of distance. Slide 27 describes the function exactly this way: distance, risk and battery.`,
        },
      ],
    },

    {
      id: "s7",
      num: "07",
      title: "Assessment, review, takeaway",
      goal:
        "Judge the finished project against the five assessment criteria and recall the eight-week thread in one list.",
      exam:
        "Paper C Section V · 20 of 100 marks — the two integrated questions, marked on runnable + explainable + bounded.",
      slides: [
        { n: 29, cap: "Quick class quiz" },
        { n: 30, cap: "Final project assessment" },
        { n: 31, cap: "Common student project problems" },
        { n: 32, cap: "AIMA review: how an agent acts" },
        { n: 33, cap: "Eight-week course summary" },
        { n: 34, cap: "What to learn next" },
        { n: 35, cap: "Final takeaway" },
      ],
      flow: [
        { p: `The class quiz on slide 29 is a fast self-check, and its four answers are the spine of the week: NLP parses user tasks (not motors, not image grey levels), localization answers “where am I?”, the key multi-agent issue is coordination, and privacy means collecting only necessary data. If any of those four feels uncertain, the relevant section above is the one to reread.` },
        { slide: 29, cap: "Quick class quiz" },
        { p: `Slide 30 lists what the final project is marked on: clear problem formulation (environment, state, action, goal), logical integration of search, reasoning, probability and learning, runnable Python whose outputs demonstrate the modules, a clear explanation organised around the robot task, and safety and ethics covering privacy, fairness, safety and oversight. The summary line is the criterion in three words: <b>runnable + explainable + bounded</b>.` },
        { slide: 30, cap: "Final project assessment" },
        { p: `Slide 31 collects the failure modes seen in student projects: code that never defines states and actions, algorithms that sit side by side without connecting, unclear inputs and outputs, complexity prioritised over explainability, and ignored failure and safety boundaries. The fixes are equally concrete: draw the system flow first, give each module one clear task, make outputs explainable, and build a small runnable system before expanding it.` },
        { slide: 31, cap: "Common student project problems" },
        { p: `Slide 32 returns to the AIMA definition: an agent uses perception and knowledge to choose actions that better achieve its goals. What it knows is maps, rules, probabilities and data. How it thinks is search, reasoning, decision and learning. How it acts is planning, control, coordination and safe execution. Three columns — the same shape as slide 10, one level up.` },
        { slide: 32, cap: "AIMA review: how an agent acts" },
        { p: `Slide 33 is the eight-week thread, and it is worth memorising as a list: agents act in environments; search finds paths among possible actions; planning and games handle dynamic settings; logic explains rules and conclusions; probability supports reasoning under uncertainty; decision and RL optimise long-term reward; ML and neural networks learn from data; and complete systems connect language, perception, coordination and ethics.` },
        { slide: 33, cap: "Eight-week course summary" },
        { p: `Slide 34 points forward to advanced search, CSP, planning, logical reasoning, probabilistic models, neural networks, deep learning, reinforcement learning, robotics, NLP, multi-agent systems and AI safety — with the closing advice to make a small project work first, then scale up.` },
        { slide: 34, cap: "What to learn next" },
        { p: `Slide 35 is the last word. AI is not one isolated model; it reliably connects perception, knowledge, reasoning, learning and action. A deployable system should work, explain itself, support oversight, and respect boundaries.` },
        { slide: 35, cap: "Final takeaway" },
      ],
      keypoints: [
        `<b>Marked on:</b> formulation, integration, runnable code, explanation, and safety and ethics.`,
        `<b>Runnable + explainable + bounded.</b>`,
        `<b>The usual mistakes are integration mistakes,</b> not algorithmic ones — disconnected modules and unclear boundaries.`,
        `<b>The through-line of the course:</b> represent the world, evaluate actions, improve decisions.`,
      ],
      code: {
        file: "expected output, ai_week8_integrated_ai_project.py",
        lines: "run with python",
        lang: "text",
        src: `1. Natural language command
Task(intent='deliver', item='textbook', pickup='Library', dropoff='Engineering Building', room='202')

2. Robot selection
chosen robot: R1 cost: 2.6

3. Multi-robot assignment
assignment: (1, 0, 2) total cost: 13

4. Safety and ethics audit
{'pedestrian_safety': True, 'privacy': True, 'fairness': True, 'human_oversight': True, 'approved': True}

5. Final action
R1 starts delivery: textbook -> Engineering Building, room=202`,
      },
      questions: [
        {
          id: "w8.q14",
          tag: "Exam skill",
          type: "mcq",
          marks: 2,
          prompt: `A student submits a long program that runs, but the demo prints nothing, and the report never mentions safety or fairness. Which assessment criteria from slide 30 are failed?`,
          options: [
            {
              text: `Runnable Python whose outputs demonstrate the modules, and safety and ethics — the project is not explainable or bounded.`,
              correct: true,
              why: `Correct. Slide 30 asks for outputs that demonstrate module functions and for privacy, fairness, safety and oversight to be addressed.`,
            },
            {
              text: `Only the problem formulation, because states and actions were not listed.`,
              correct: false,
              why: `Nothing in the scenario says the formulation is missing; the failure described is silent output and no ethics.`,
            },
            {
              text: `None — a program that runs satisfies the criteria on its own.`,
              correct: false,
              why: `Slide 30's summary is runnable <i>plus</i> explainable <i>plus</i> bounded, and slide 31 lists “inputs and outputs are unclear” as a common problem.`,
            },
            {
              text: `Only the logical integration, because Week 2–7 algorithms are absent.`,
              correct: false,
              why: `The scenario says nothing about missing algorithms; the visible failure is unexplained output and no safety discussion.`,
            },
          ],
          explain: `Present by modules, not by lines of code: show the task, the chosen robot with its cost, the assignment with its total, and the audit dictionary. Each printed block is evidence for one criterion.`,
        },
      ],
    },
  ],
};
