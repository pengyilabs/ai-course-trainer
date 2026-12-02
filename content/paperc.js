/* Paper C — the real final examination, made interactive.
   Wording, marks and answers come from:
     Chapter 11/AI_Fundamentals_Final_Exam_C_English.pdf
     Chapter 11/AI_Fundamentals_Final_Exam_C_Answer_Key_English.pdf
   Section V is free text in the real paper; here each required point is
   turned into one choice so the paper can be marked automatically. */

/* Paper C asks III.3 once, with the tree given in the stem, then splits it into
   (a) the left MIN, (b) the right MIN and (c) the MAX root. Each part repeats
   the stem here, otherwise a card looks like it is missing its figure. */
const MINIMAX_TREE = `
  <p>At the root MAX node the robot chooses <b>through the square</b> or <b>around the teaching building</b>. At each following MIN node the environment picks the unfavourable outcome. The leaf numbers are utilities for the robot; larger is better.</p>
  <svg class="q-tree" viewBox="0 0 360 152" role="img" aria-label="Game tree: a MAX root over two MIN nodes, leaves 9 and 3 on the left and 7 and 6 on the right">
    <line class="edge" x1="180" y1="36" x2="90" y2="74"/>
    <line class="edge" x1="180" y1="36" x2="270" y2="74"/>
    <line class="edge" x1="90" y1="92" x2="48" y2="126"/>
    <line class="edge" x1="90" y1="92" x2="132" y2="126"/>
    <line class="edge" x1="270" y1="92" x2="228" y2="126"/>
    <line class="edge" x1="270" y1="92" x2="312" y2="126"/>
    <circle class="node" cx="180" cy="20" r="17"/>
    <circle class="node" cx="90" cy="74" r="17"/>
    <circle class="node" cx="270" cy="74" r="17"/>
    <text class="lbl" x="180" y="24" text-anchor="middle">MAX</text>
    <text class="lbl" x="90" y="78" text-anchor="middle">MIN</text>
    <text class="lbl" x="270" y="78" text-anchor="middle">MIN</text>
    <text class="leaf" x="48" y="144" text-anchor="middle">9</text>
    <text class="leaf" x="132" y="144" text-anchor="middle">3</text>
    <text class="leaf" x="228" y="144" text-anchor="middle">7</text>
    <text class="leaf" x="312" y="144" text-anchor="middle">6</text>
  </svg>
  <p class="q-tree-cap">Left MIN: through the square (leaves 9, 3) · right MIN: around the teaching building (leaves 7, 6)</p>`;

/* III.1 and III.2 also give their data once, in the stem, then ask for the
   totals, the winner and the reason. Each part repeats the data it needs. */
const UCS_STEM = `
  <p>These are the only feasible complete candidate routes from S to G, and all edge costs are non-negative:</p>
  <ul class="q-routes">
    <li><b>P1</b> S–A–D–G · edge costs 4, 1, 3</li>
    <li><b>P2</b> S–B–E–G · edge costs 2, 5, 2</li>
    <li><b>P3</b> S–C–F–G · edge costs 3, 2, 2</li>
  </ul>`;

const ASTAR_STEM = `
  <p>The A* frontier contains exactly these three nodes, where g is the accumulated path cost and h the estimated cost to the goal:</p>
  <ul class="q-routes">
    <li><b>A</b> g = 2, h = 7</li>
    <li><b>B</b> g = 5, h = 2</li>
    <li><b>C</b> g = 4, h = 4</li>
  </ul>`;

/* III.4 states the three probabilities once, above part (a), and the four
   route utilities once, inside part (b). Each card repeats what it uses,
   otherwise a card looks like it is missing the numbers it asks about. */
const BAYES_STEM = `
  <p>Given <b>P(rain) = 0.40</b>, <b>P(wet road | rain) = 0.75</b> and <b>P(wet road | no rain) = 0.25</b>. The robot observes a wet road.</p>`;

const EU_STEM = BAYES_STEM + `
  <p>Each route has <b>two outcomes</b>, rain and no rain. The table gives the utility of a route <i>in that outcome</i> — two numbers per route, not one total:</p>
  <table class="q-util">
    <tr><th>Route</th><th>rain</th><th>no rain</th></tr>
    <tr><td>Outdoor</td><td>3</td><td>9</td></tr>
    <tr><td>Corridor</td><td>7</td><td>6</td></tr>
  </table>
  <p>Expected utility weighs each outcome by its probability: <b>EU(route) = Σ P(outcome | wet road) × U(route, outcome)</b>.</p>`;

/* III.5 gives its constants once too. The six cards walk one chain, so each
   card repeats the setup and names the quantity it carries in from the one
   before. */
const LOGISTIC_STEM = `
  <p>The example is <b>x = 2</b>, <b>y = 1</b>, with <b>w = 0.3</b>, <b>b = 0</b> and <b>η = 0.1</b>. Use <b>p = sigmoid(0.6) ≈ 0.646</b>. Each step uses the result of the previous one.</p>`;

/* V.2 names its five historical fields once, in the stem. */
const HIST_STEM = `
  <p>The historical records hold route distance, weather, congestion level, actual delivery time, and whether a route was safe.</p>`;

/* Section IV is code reading: the listing is printed on every card that asks
   about it, not only on the first. */
const CODE_41 = `state = {"battery_low": 1, "person_ahead": 1}

def choose(s):
    if s["person_ahead"] == 1:
        return "stop"
    if s["battery_low"] == 1:
        return "charge"
    return "move"

print(choose(state))
state["person_ahead"] = 0
print(choose(state))`;

const CODE_42 = `nodes = {"A": (2, 5), "B": (4, 2), "C": (3, 4)}
scores = {name: g + h for name, (g, h) in nodes.items()}
best = min(scores, key=scores.get)
print(scores)
print(best)`;

const CODE_43 = `Q = 3.0
r = 0.0
gamma = 0.8
next_best = 5.0
alpha = 0.5

target = r + gamma * next_best
Q = Q + alpha * (target - Q)
print(target, Q)`;

window.PAPERC = {
  id: "paperc",
  title: "Paper C — the real final exam",
  subtitle: "The professor's Paper C in its own wording, with the official answer key behind every check.",
  durationMin: 120,
  total: 100,
  intro:
    "This is the actual Paper C you will sit, not a lookalike. Every question is quoted from the paper, the order is the paper's order, and every answer is taken from the official answer key. Calculations are broken into one box per quantity the key asks for, so you can follow the procedure step by step. Section V is written prose in the real exam; here each point the marker looks for is one choice, and the explanation names the point.",
  chips: ["120 minutes", "5 sections", "62 checks", "Official answer key"],
  sections: [
    {
      roman: "I",
      title: "Multiple choice",
      blurb: "Ten questions. Select ONE best answer, exactly as on the paper.",
      questions: [
        {
          id: "pc1",
          num: "1",
          marks: 2,
          type: "mcq",
          prompt: `A robot observes “low battery” and “congestion ahead” and follows a predefined “if … then …” rule to recharge first. Which approach does this best illustrate?`,
          options: [
            { text: "Rule-based inference", correct: true, why: "Correct. Facts are matched against stored IF–THEN rules and a conclusion or action is produced." },
            { text: "Regression prediction", correct: false, why: "Regression fits a numeric curve to data; it does not test conditions against rules." },
            { text: "Reinforcement learning", correct: false, why: "Reinforcement learning learns from rewards after acting. Here the rule is already written." },
            { text: "Clustering", correct: false, why: "Clustering groups unlabelled examples by similarity. No grouping happens here." },
          ],
          explain: `The key fact is the phrase “predefined if … then … rule”: that is rule-based inference — facts matched against stored rules, with nothing learned — which is the idea Module 4 opens with, and Module 4 step 5 runs it as forward chaining.`,
        },
        {
          id: "pc2",
          num: "2",
          marks: 2,
          type: "mcq",
          prompt: `Each movement on a finite, unweighted map costs 1, and the goal is reachable. Which method is guaranteed to find a path using the fewest moves?`,
          options: [
            { text: "DFS", correct: false, why: "Depth-first search dives down one branch and can return a very long route even when a short one exists." },
            { text: "BFS", correct: true, why: "Correct. Breadth-first search expands by depth, so the first goal it reaches is at the smallest number of moves." },
            { text: "Minimax", correct: false, why: "Minimax chooses moves against a worst-case opponent; it is not a shortest-path method." },
            { text: "Logistic regression", correct: false, why: "Logistic regression classifies; it does not search a map." },
          ],
          explain: `When every step costs the same, fewest moves = lowest cost, and BFS finds the shallowest goal first.`,
        },
        {
          id: "pc3",
          num: "3",
          marks: 2,
          type: "mcq",
          prompt: `When roads have different travel costs, what determines the expansion priority in UCS?`,
          options: [
            { text: "Most steps already taken", correct: false, why: "That would reward deep paths, not cheap ones — closer to depth-first behaviour." },
            { text: "Largest heuristic h", correct: false, why: "UCS ignores h. Prioritising h is greedy best-first search." },
            { text: "Smallest accumulated cost g", correct: true, why: "Correct. UCS always expands the frontier node with the lowest cost so far, g(n)." },
            { text: "Shortest straight-line distance to the goal", correct: false, why: "That is a heuristic h, so this describes greedy or A*, not UCS." },
          ],
          explain: `UCS orders the frontier by g alone; the first goal it removes is therefore the cheapest complete route.`,
        },
        {
          id: "pc4",
          num: "4",
          marks: 2,
          type: "mcq",
          prompt: `In A*, f(n) = g(n) + h(n). What does g(n) mean?`,
          options: [
            { text: "Estimated cost from n to the goal", correct: false, why: "That is h(n), the heuristic estimate of the remaining cost." },
            { text: "Accumulated cost from the start to n", correct: true, why: "Correct. g(n) is the real cost already paid to reach n from the start node." },
            { text: "Reward obtained at the goal", correct: false, why: "Reward is a reinforcement-learning quantity, not part of f = g + h." },
            { text: "Next sensor reading", correct: false, why: "Sensor data is input to the agent, not a term in the A* evaluation function." },
          ],
          explain: `f(n) = g(n) + h(n) = cost already spent + estimated cost still to go.`,
        },
        {
          id: "pc5",
          num: "5",
          marks: 2,
          type: "mcq",
          prompt: `In Minimax, the root is MAX and the next layer is MIN. Why does MAX account for MIN's response?`,
          options: [
            { text: "The opponent or environment may produce an unfavorable outcome", correct: true, why: "Correct. MIN is assumed to choose the reply that is worst for MAX, so MAX must plan against it." },
            { text: "All actions are equally good", correct: false, why: "If all actions were equal there would be nothing to decide." },
            { text: "The algorithm compares path length only", correct: false, why: "Minimax compares utility values from the leaves, not path lengths." },
            { text: "MIN always helps MAX", correct: false, why: "MIN is the adversary: by definition it minimises MAX's utility." },
          ],
          explain: `Minimax assumes the worst-case reply. That is why MAX backs up the minimum over MIN's children before choosing its own maximum.`,
        },
        {
          id: "pc6",
          num: "6",
          marks: 2,
          type: "mcq",
          prompt: `“The robot can deliver the textbook only after collecting it” expresses which property of a planning action?`,
          options: [
            { text: "Image-classification label", correct: false, why: "A label describes a category of image; it says nothing about what must be true before acting." },
            { text: "Learning rate", correct: false, why: "A learning rate controls gradient-step size; it has no role in planning conditions." },
            { text: "Precondition", correct: true, why: "Correct. “Only after collecting it” is a condition that must hold before the deliver action is legal." },
            { text: "Random noise", correct: false, why: "Noise is uncertainty in a signal, not a requirement on an action." },
          ],
          explain: `A precondition is what must already be true; an effect is what changes afterwards. Collecting the book is the precondition for delivering it.`,
        },
        {
          id: "pc7",
          num: "7",
          marks: 2,
          type: "mcq",
          prompt: `Given the fact “a person is ahead” and the rule “if a person is ahead, the robot must slow down,” inferring “the robot must slow down” is an example of:`,
          options: [
            { text: "Forward chaining", correct: true, why: "Correct. Known facts trigger a rule whose conclusion becomes a new fact." },
            { text: "Gradient descent", correct: false, why: "Gradient descent adjusts parameters to reduce a loss; no parameters are involved here." },
            { text: "Bayesian sampling", correct: false, why: "Sampling estimates probabilities; this inference is certain, not probabilistic." },
            { text: "Time regression", correct: false, why: "That would predict a time value from data, not derive a rule conclusion." },
          ],
          explain: `Data-driven reasoning: fact → matching rule → new fact. That is forward chaining.`,
        },
        {
          id: "pc8",
          num: "8",
          marks: 2,
          type: "mcq",
          prompt: `A robot receives a sensor reading suggesting that a road may be blocked. Which quantity is directly updated by Bayesian inference?`,
          options: [
            { text: "Set the learning rate", correct: false, why: "The learning rate belongs to training, not to belief updating." },
            { text: "Update the probability that the road is blocked", correct: true, why: "Correct. Bayes' rule turns the prior and the sensor likelihood into a posterior probability." },
            { text: "Change the map coordinate system", correct: false, why: "Coordinates are geometry; evidence changes beliefs, not axes." },
            { text: "Directly output the shortest path", correct: false, why: "Bayes gives probabilities. Finding a route still needs search or planning." },
          ],
          explain: `Bayesian inference updates a belief: P(blocked | reading) from P(blocked) and P(reading | blocked).`,
        },
        {
          id: "pc9",
          num: "9",
          marks: 2,
          type: "mcq",
          prompt: `Training on historical route length, congestion index, and delivery time to predict minutes is:`,
          options: [
            { text: "Regression", correct: true, why: "Correct. The target is a continuous number of minutes, which is a regression task." },
            { text: "Classification", correct: false, why: "Classification predicts a category. Minutes are continuous, not a class." },
            { text: "Adversarial game search", correct: false, why: "There is no opponent and no search tree; the model learns from historical rows." },
            { text: "Unsupervised clustering", correct: false, why: "The historical data already contains the answer (minutes), so the learning is supervised." },
          ],
          explain: `Predicting a number = regression; predicting a label or class = classification.`,
        },
        {
          id: "pc10",
          num: "10",
          marks: 2,
          type: "mcq",
          prompt: `In Q-learning, the discount factor γ mainly controls:`,
          options: [
            { text: "String length", correct: false, why: "γ is a number between 0 and 1; it has nothing to do with strings." },
            { text: "The contribution of future rewards to current action value", correct: true, why: "Correct. γ shrinks rewards further in the future, trading immediate against long-term value." },
            { text: "Grid-cell color", correct: false, why: "Appearance is irrelevant to the update rule." },
            { text: "Sensor alarm frequency", correct: false, why: "γ is part of the learning update, not a sensor setting." },
          ],
          explain: `target = r + γ · max Q(next). With γ near 0 the agent is short-sighted; near 1 it values the long run.`,
        },
      ],
    },

    {
      roman: "II",
      title: "True or false",
      blurb: "Five statements, exactly as on the paper. Decide, then read why.",
      questions: [
        {
          id: "pc11",
          num: "1",
          marks: 2,
          type: "tf",
          reason: true,
          answer: false,
          prompt: `DFS guarantees a minimum-total-cost route on every weighted map.`,
          options: [
            { text: "True", correct: false, why: "DFS returns the first route it stumbles on, which may be long and expensive." },
            { text: "False", correct: true, why: "Correct. DFS has no cost ordering, so it cannot guarantee a minimum-cost route." },
          ],
          explain: `Optimality on weighted maps requires expanding by cost, as UCS does. DFS only guarantees that some path is found, if one exists.`,
        },
        {
          id: "pc12",
          num: "2",
          marks: 2,
          type: "tf",
          reason: true,
          answer: true,
          prompt: `If h(n) is set to 0 for every A* node, the evaluation criterion becomes accumulated cost g(n).`,
          options: [
            { text: "True", correct: true, why: "Correct. f = g + 0 = g, which is exactly the UCS ordering." },
            { text: "False", correct: false, why: "Setting h to zero does not break A*; it removes the heuristic term, leaving g." },
          ],
          explain: `With h = 0, A* expands by g alone — that is Uniform Cost Search. It stays optimal but usually expands more nodes.`,
        },
        {
          id: "pc13",
          num: "3",
          marks: 2,
          type: "tf",
          reason: true,
          answer: true,
          prompt: `Alpha–Beta pruning aims to skip branches that cannot affect the Minimax decision.`,
          options: [
            { text: "True", correct: true, why: "Correct. Once a branch is proven worse than an already-available option, its remaining children cannot change the root value." },
            { text: "False", correct: false, why: "Pruning removes only provably irrelevant branches, never ones that could change the decision." },
          ],
          explain: `Pruning is safe because it discards branches whose value is already dominated. The final decision is identical to full Minimax.`,
        },
        {
          id: "pc14",
          num: "4",
          marks: 2,
          type: "tf",
          reason: true,
          answer: true,
          prompt: `A supervised classification model may output the probability that a route is “safe.”`,
          options: [
            { text: "True", correct: true, why: "Correct. A classifier such as logistic regression outputs P(safe), which is then thresholded." },
            { text: "False", correct: false, why: "Probabilistic classifiers routinely output a probability, not just a hard label." },
          ],
          explain: `The model gives P(safe | features); the decision rule (for example, accept above 0.8) is a separate choice.`,
        },
        {
          id: "pc15",
          num: "5",
          marks: 2,
          type: "tf",
          reason: true,
          answer: false,
          prompt: `A Q-value in reinforcement learning reflects only the immediate reward and not future rewards.`,
          options: [
            { text: "True", correct: false, why: "That describes a myopic value; Q-learning deliberately includes discounted future value." },
            { text: "False", correct: true, why: "Correct. Q(s, a) is the expected return: immediate reward plus γ times the best future value." },
          ],
          explain: `The update target is r + γ · max Q(s′, a′), so future rewards are included through γ.`,
        },
      ],
    },

    {
      roman: "III",
      title: "Calculations and algorithmic procedures",
      blurb:
        "One box per quantity the answer key asks for. The working under each box shows the procedure the marker expects.",
      questions: [
        {
          id: "pc16",
          marks: 1,
          type: "numeric",
          tag: "3.1 UCS · P1",
          context: UCS_STEM,
          prompt: `<b>Question 3.1 (a).</b> Candidate route P1 is S–A–D–G with consecutive edge costs 4, 1, 3. Calculate its total cost.`,
          answer: 8,
          tol: 0.01,
          unit: "cost",
          steps: ["P1 = 4 + 1 + 3", "= 8"],
          explain: `Add the three edges of P1: 4 + 1 + 3 = 8. The key awards 1 mark for this total.`,
        },
        {
          id: "pc17",
          marks: 1,
          type: "numeric",
          tag: "3.1 UCS · P2",
          context: UCS_STEM,
          prompt: `<b>Question 3.1 (b).</b> Candidate route P2 is S–B–E–G with costs 2, 5, 2. Calculate its total cost.`,
          answer: 9,
          tol: 0.01,
          unit: "cost",
          steps: ["P2 = 2 + 5 + 2", "= 9"],
          explain: `2 + 5 + 2 = 9. Another 1 mark in the key.`,
        },
        {
          id: "pc18",
          marks: 1,
          type: "numeric",
          tag: "3.1 UCS · P3",
          context: UCS_STEM,
          prompt: `<b>Question 3.1 (c).</b> Candidate route P3 is S–C–F–G with costs 3, 2, 2. Calculate its total cost.`,
          answer: 7,
          tol: 0.01,
          unit: "cost",
          steps: ["P3 = 3 + 2 + 2", "= 7"],
          explain: `3 + 2 + 2 = 7.`,
        },
        {
          id: "pc19",
          marks: 2,
          type: "mcq",
          tag: "3.1 UCS · choice",
          context: UCS_STEM,
          prompt: `<b>Question 3.1 (d).</b> Select the route with the lowest cost, as UCS would.`,
          options: [
            { text: "P1, cost 8", correct: false, why: "P1 costs 8, which is not the smallest of 8, 9 and 7." },
            { text: "P2, cost 9", correct: false, why: "P2 is the most expensive of the three." },
            { text: "P3, cost 7", correct: true, why: "Correct. 7 is the lowest complete-route cost, so UCS returns P3." },
            { text: "All three are equally good", correct: false, why: "Their totals differ, so they are not equal." },
          ],
          explain: `P3 is chosen because it is the lowest-cost complete route among the three listed candidates.`,
        },
        {
          id: "pc20",
          marks: 2,
          type: "mcq",
          tag: "3.1 UCS · justification",
          context: UCS_STEM,
          prompt: `<b>Question 3.1 (e).</b> Why does UCS choose that route?`,
          options: [
            { text: "Because it has the fewest edges", correct: false, why: "All three routes have three edges, so the count cannot decide." },
            { text: "Because it has the lowest total cost among the listed complete routes", correct: true, why: "Correct. UCS orders by accumulated cost, so the cheapest complete route wins." },
            { text: "Because its first edge is cheapest", correct: false, why: "A cheap first edge does not guarantee a cheap total; UCS compares totals." },
            { text: "Because UCS expands the largest heuristic first", correct: false, why: "UCS does not use a heuristic at all." },
          ],
          explain: `The reason that matters: lowest total cost, not fewest steps and not a heuristic.`,
        },
        {
          id: "pc21",
          marks: 1,
          type: "numeric",
          tag: "3.2 A* · f(A)",
          context: ASTAR_STEM,
          prompt: `<b>Question 3.2 (a).</b> A* frontier node A has g = 2, h = 7. Compute f(A).`,
          answer: 9,
          tol: 0.01,
          unit: "f",
          steps: ["f(A) = g + h = 2 + 7", "= 9"],
          explain: `A* evaluates f = g + h. For A: 2 + 7 = 9.`,
        },
        {
          id: "pc22",
          marks: 1,
          type: "numeric",
          tag: "3.2 A* · f(B)",
          context: ASTAR_STEM,
          prompt: `<b>Question 3.2 (b).</b> Node B has g = 5, h = 2. Compute f(B).`,
          answer: 7,
          tol: 0.01,
          unit: "f",
          steps: ["f(B) = 5 + 2", "= 7"],
          explain: `5 + 2 = 7, the smallest of the three f values.`,
        },
        {
          id: "pc23",
          marks: 1,
          type: "numeric",
          tag: "3.2 A* · f(C)",
          context: ASTAR_STEM,
          prompt: `<b>Question 3.2 (c).</b> Node C has g = 4, h = 4. Compute f(C).`,
          answer: 8,
          tol: 0.01,
          unit: "f",
          steps: ["f(C) = 4 + 4", "= 8"],
          explain: `4 + 4 = 8.`,
        },
        {
          id: "pc24",
          marks: 2,
          type: "mcq",
          tag: "3.2 A* · expand first",
          context: ASTAR_STEM,
          prompt: `<b>Question 3.2 (d).</b> Which node does A* expand first?`,
          options: [
            { text: "A, f = 9", correct: false, why: "9 is the largest of the three f values, so A waits." },
            { text: "B, f = 7", correct: true, why: "Correct. A* expands the smallest f first: 7 < 8 < 9." },
            { text: "C, f = 8", correct: false, why: "8 is smaller than 9 but larger than 7." },
            { text: "All three at once", correct: false, why: "A* expands one frontier node at a time." },
          ],
          explain: `Expand B first, because f(B) = 7 is the minimum of the three.`,
        },
        {
          id: "pc25",
          marks: 1,
          type: "mcq",
          tag: "3.2 A* · meaning",
          context: ASTAR_STEM,
          prompt: `<b>Question 3.2 (e).</b> What do g and h mean in f = g + h?`,
          options: [
            { text: "g is the estimated remaining cost and h is the cost already paid", correct: false, why: "Reversed. That swaps the two terms." },
            { text: "g is the accumulated cost from the start and h is the estimated cost to the goal", correct: true, why: "Correct. g is real cost so far; h is the heuristic estimate of what remains." },
            { text: "g is a reward and h is a discount", correct: false, why: "Those belong to reinforcement learning." },
            { text: "g is the goal node and h is the heuristic function", correct: false, why: "g is a number for a node, not the goal node itself." },
          ],
          explain: `f = actual cost from the start + estimated cost to the goal.`,
        },
        {
          id: "pc26",
          marks: 2,
          type: "numeric",
          tag: "3.3(a) · left MIN",
          context: MINIMAX_TREE,
          prompt: `<b>Question 3.3 (a).</b> The “through the square” branch ends in a MIN node with leaves 9 and 3. Compute that MIN value.`,
          answer: 3,
          tol: 0.01,
          unit: "utility",
          steps: ["MIN(9, 3) = 3"],
          explain: `<p><b>1.</b> This branch ends in a MIN node — the opponent moves next and decides which leaf you end up with.</p>
<p><b>2.</b> MIN always takes the smaller value, so between 9 and 3 it takes <b>3</b>.</p>
<p><b>3.</b> The 9 is never reachable: the opponent would not hand it to you.</p>
<p class="q-note">Left branch value: MIN(9, 3) = <b>3</b>.</p>`,
        },
        {
          id: "pc27",
          marks: 2,
          type: "numeric",
          tag: "3.3(b) · right MIN",
          context: MINIMAX_TREE,
          prompt: `<b>Question 3.3 (b).</b> The “around the teaching building” branch has MIN leaves 7 and 6. Compute that MIN value.`,
          answer: 6,
          tol: 0.01,
          unit: "utility",
          steps: ["MIN(7, 6) = 6"],
          explain: `<p><b>1.</b> This branch also ends in a MIN node, so the opponent chooses between 7 and 6.</p>
<p><b>2.</b> MIN takes the smaller value: <b>6</b>.</p>
<p><b>3.</b> The 7 is discarded for the same reason as the 9 above.</p>
<p class="q-note">Right branch value: MIN(7, 6) = <b>6</b>.</p>`,
        },
        {
          id: "pc28",
          marks: 2,
          type: "mcq",
          tag: "3.3(c) · MAX root",
          context: MINIMAX_TREE,
          prompt: `<b>Question 3.3 (c).</b> Using the two MIN values from (a) and (b), compute the MAX root value and choose the route.`,
          options: [
            { text: "Root = 6, choose around the teaching building", correct: true, why: "Correct. MAX(3, 6) = 6, so the building detour is selected." },
            { text: "Root = 3, choose through the square", correct: false, why: "3 is the smaller child; MAX would not pick it while 6 is available." },
            { text: "Root = 9, choose through the square", correct: false, why: "9 is a raw leaf that MIN would never allow; it is not a backed-up value." },
            { text: "Root = 7, choose around the teaching building", correct: false, why: "7 is also a raw leaf, not the MIN value of that branch." },
          ],
          explain: `MAX(3, 6) = 6. The route with MIN value 6 is the building detour — state both the value and the route.`,
          working: `<p>Score the leaves first, then climb: each MIN node keeps the smaller number, because the opponent moves there; the MAX root then keeps the larger of the two results.</p>
<svg class="q-backup" viewBox="0 0 360 160" role="img" aria-label="The tree with its values filled in: MAX root 6, left MIN 3, right MIN 6, over leaves 9 and 3 and leaves 7 and 6">
  <path class="edge" d="M180 36 L90 64"/>
  <path class="edge on" d="M180 36 L270 64"/>
  <path class="edge" d="M90 94 L48 126"/>
  <path class="edge" d="M90 94 L132 126"/>
  <path class="edge on" d="M270 94 L228 126"/>
  <path class="edge" d="M270 94 L312 126"/>
  <rect class="nb on" x="126" y="6" width="108" height="30" rx="7"/>
  <text class="nt on" x="180" y="26" text-anchor="middle">MAX = 6</text>
  <rect class="nb" x="36" y="64" width="108" height="30" rx="7"/>
  <text class="nt" x="90" y="84" text-anchor="middle">MIN = 3</text>
  <rect class="nb on" x="216" y="64" width="108" height="30" rx="7"/>
  <text class="nt on" x="270" y="84" text-anchor="middle">MIN = 6</text>
  <rect class="nb" x="26" y="126" width="44" height="26" rx="6"/>
  <text class="lf off" x="48" y="144" text-anchor="middle">9</text>
  <rect class="nb" x="110" y="126" width="44" height="26" rx="6"/>
  <text class="lf" x="132" y="144" text-anchor="middle">3</text>
  <rect class="nb" x="206" y="126" width="44" height="26" rx="6"/>
  <text class="lf off" x="228" y="144" text-anchor="middle">7</text>
  <rect class="nb on" x="290" y="126" width="44" height="26" rx="6"/>
  <text class="lf on" x="312" y="144" text-anchor="middle">6</text>
</svg>
<ol class="q-steps">
  <li><span class="n">1</span><span class="c">MIN(9, 3) = 3</span><span class="w">opponent takes the smaller</span></li>
  <li><span class="n">2</span><span class="c">MIN(7, 6) = 6</span><span class="w">opponent takes the smaller</span></li>
  <li class="on"><span class="n">3</span><span class="c">MAX(3, 6) = 6</span><span class="w">you take the larger</span></li>
</ol>
<p class="q-note">Answer: root = 6, route = around the teaching building.</p>`,
        },
        {
          id: "pc29",
          marks: 2,
          type: "numeric",
          tag: "3.4 Bayes · denominator",
          context: BAYES_STEM,
          prompt: `<b>Question 3.4 (a), step 1.</b> Compute P(wet road) — the denominator of Bayes' rule.`,
          answer: 0.45,
          tol: 0.005,
          unit: "",
          steps: [
            "P(wet) = P(wet | rain)·P(rain) + P(wet | no rain)·P(no rain)",
            "= 0.75 × 0.40 + 0.25 × 0.60",
            "= 0.30 + 0.15 = 0.45",
          ],
          explain: `Both terms matter: the rainy branch and the no-rain branch.`,
        },
        {
          id: "pc30",
          marks: 2,
          type: "numeric",
          tag: "3.4 Bayes · posterior",
          context: BAYES_STEM,
          prompt: `<b>Question 3.4 (a), step 2.</b> Now compute P(rain | wet road). Give 3 decimals.`,
          answer: 0.667,
          tol: 0.005,
          unit: "",
          steps: [
            "P(rain | wet) = P(wet | rain)·P(rain) / P(wet)",
            "= 0.30 / 0.45",
            "= 2/3 ≈ 0.667",
          ],
          explain: `2/3 is exact and 0.667 is the accepted rounding. The numerator is the rainy-and-wet branch only.`,
        },
        {
          id: "pc31",
          marks: 1.5,
          type: "numeric",
          tag: "3.4 EU · outdoor",
          context: EU_STEM,
          prompt: `<b>Question 3.4 (b), step 1.</b> Using your posterior from (a) and the <b>outdoor row</b> of the table, compute EU(outdoor). Give 3 decimals.`,
          answer: 5,
          tol: 0.01,
          unit: "EU",
          explain: `EU(outdoor) = P(rain | wet) × 3 + P(no rain | wet) × 9. The two probabilities are the posterior from 3.4(a): 0.30 / 0.45 and the remainder.`,
          working: `<ol class="q-steps">
  <li><span class="n">1</span><span class="c">P(wet) = 0.30 + 0.15 = 0.45</span><span class="w">0.75 × 0.40 and 0.25 × 0.60</span></li>
  <li><span class="n">2</span><span class="c">P(rain | wet) = 0.30 / 0.45 = 2/3</span><span class="w">rain weight</span></li>
  <li><span class="n">3</span><span class="c">P(no rain | wet) = 1 − 2/3 = 1/3</span><span class="w">no-rain weight</span></li>
  <li><span class="n">4</span><span class="c">2/3 × 3 = 2</span><span class="w">rain outcome, utility 3</span></li>
  <li><span class="n">5</span><span class="c">1/3 × 9 = 3</span><span class="w">no-rain outcome, utility 9</span></li>
  <li class="on"><span class="n">6</span><span class="c">EU = 2 + 3 = 5</span><span class="w">the two outcomes added</span></li>
</ol>`,
        },
        {
          id: "pc32",
          marks: 1.5,
          type: "numeric",
          tag: "3.4 EU · corridor",
          context: EU_STEM,
          prompt: `<b>Question 3.4 (b), step 2.</b> Using the same posterior and the <b>corridor row</b> of the table, compute EU(corridor). Give 3 decimals.`,
          answer: 6.667,
          tol: 0.01,
          unit: "EU",
          explain: `EU(corridor) = P(rain | wet) × 7 + P(no rain | wet) × 6, with the same 2/3 and 1/3.`,
          working: `<ol class="q-steps">
  <li><span class="n">1</span><span class="c">P(rain | wet) = 2/3</span><span class="w">from 3.4(a)</span></li>
  <li><span class="n">2</span><span class="c">P(no rain | wet) = 1/3</span><span class="w">the remainder</span></li>
  <li><span class="n">3</span><span class="c">2/3 × 7 = 14/3</span><span class="w">rain outcome, utility 7</span></li>
  <li><span class="n">4</span><span class="c">1/3 × 6 = 2</span><span class="w">no-rain outcome, utility 6</span></li>
  <li class="on"><span class="n">5</span><span class="c">EU = 20/3 ≈ 6.667</span><span class="w">the two outcomes added</span></li>
</ol>`,
        },
        {
          id: "pc33",
          marks: 1,
          type: "mcq",
          tag: "3.4 EU · choice",
          context: EU_STEM,
          prompt: `<b>Question 3.4 (b), step 3.</b> Which route does expected utility prefer?`,
          options: [
            { text: "Outdoor route, EU = 5", correct: false, why: "5 is lower than 6.667, so it loses." },
            { text: "Covered corridor, EU = 6.667", correct: true, why: "Correct. 6.667 > 5, so the corridor has the higher expected utility." },
            { text: "They are equal", correct: false, why: "5 and 6.667 differ." },
            { text: "Cannot be decided from probabilities", correct: false, why: "Expected utility exists precisely to make this comparison." },
          ],
          explain: `Higher EU wins: corridor 6.667 against outdoor 5. That is the final mark of Question 3.4.`,
        },
        {
          id: "pc34",
          marks: 1,
          type: "numeric",
          tag: "3.5 logistic · dz",
          context: LOGISTIC_STEM,
          prompt: `<b>Question 3.5 (a).</b> Compute dz = p − y. Give 3 decimals.`,
          answer: -0.354,
          tol: 0.002,
          unit: "",
          steps: ["dz = 0.646 − 1", "= −0.354"],
          explain: `dz is the prediction error. The key gives 1 mark for −0.354.`,
        },
        {
          id: "pc35",
          marks: 1,
          type: "numeric",
          tag: "3.5 logistic · dw",
          context: LOGISTIC_STEM,
          prompt: `<b>Question 3.5 (b).</b> Using dz from (a), compute dw = dz × x. Give 3 decimals.`,
          answer: -0.708,
          tol: 0.002,
          unit: "",
          steps: ["dw = −0.354 × 2", "= −0.708"],
          explain: `The gradient scales with the input: −0.354 × 2 = −0.708.`,
        },
        {
          id: "pc36",
          marks: 1,
          type: "numeric",
          tag: "3.5 logistic · db",
          context: LOGISTIC_STEM,
          prompt: `<b>Question 3.5 (c).</b> Using dz from (a), compute db = dz. Give 3 decimals.`,
          answer: -0.354,
          tol: 0.002,
          unit: "",
          steps: ["db = dz = −0.354"],
          explain: `The bias gradient is dz itself.`,
        },
        {
          id: "pc37",
          marks: 2,
          type: "numeric",
          tag: "3.5 logistic · w_new",
          context: LOGISTIC_STEM,
          prompt: `<b>Question 3.5 (d).</b> Using dw from (b), compute w_new = w − η·dw. Give 4 decimals.`,
          answer: 0.3708,
          tol: 0.001,
          unit: "",
          steps: ["w_new = 0.3 − 0.1 × (−0.708)", "= 0.3 + 0.0708", "= 0.3708"],
          explain: `Subtracting a negative gradient adds to w.`,
        },
        {
          id: "pc38",
          marks: 2,
          type: "numeric",
          tag: "3.5 logistic · b_new",
          context: LOGISTIC_STEM,
          prompt: `<b>Question 3.5 (e).</b> Using db from (c), compute b_new = b − η·db. Give 4 decimals.`,
          answer: 0.0354,
          tol: 0.001,
          unit: "",
          steps: ["b_new = 0 − 0.1 × (−0.354)", "= 0.0354"],
          explain: `0.0354.`,
        },
        {
          id: "pc39",
          marks: 1,
          type: "mcq",
          tag: "3.5 logistic · effect",
          context: LOGISTIC_STEM,
          prompt: `<b>Question 3.5 (f).</b> For x = 2 again, does p increase or decrease after this update?`,
          options: [
            { text: "Increase", correct: true, why: "Correct. With y = 1 and a negative gradient, w and b both grow, so z = wx + b grows and p rises." },
            { text: "Decrease", correct: false, why: "The update moves in the direction that reduces the loss for y = 1, which pushes p up." },
            { text: "Stays exactly the same", correct: false, why: "Both parameters changed, so z and therefore p change." },
            { text: "Becomes exactly 1", correct: false, why: "One small step raises p slightly; it does not reach certainty." },
          ],
          explain: `New z = 0.3708 × 2 + 0.0354 ≈ 0.777 > 0.6, so sigmoid(z) rises. That is the final mark.`,
        },
      ],
    },

    {
      roman: "IV",
      title: "Python code reading",
      blurb: "Three questions. Work out the output first, then check.",
      questions: [
        {
          id: "pc40",
          marks: 2,
          type: "mcq",
          tag: "4.1 · first print",
          prompt: `<b>Question 4.1 (a).</b> What does the first <code>print(choose(state))</code> output?`,
          code: CODE_41,
          options: [
            { text: "stop", correct: true, why: "Correct. person_ahead is 1, and that test comes first, so it returns immediately." },
            { text: "charge", correct: false, why: "charge is only reached when person_ahead is not 1." },
            { text: "move", correct: false, why: "move is the fallback after both tests fail." },
            { text: "Both stop and charge", correct: false, why: "The first matching if returns, so the second test never runs." },
          ],
          explain: `First match wins: person_ahead = 1 → "stop".`,
        },
        {
          id: "pc41",
          marks: 2,
          type: "mcq",
          tag: "4.1 · second print",
          code: CODE_41,
          prompt: `<b>Question 4.1 (b).</b> After <code>state["person_ahead"] = 0</code>, what does the second print output?`,
          options: [
            { text: "stop", correct: false, why: "person_ahead is now 0, so the first condition is false." },
            { text: "charge", correct: true, why: "Correct. The first test fails, the battery test passes, so charge is returned." },
            { text: "move", correct: false, why: "move is reached only if both conditions fail, but battery_low is still 1." },
            { text: "An error", correct: false, why: "The dictionary key still exists; its value simply changed to 0." },
          ],
          explain: `battery_low = 1 now triggers the second branch → "charge".`,
        },
        {
          id: "pc42",
          marks: 1,
          type: "mcq",
          tag: "4.1 · why",
          code: CODE_41,
          prompt: `<b>Question 4.1 (c).</b> Why do the two outputs differ?`,
          options: [
            { text: "Because the if tests are checked in order and the first true one returns", correct: true, why: "Correct. Priority is decided by code order, not by importance." },
            { text: "Because Python sorts the conditions alphabetically", correct: false, why: "Python does not reorder your if statements." },
            { text: "Because the dictionary lost a key", correct: false, why: "All keys remain; only person_ahead's value changed." },
            { text: "Because return statements are random", correct: false, why: "Execution is deterministic." },
          ],
          explain: `Code order is priority: person_ahead is tested before battery_low.`,
        },
        {
          id: "pc43",
          marks: 1,
          type: "numeric",
          tag: "4.2 · score A",
          code: CODE_42,
          prompt: `<b>Question 4.2 (a).</b> For <code>nodes = {"A": (2, 5), "B": (4, 2), "C": (3, 4)}</code>, compute the score stored for A (g + h).`,
          answer: 7,
          tol: 0.01,
          unit: "",
          steps: ["A: g = 2, h = 5 → 2 + 5 = 7"],
          explain: `The dictionary comprehension sums each pair. A → 7.`,
        },
        {
          id: "pc44",
          marks: 1,
          type: "numeric",
          tag: "4.2 · score B",
          code: CODE_42,
          prompt: `<b>Question 4.2 (b).</b> Compute the score stored for B.`,
          answer: 6,
          tol: 0.01,
          unit: "",
          steps: ["B: 4 + 2 = 6"],
          explain: `B → 6, the smallest score.`,
        },
        {
          id: "pc45",
          marks: 1,
          type: "numeric",
          tag: "4.2 · score C",
          code: CODE_42,
          prompt: `<b>Question 4.2 (c).</b> Compute the score stored for C.`,
          answer: 7,
          tol: 0.01,
          unit: "",
          steps: ["C: 3 + 4 = 7"],
          explain: `C → 7. The printed dictionary is {'A': 7, 'B': 6, 'C': 7}.`,
        },
        {
          id: "pc46",
          marks: 1,
          type: "mcq",
          tag: "4.2 · best",
          code: CODE_42,
          prompt: `<b>Question 4.2 (d).</b> What does <code>best = min(scores, key=scores.get)</code> print?`,
          options: [
            { text: "A", correct: false, why: "A has score 7, which ties with C but is not the minimum." },
            { text: "B", correct: true, why: "Correct. B has the lowest score, 6." },
            { text: "C", correct: false, why: "C has 7, not the minimum." },
            { text: "{'A': 7, 'B': 6, 'C': 7}", correct: false, why: "That is the scores dictionary, not the key with the smallest value." },
          ],
          explain: `min over values 7, 6, 7 returns key B.`,
        },
        {
          id: "pc47",
          marks: 1,
          type: "mcq",
          tag: "4.2 · why",
          code: CODE_42,
          prompt: `<b>Question 4.2 (e).</b> Why is that node the highest priority?`,
          options: [
            { text: "Because it has the smallest g + h, which A* expands first", correct: true, why: "Correct. Lowest f = highest priority." },
            { text: "Because it has the largest h", correct: false, why: "h alone is not the priority; f combines g and h." },
            { text: "Because its name sorts first", correct: false, why: "min uses the values, not the letters." },
            { text: "Because it is the last in the dictionary", correct: false, why: "Order in the dictionary does not decide the minimum." },
          ],
          explain: `Lowest f wins: 6 < 7.`,
        },
        {
          id: "pc48",
          marks: 2,
          type: "numeric",
          tag: "4.3 Q-learning · target",
          code: CODE_43,
          prompt: `<b>Question 4.3 (a).</b> With r = 0.0, γ = 0.8 and next_best = 5.0, compute target = r + γ·next_best.`,
          answer: 4,
          tol: 0.01,
          unit: "",
          steps: ["target = 0 + 0.8 × 5", "= 4.0"],
          explain: `4.0.`,
        },
        {
          id: "pc49",
          marks: 3,
          type: "numeric",
          tag: "4.3 Q-learning · update",
          code: CODE_43,
          prompt: `<b>Question 4.3 (b).</b> With Q = 3.0 and α = 0.5, compute the updated Q = Q + α(target − Q).`,
          answer: 3.5,
          tol: 0.01,
          unit: "",
          steps: ["Q = 3 + 0.5 × (4 − 3)", "= 3 + 0.5", "= 3.5"],
          explain: `The TD error is 4 − 3 = 1, so Q rises by 0.5 to 3.5.`,
        },
      ],
    },

    {
      roman: "V",
      title: "Integrated understanding",
      blurb:
        "In the real paper these are written answers; here each point the marking scheme looks for is one choice. The explanation states the point, so you can turn it into a sentence.",
      questions: [
        {
          id: "pc50",
          marks: 1.5,
          type: "mcq",
          tag: "5.1 (i) rules",
          prompt: `<b>Question 5.1 (i).</b> How do rules / forward chaining evaluate a candidate action?`,
          options: [
            { text: "Match known facts against IF–THEN rules to infer which action is valid", correct: true, why: "Correct. This is the point the marking scheme asks for." },
            { text: "Minimise accumulated travel cost", correct: false, why: "That is search, not rule inference." },
            { text: "Estimate a value from labelled examples", correct: false, why: "That is supervised learning." },
            { text: "Sample from a probability distribution", correct: false, why: "That is Bayesian reasoning." },
          ],
          explain: `Facts + rules → derived conclusion or action.`,
        },
        {
          id: "pc51",
          marks: 1.5,
          type: "mcq",
          tag: "5.1 (ii) search",
          prompt: `<b>Question 5.1 (ii).</b> How do UCS or A* evaluate candidate routes?`,
          options: [
            { text: "Order the frontier by accumulated cost g, or by f = g + h", correct: true, why: "Correct. UCS uses g; A* adds the heuristic h." },
            { text: "Compare the least favourable opponent reply", correct: false, why: "That is Minimax." },
            { text: "Check preconditions of each action", correct: false, why: "That is planning." },
            { text: "Update a posterior from sensor evidence", correct: false, why: "That is Bayesian inference." },
          ],
          explain: `Search compares whole routes through cost; A* adds an estimate of the remaining distance.`,
        },
        {
          id: "pc52",
          marks: 1.5,
          type: "mcq",
          tag: "5.1 (iii) minimax",
          prompt: `<b>Question 5.1 (iii).</b> How does Minimax evaluate candidate actions?`,
          options: [
            { text: "Back up MIN and MAX values from the leaves, assuming the worst reply", correct: true, why: "Correct. The value of an action is the value of its worst outcome." },
            { text: "Choose the action with the smallest g", correct: false, why: "That is search by cost." },
            { text: "Apply a threshold to a predicted probability", correct: false, why: "That is classification." },
            { text: "Match the action against a rule table", correct: false, why: "That is rule-based inference." },
          ],
          explain: `Minimax prices adversarial or environmental response.`,
        },
        {
          id: "pc53",
          marks: 1,
          type: "mcq",
          tag: "5.1 (iv) Bayes + EU · 1 of 2",
          prompt: `<b>Question 5.1 (iv).</b> How do Bayesian inference and expected utility evaluate a route?`,
          options: [
            { text: "Update state probabilities with evidence, then compare probability-weighted utilities", correct: true, why: "Correct. Bayes updates beliefs; expected utility weighs outcomes by those beliefs." },
            { text: "Expand nodes in order of path cost", correct: false, why: "That is search, not decision theory." },
            { text: "Train on labelled data to predict minutes", correct: false, why: "That is supervised learning." },
            { text: "Learn Q-values from rewards", correct: false, why: "That is reinforcement learning." },
          ],
          explain: `Item (iv) has two parts: this question for the Bayesian + expected-utility step, and the next one for the limit of that step.`,
        },
        {
          id: "pc54",
          marks: 1.5,
          type: "mcq",
          tag: "5.1 (v) supervised",
          prompt: `<b>Question 5.1 (v).</b> How does supervised learning support route evaluation?`,
          options: [
            { text: "Train on labelled examples to predict delivery time or a safety probability", correct: true, why: "Correct. Predictions then feed the comparison of routes." },
            { text: "Guarantee a minimum-cost path", correct: false, why: "Guarantees come from search algorithms, not from fitting a model." },
            { text: "Derive logical consequences of facts", correct: false, why: "That is inference, not learning." },
            { text: "Explore actions to collect rewards", correct: false, why: "That is reinforcement learning." },
          ],
          explain: `Supervised models predict; they do not search or reason logically.`,
        },
        {
          id: "pc55",
          marks: 2,
          type: "mcq",
          tag: "5.1 (vi) Q-learning",
          prompt: `<b>Question 5.1 (vi).</b> How does Q-learning evaluate actions?`,
          options: [
            { text: "Estimate Q(s, a) from immediate and discounted future rewards", correct: true, why: "Correct. The value of an action is learned from experience over time." },
            { text: "Compute a posterior from the latest sensor reading", correct: false, why: "That is Bayesian updating, not action-value learning." },
            { text: "Rank nodes by f = g + h", correct: false, why: "That is A*." },
            { text: "Check whether an action's preconditions hold", correct: false, why: "That is planning." },
          ],
          explain: `Q(s, a) is learned return, not a one-off probability or a path cost.`,
        },
        {
          id: "pc56",
          marks: 1,
          type: "mcq",
          tag: "5.1 (iv) limit · 2 of 2",
          prompt: `<b>Question 5.1 (final part).</b> Why does Bayesian inference alone not find a collision-free route?`,
          options: [
            { text: "It outputs beliefs, not a path; search or planning is still required", correct: true, why: "Correct. Probabilities inform a decision but do not construct a route." },
            { text: "Because probabilities are always wrong", correct: false, why: "The probabilities can be perfectly good; the gap is that they are not a plan." },
            { text: "Because it needs a learning rate", correct: false, why: "Learning rates belong to gradient methods." },
            { text: "Because it cannot represent uncertainty", correct: false, why: "Representing uncertainty is exactly what it does." },
          ],
          explain: `The second mark of (iv): inference answers “how likely”, planning answers “which actions, in what order”.`,
        },
        {
          id: "pc57",
          marks: 1,
          type: "mcq",
          tag: "5.2 (a) task type",
          context: HIST_STEM,
          prompt: `<b>Question 5.2 (a), first point.</b> Predicting “safe or unsafe” is which type of learning task?`,
          options: [
            { text: "Binary classification", correct: true, why: "Correct. Two labels: safe, unsafe." },
            { text: "Regression", correct: false, why: "Regression predicts a number, not a class." },
            { text: "Clustering", correct: false, why: "The labels are known in the historical records, so the task is supervised." },
            { text: "Reinforcement learning", correct: false, why: "No reward-driven interaction is involved." },
          ],
          explain: `Two known classes → binary classification.`,
        },
        {
          id: "pc58",
          marks: 3,
          type: "mcq",
          tag: "5.2 (a) screening",
          context: HIST_STEM,
          prompt: `<b>Question 5.2 (a), second point.</b> How can that output screen candidate routes?`,
          options: [
            { text: "Accept routes whose predicted safety probability clears a threshold, and drop the rest", correct: true, why: "Correct. The probability becomes a filter before any time comparison." },
            { text: "Choose the route with the smallest g", correct: false, why: "That ignores safety entirely." },
            { text: "Apply Bayes' rule to the weather", correct: false, why: "That updates a belief; it does not use the model's output to filter." },
            { text: "Sort routes alphabetically", correct: false, why: "Alphabetical order carries no safety information." },
          ],
          explain: `E.g. require P(safe) ≥ 0.8; only survivors are compared on time.`,
        },
        {
          id: "pc59",
          marks: 1,
          type: "mcq",
          tag: "5.2 (b) task type",
          context: HIST_STEM,
          prompt: `<b>Question 5.2 (b), first point.</b> Predicting delivery time in minutes is which task?`,
          options: [
            { text: "Regression", correct: true, why: "Correct. Minutes are continuous." },
            { text: "Classification", correct: false, why: "There is no small set of categories." },
            { text: "Search", correct: false, why: "Search finds paths; here a model predicts a duration." },
            { text: "Planning", correct: false, why: "Planning sequences actions under preconditions." },
          ],
          explain: `Continuous target → regression.`,
        },
        {
          id: "pc60",
          marks: 2,
          type: "mcq",
          tag: "5.2 (b) comparison",
          context: HIST_STEM,
          prompt: `<b>Question 5.2 (b), second point.</b> Assuming both routes meet the same safety requirement, how are predicted times compared?`,
          options: [
            { text: "Favour the smaller predicted time among the routes that passed the safety check", correct: true, why: "Correct. Safety is a constraint; time is the objective." },
            { text: "Favour the larger predicted time", correct: false, why: "A longer predicted delivery is worse, all else equal." },
            { text: "Ignore the prediction and use distance only", correct: false, why: "That discards the model's output, which the question asks you to use." },
            { text: "Pick the route with the most edges", correct: false, why: "Edge count is not time." },
          ],
          explain: `Filter by safety, then minimise predicted minutes.`,
        },
        {
          id: "pc61",
          marks: 1.5,
          type: "mcq",
          tag: "5.2 (c) pipeline",
          context: HIST_STEM,
          prompt: `<b>Question 5.2 (c), first point.</b> Which sequence describes training?`,
          options: [
            { text: "Model prediction → loss calculation → gradient calculation → parameter update", correct: true, why: "Correct. This is the forward pass, error, gradient, step loop." },
            { text: "Parameter update → prediction → loss → gradient", correct: false, why: "You cannot update before computing a gradient." },
            { text: "Loss → prediction → update → gradient", correct: false, why: "Prediction must come before loss." },
            { text: "Gradient → prediction → loss → update", correct: false, why: "The gradient needs the loss first." },
          ],
          explain: `Predict, measure error, differentiate, step — then repeat.`,
        },
        {
          id: "pc62",
          marks: 1.5,
          type: "mcq",
          tag: "5.2 (c) limit",
          context: HIST_STEM,
          prompt: `<b>Question 5.2 (c), second point.</b> Why does the shortest predicted time not prove a route can be executed?`,
          options: [
            { text: "A time prediction says nothing about reachability, obstacle clearance or robot collisions", correct: true, why: "Correct. Those need planning and safety checks." },
            { text: "Because regression models cannot be trained", correct: false, why: "They can; the limit is what the output means." },
            { text: "Because the loss is always zero", correct: false, why: "Loss is not the issue here." },
            { text: "Because the route with the shortest time has the highest cost", correct: false, why: "Time and path cost are different quantities, and this is not the reason." },
          ],
          explain: `Prediction is not validation: planning, clearance and multi-robot checks remain necessary.`,
        },
      ],
    },
  ],
};
