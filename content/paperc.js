/* Paper C — the real final examination, made interactive.
   Wording, marks and answers come from:
     Chapter 11/AI_Fundamentals_Final_Exam_C_English.pdf
     Chapter 11/AI_Fundamentals_Final_Exam_C_Answer_Key_English.pdf
   One card per paper question — 25 in total, in the paper's order. A question
   worth several marks is one card with one box per item the marking scheme
   awards, so the card's parts add up to the paper's marks. Section V is written
   prose in the real paper; here each marking point is a checklist row. */

/* III.3 gives its tree once, in the stem. The figure repeats it under the
   question, and the backup figure appears with the answer. */
const MINIMAX_FIG = `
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

const MINIMAX_BACKUP = `
  <svg class="q-backup" viewBox="0 0 360 160" role="img" aria-label="The tree with its values filled in: MAX root 6, left MIN 3, right MIN 6, over leaves 9 and 3 and leaves 7 and 6">
    <path class="edge" d="M180 36 L90 64"/>
    <path class="edge on" d="M180 36 L270 64"/>
    <path class="edge" d="M90 94 L48 126"/>
    <path class="edge" d="M90 94 L132 126"/>
    <path class="edge" d="M270 94 L228 126"/>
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
  <p class="q-note">Answer: root = 6, route = around the teaching building.</p>`;

/* III.4(b) prints its four utilities on the card, so the expected-utility
   boxes can be filled in without turning back to the paper. */
const EU_TABLE = `
  <table class="q-util">
    <tr><th>Route</th><th>rain</th><th>no rain</th></tr>
    <tr><td>Outdoor</td><td>3</td><td>9</td></tr>
    <tr><td>Corridor</td><td>7</td><td>6</td></tr>
  </table>
  <p class="q-tree-cap">Utilities of each route in each outcome · EU(route) = Σ P(outcome | wet road) × U(route, outcome)</p>`;

/* Section IV is code reading: the listing is printed on the card, as on the
   paper. */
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
    "The paper has five sections and 25 questions. Section 1 is multiple choice (10 × 2), Section 2 true or false (5 × 2), Section 3 calculations (5 questions, 35 marks), Section 4 Python code reading (3 × 5) and Section 5 integrated understanding (2 × 10). Each card is one question from the paper, numbered inside its own section — for example Section 3, Question 4 is Bayes' Rule and Expected Utility, with parts (a) and (b). Inside a card, every part has its own box: check a box and it shows the expected answer, the working and why.",
  chips: ["120 minutes", "5 sections", "25 questions", "100 marks"],
  sections: [
    {
      roman: "I",
      title: "Multiple-Choice Questions",
      blurb: "Ten questions, 2 marks each. Select ONE best answer, exactly as on the paper.",
      questions: [
        {
          id: "pc1",
          marks: 2,
          type: "mcq",
          tag: "Section I · MCQ",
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
          marks: 2,
          type: "mcq",
          tag: "Section I · MCQ",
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
          marks: 2,
          type: "mcq",
          tag: "Section I · MCQ",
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
          marks: 2,
          type: "mcq",
          tag: "Section I · MCQ",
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
          marks: 2,
          type: "mcq",
          tag: "Section I · MCQ",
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
          marks: 2,
          type: "mcq",
          tag: "Section I · MCQ",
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
          marks: 2,
          type: "mcq",
          tag: "Section I · MCQ",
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
          marks: 2,
          type: "mcq",
          tag: "Section I · MCQ",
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
          marks: 2,
          type: "mcq",
          tag: "Section I · MCQ",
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
          marks: 2,
          type: "mcq",
          tag: "Section I · MCQ",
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
      title: "True or False",
      blurb: "Five statements, 2 marks each, exactly as on the paper. Decide, then read why.",
      questions: [
        {
          id: "pc11",
          marks: 2,
          type: "tf",
          reason: true,
          answer: false,
          tag: "Section II · True / false",
          prompt: `DFS guarantees a minimum-total-cost route on every weighted map.`,
          options: [
            { text: "True", correct: false, why: "DFS returns the first route it stumbles on, which may be long and expensive." },
            { text: "False", correct: true, why: "Correct. DFS has no cost ordering, so it cannot guarantee a minimum-cost route." },
          ],
          explain: `Optimality on weighted maps requires expanding by cost, as UCS does. DFS only guarantees that some path is found, if one exists.`,
        },
        {
          id: "pc12",
          marks: 2,
          type: "tf",
          reason: true,
          answer: true,
          tag: "Section II · True / false",
          prompt: `If h(n) is set to 0 for every A* node, the evaluation criterion becomes accumulated cost g(n).`,
          options: [
            { text: "True", correct: true, why: "Correct. f = g + 0 = g, which is exactly the UCS ordering." },
            { text: "False", correct: false, why: "Setting h to zero does not break A*; it removes the heuristic term, leaving g." },
          ],
          explain: `With h = 0, A* expands by g alone — that is Uniform Cost Search. It stays optimal but usually expands more nodes.`,
        },
        {
          id: "pc13",
          marks: 2,
          type: "tf",
          reason: true,
          answer: true,
          tag: "Section II · True / false",
          prompt: `Alpha–Beta pruning aims to skip branches that cannot affect the Minimax decision.`,
          options: [
            { text: "True", correct: true, why: "Correct. Once a branch is proven worse than an already-available option, its remaining children cannot change the root value." },
            { text: "False", correct: false, why: "Pruning removes only provably irrelevant branches, never ones that could change the decision." },
          ],
          explain: `Pruning is safe because it discards branches whose value is already dominated. The final decision is identical to full Minimax.`,
        },
        {
          id: "pc14",
          marks: 2,
          type: "tf",
          reason: true,
          answer: true,
          tag: "Section II · True / false",
          prompt: `A supervised classification model may output the probability that a route is “safe.”`,
          options: [
            { text: "True", correct: true, why: "Correct. A classifier such as logistic regression outputs P(safe), which is then thresholded." },
            { text: "False", correct: false, why: "Probabilistic classifiers routinely output a probability, not just a hard label." },
          ],
          explain: `The model gives P(safe | features); the decision rule (for example, accept above 0.8) is a separate choice.`,
        },
        {
          id: "pc15",
          marks: 2,
          type: "tf",
          reason: true,
          answer: false,
          tag: "Section II · True / false",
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
      title: "Calculations and Algorithmic Procedures",
      blurb:
        "Five questions, 35 marks. Each card is one paper question; one box per item the answer key awards, and the boxes add up to the question's marks.",
      questions: [
        {
          id: "pc16",
          title: "UCS Route Evaluation",
          marks: 7,
          tag: "3.1 · UCS route evaluation",
          prompt: `Assume these are the only feasible complete candidate routes from S to G and all edge costs are nonnegative: <b>P1</b>: S–A–D–G with consecutive edge costs 4, 1, 3; <b>P2</b>: S–B–E–G with costs 2, 5, 2; <b>P3</b>: S–C–F–G with costs 3, 2, 2. Calculate each total cost and select the route with the lowest cost, as sought by UCS. Explain.`,
          parts: [
            {
              label: "P1 total cost",
              type: "numeric",
              marks: 1,
              answer: 8,
              tol: 0.01,
              unit: "cost",
              steps: ["P1 = 4 + 1 + 3", "= 8"],
              why: "Add the three edges of P1.",
            },
            {
              label: "P2 total cost",
              type: "numeric",
              marks: 1,
              answer: 9,
              tol: 0.01,
              unit: "cost",
              steps: ["P2 = 2 + 5 + 2", "= 9"],
              why: "Add the three edges of P2.",
            },
            {
              label: "P3 total cost",
              type: "numeric",
              marks: 1,
              answer: 7,
              tol: 0.01,
              unit: "cost",
              steps: ["P3 = 3 + 2 + 2", "= 7"],
              why: "Add the three edges of P3.",
            },
            {
              label: "Route chosen",
              type: "mcq",
              marks: 2,
              options: [
                { text: "P1, cost 8", correct: false, why: "P1 costs 8, which is not the smallest of 8, 9 and 7." },
                { text: "P2, cost 9", correct: false, why: "P2 is the most expensive of the three." },
                { text: "P3, cost 7", correct: true, why: "Correct. 7 is the lowest complete-route cost, so UCS returns P3." },
                { text: "All three are equally good", correct: false, why: "Their totals differ, so they are not equal." },
              ],
              why: "UCS returns the complete route with the smallest accumulated cost.",
            },
            {
              label: "Explanation",
              type: "mcq",
              marks: 2,
              options: [
                { text: "P3 is the lowest-cost complete route among the three specified candidates", correct: true, why: "Correct. This is the reason the key awards: lowest total among the listed candidates." },
                { text: "P3 has the fewest edges", correct: false, why: "All three routes have three edges, so the count cannot decide." },
                { text: "P3 has the cheapest first edge", correct: false, why: "P2's first edge is 2, cheaper than P3's 3; a cheap first edge does not decide the total." },
                { text: "P3 needs the fewest expansions", correct: false, why: "The key says no expansion trace is needed, so this is not the reason." },
              ],
              why: "Lowest total cost among the three listed complete routes — not fewest edges, not a heuristic.",
            },
          ],
        },
        {
          id: "pc17",
          title: "A* Node Evaluation",
          marks: 6,
          tag: "3.2 · A* node evaluation",
          prompt: `The A* frontier contains exactly these nodes: A (g = 2, h = 7), B (g = 5, h = 2), and C (g = 4, h = 4). Assume g is the accumulated path cost, h is the estimated cost to the goal, and A* prioritizes the smallest f = g + h. Compute each f, identify the first node to expand, and explain what g and h mean.`,
          parts: [
            {
              label: "f(A)",
              type: "numeric",
              marks: 1,
              answer: 9,
              tol: 0.01,
              unit: "f",
              steps: ["f(A) = g + h = 2 + 7", "= 9"],
              why: "A* evaluates f = g + h.",
            },
            {
              label: "f(B)",
              type: "numeric",
              marks: 1,
              answer: 7,
              tol: 0.01,
              unit: "f",
              steps: ["f(B) = 5 + 2", "= 7"],
              why: "5 + 2 = 7, the smallest of the three f values.",
            },
            {
              label: "f(C)",
              type: "numeric",
              marks: 1,
              answer: 8,
              tol: 0.01,
              unit: "f",
              steps: ["f(C) = 4 + 4", "= 8"],
              why: "4 + 4 = 8.",
            },
            {
              label: "First node expanded",
              type: "mcq",
              marks: 2,
              options: [
                { text: "A, f = 9", correct: false, why: "9 is the largest of the three f values, so A waits." },
                { text: "B, f = 7", correct: true, why: "Correct. A* expands the smallest f first: 7 < 8 < 9." },
                { text: "C, f = 8", correct: false, why: "8 is smaller than 9 but larger than 7." },
                { text: "All three at once", correct: false, why: "A* expands one frontier node at a time." },
              ],
              why: "The smallest f is expanded first: f(B) = 7.",
            },
            {
              label: "What g and h mean",
              type: "mcq",
              marks: 1,
              options: [
                { text: "g is the estimated remaining cost and h is the cost already paid", correct: false, why: "Reversed. That swaps the two terms." },
                { text: "g is the accumulated cost from the start and h is the estimated cost to the goal", correct: true, why: "Correct. g is real cost so far; h is the heuristic estimate of what remains." },
                { text: "g is a reward and h is a discount", correct: false, why: "Those belong to reinforcement learning." },
                { text: "g is the goal node and h is the heuristic function", correct: false, why: "g is a number for a node, not the goal node itself." },
              ],
              why: "f = actual cost from the start + estimated cost to the goal.",
            },
          ],
        },
        {
          id: "pc18",
          title: "Minimax Decision",
          marks: 6,
          tag: "3.3 · Minimax decision",
          prompt: `At the root MAX node, the robot chooses “through the square” or “around the teaching building.” At each following MIN node, an unfavorable environment outcome is selected. The leaf numbers are utilities for the robot (larger is better). Square leaves: 9 and 3; building-detour leaves: 7 and 6. Compute the two MIN values and the MAX root value; identify the chosen route.`,
          context: MINIMAX_FIG,
          parts: [
            {
              label: "Square-side MIN",
              type: "numeric",
              marks: 2,
              answer: 3,
              tol: 0.01,
              unit: "utility",
              steps: ["MIN(9, 3) = 3"],
              why: "MIN takes the smaller value, so between 9 and 3 it takes 3. The 9 is never reachable: the opponent would not hand it to you.",
            },
            {
              label: "Building-detour MIN",
              type: "numeric",
              marks: 2,
              answer: 6,
              tol: 0.01,
              unit: "utility",
              steps: ["MIN(7, 6) = 6"],
              why: "MIN takes the smaller value between 7 and 6. The 7 is discarded for the same reason as the 9 above.",
            },
            {
              label: "MAX root value and route",
              type: "mcq",
              marks: 2,
              options: [
                { text: "Root = 6, choose around the teaching building", correct: true, why: "Correct. MAX(3, 6) = 6, so the building detour is selected." },
                { text: "Root = 3, choose through the square", correct: false, why: "3 is the smaller child; MAX would not pick it while 6 is available." },
                { text: "Root = 9, choose through the square", correct: false, why: "9 is a raw leaf that MIN would never allow; it is not a backed-up value." },
                { text: "Root = 7, choose around the teaching building", correct: false, why: "7 is also a raw leaf, not the MIN value of that branch." },
              ],
              why: "Score the leaves first, then climb: each MIN node keeps the smaller number, because the opponent moves there; the MAX root then keeps the larger of the two results.",
              working: MINIMAX_BACKUP,
            },
          ],
        },
        {
          id: "pc19",
          title: "Bayes' Rule and Expected Utility",
          marks: 8,
          tag: "3.4 · Bayes' rule and expected utility",
          prompt: `Given <b>P(rain) = 0.40</b>, <b>P(wet road | rain) = 0.75</b>, and <b>P(wet road | no rain) = 0.25</b>, the robot observes a wet road.`,
          parts: [
            {
              group: "(a)",
              groupText: "Find P(rain | wet road).",
              groupMarks: 4,
              label: "P(wet road)",
              type: "numeric",
              marks: 2,
              answer: 0.45,
              tol: 0.005,
              steps: ["P(wet) = 0.75 × 0.40 + 0.25 × 0.60", "= 0.30 + 0.15", "= 0.45"],
              why: "The law of total probability: the rainy branch plus the no-rain branch.",
            },
            {
              label: "P(rain | wet road)",
              type: "numeric",
              marks: 2,
              answer: 0.667,
              display: "2/3 ≈ 0.667",
              tol: 0.005,
              steps: ["P(rain | wet) = 0.30 / 0.45", "= 2/3 ≈ 0.667"],
              why: "Bayes' rule: the numerator is the rainy-and-wet branch only — 0.75 × 0.40 = 0.30.",
            },
            {
              group: "(b)",
              groupText: "The outdoor route has utilities 3 (rain) and 9 (no rain); the covered corridor has utilities 7 (rain) and 6 (no rain). Use your posterior probability from (a) to calculate both expected utilities and select the better route.",
              groupMarks: 4,
              groupHTML: EU_TABLE,
              label: "EU(outdoor)",
              type: "numeric",
              marks: 1.5,
              answer: 5,
              tol: 0.01,
              unit: "EU",
              steps: ["P(no rain | wet) = 1 − 2/3 = 1/3", "EU = (2/3) × 3 + (1/3) × 9", "= 2 + 3 = 5"],
              why: "The posterior from (a) weights the outdoor row: utility 3 in rain, 9 in no rain.",
            },
            {
              label: "EU(corridor)",
              type: "numeric",
              marks: 1.5,
              answer: 6.667,
              display: "20/3 ≈ 6.667",
              tol: 0.01,
              unit: "EU",
              steps: ["EU = (2/3) × 7 + (1/3) × 6", "= 14/3 + 2 = 20/3 ≈ 6.667"],
              why: "The same 2/3 and 1/3, with the corridor row: utility 7 in rain, 6 in no rain.",
            },
            {
              label: "Better route",
              type: "mcq",
              marks: 1,
              options: [
                { text: "Outdoor route, EU = 5", correct: false, why: "5 is lower than 6.667, so it loses." },
                { text: "Covered corridor, EU = 6.667", correct: true, why: "Correct. 6.667 > 5, so the corridor has the higher expected utility." },
                { text: "They are equal", correct: false, why: "5 and 6.667 differ." },
                { text: "Cannot be decided from probabilities", correct: false, why: "Expected utility exists precisely to make this comparison." },
              ],
              why: "Higher expected utility wins: corridor 6.667 against outdoor 5.",
            },
          ],
        },
        {
          id: "pc20",
          title: "Logistic Regression: Parameter Update",
          note: "The paper heads this question “Logistic Classification: Parameter Update”. It is the same method: logistic regression, z = wx + b with p = sigmoid(z), exactly as the body and the answer key use it.",
          marks: 8,
          tag: "3.5 · Logistic parameter update",
          prompt: `For ONE training example, logistic regression uses z = wx + b, p = sigmoid(z), and binary cross-entropy loss, where p denotes the probability of class 1. Initially <b>w = 0.3</b>, <b>b = 0</b>, <b>η = 0.1</b>; the example is <b>x = 2</b>, <b>y = 1</b>. Use <b>p = sigmoid(0.6) ≈ 0.646</b>. For one gradient-descent step, compute dz = p − y, dw = dz × x, db = dz, w_new = w − ηdw, and b_new = b − ηdb. Does p for the same input x = 2 increase or decrease?`,
          parts: [
            {
              label: "dz = p − y",
              type: "numeric",
              marks: 1,
              answer: -0.354,
              tol: 0.002,
              steps: ["dz = 0.646 − 1", "= −0.354"],
              why: "dz is the prediction error: predicted 0.646 against the true class 1.",
            },
            {
              label: "dw = dz × x",
              type: "numeric",
              marks: 1,
              answer: -0.708,
              tol: 0.002,
              steps: ["dw = −0.354 × 2", "= −0.708"],
              why: "The gradient scales with the input x = 2.",
            },
            {
              label: "db = dz",
              type: "numeric",
              marks: 1,
              answer: -0.354,
              tol: 0.002,
              steps: ["db = −0.354"],
              why: "The bias gradient is dz itself.",
            },
            {
              label: "w_new = w − η·dw",
              type: "numeric",
              marks: 2,
              answer: 0.3708,
              tol: 0.001,
              steps: ["w_new = 0.3 − 0.1 × (−0.708)", "= 0.3 + 0.0708", "= 0.3708"],
              why: "Subtracting a negative gradient adds to w.",
            },
            {
              label: "b_new = b − η·db",
              type: "numeric",
              marks: 2,
              answer: 0.0354,
              tol: 0.001,
              steps: ["b_new = 0 − 0.1 × (−0.354)", "= 0.0354"],
              why: "The same rule for the bias.",
            },
            {
              label: "Does p for x = 2 increase or decrease?",
              type: "mcq",
              marks: 1,
              options: [
                { text: "Increase", correct: true, why: "Correct. With y = 1 and a negative gradient, w and b both grow, so z = wx + b grows and p rises." },
                { text: "Decrease", correct: false, why: "The update moves in the direction that reduces the loss for y = 1, which pushes p up." },
                { text: "Stays exactly the same", correct: false, why: "Both parameters changed, so z and therefore p change." },
                { text: "Becomes exactly 1", correct: false, why: "One small step raises p slightly; it does not reach certainty." },
              ],
              why: "New z = 0.3708 × 2 + 0.0354 ≈ 0.777 > 0.6, so sigmoid(z) rises.",
            },
          ],
        },
      ],
    },

    {
      roman: "IV",
      title: "Python Code Reading",
      blurb: "Three questions, 5 marks each. Work out the output first, then check.",
      questions: [
        {
          id: "pc21",
          title: "Rule Priority",
          marks: 5,
          tag: "4.1 · Rule priority",
          prompt: `Read the code, provide both print outputs, and explain why the second output differs.`,
          code: CODE_41,
          parts: [
            {
              label: "First print output",
              type: "mcq",
              marks: 2,
              options: [
                { text: "stop", correct: true, why: "Correct. person_ahead is 1, and that test comes first, so it returns immediately." },
                { text: "charge", correct: false, why: "charge is only reached when person_ahead is not 1." },
                { text: "move", correct: false, why: "move is the fallback after both tests fail." },
                { text: "Both stop and charge", correct: false, why: "The first matching if returns, so the second test never runs." },
              ],
              why: "First match wins: person_ahead = 1 → “stop”.",
            },
            {
              label: "Second print output",
              type: "mcq",
              marks: 2,
              options: [
                { text: "stop", correct: false, why: "person_ahead is now 0, so the first condition is false." },
                { text: "charge", correct: true, why: "Correct. The first test fails, the battery test passes, so charge is returned." },
                { text: "move", correct: false, why: "move is reached only if both conditions fail, but battery_low is still 1." },
                { text: "An error", correct: false, why: "The dictionary key still exists; its value simply changed to 0." },
              ],
              why: "battery_low = 1 now triggers the second branch → “charge”.",
            },
            {
              label: "Why the outputs differ",
              type: "mcq",
              marks: 1,
              options: [
                { text: "Because the if tests are checked in order and the first true one returns", correct: true, why: "Correct. Priority is decided by code order, not by importance." },
                { text: "Because Python sorts the conditions alphabetically", correct: false, why: "Python does not reorder your if statements." },
                { text: "Because the dictionary lost a key", correct: false, why: "All keys remain; only person_ahead's value changed." },
                { text: "Because return statements are random", correct: false, why: "Execution is deterministic." },
              ],
              why: "Code order is priority: person_ahead is tested before battery_low.",
            },
          ],
        },
        {
          id: "pc22",
          title: "A* Candidate Ranking",
          marks: 5,
          tag: "4.2 · A* candidate ranking",
          prompt: `Compute the dictionary printed as <code>scores</code>, then the string printed as <code>best</code>. Explain why the chosen node has the highest priority.`,
          code: CODE_42,
          parts: [
            {
              label: "scores['A']",
              type: "numeric",
              marks: 1,
              answer: 7,
              tol: 0.01,
              steps: ["A: g = 2, h = 5 → 2 + 5 = 7"],
              why: "The dictionary comprehension sums each (g, h) pair.",
            },
            {
              label: "scores['B']",
              type: "numeric",
              marks: 1,
              answer: 6,
              tol: 0.01,
              steps: ["B: 4 + 2 = 6"],
              why: "B → 6, the smallest score.",
            },
            {
              label: "scores['C']",
              type: "numeric",
              marks: 1,
              answer: 7,
              tol: 0.01,
              steps: ["C: 3 + 4 = 7"],
              why: "The printed dictionary is {'A': 7, 'B': 6, 'C': 7}.",
            },
            {
              label: "Printed best",
              type: "mcq",
              marks: 1,
              options: [
                { text: "A", correct: false, why: "A has score 7, which ties with C but is not the minimum." },
                { text: "B", correct: true, why: "Correct. B has the lowest score, 6." },
                { text: "C", correct: false, why: "C has 7, not the minimum." },
                { text: "{'A': 7, 'B': 6, 'C': 7}", correct: false, why: "That is the scores dictionary, not the key with the smallest value." },
              ],
              why: "min over values 7, 6, 7 returns key B.",
            },
            {
              label: "Why it has the highest priority",
              type: "mcq",
              marks: 1,
              options: [
                { text: "Because it has the smallest g + h, which A* expands first", correct: true, why: "Correct. Lowest f = highest priority." },
                { text: "Because it has the largest h", correct: false, why: "h alone is not the priority; f combines g and h." },
                { text: "Because its name sorts first", correct: false, why: "min uses the values, not the letters." },
                { text: "Because it is the last in the dictionary", correct: false, why: "Order in the dictionary does not decide the minimum." },
              ],
              why: "Lowest f wins: 6 < 7.",
            },
          ],
        },
        {
          id: "pc23",
          title: "One Q-Learning Update",
          marks: 5,
          tag: "4.3 · One Q-learning update",
          prompt: `Give <code>target</code> and the updated <code>Q</code> value.`,
          code: CODE_43,
          parts: [
            {
              label: "target",
              type: "numeric",
              marks: 2,
              answer: 4,
              tol: 0.01,
              steps: ["target = 0 + 0.8 × 5", "= 4.0"],
              why: "r + γ · next_best = 0 + 0.8 × 5 = 4.0.",
            },
            {
              label: "Updated Q",
              type: "numeric",
              marks: 3,
              answer: 3.5,
              tol: 0.01,
              steps: ["Q = 3 + 0.5 × (4 − 3)", "= 3 + 0.5", "= 3.5"],
              why: "The TD error is 4 − 3 = 1, so Q rises by 0.5 to 3.5.",
            },
          ],
        },
      ],
    },

    {
      roman: "V",
      title: "Integrated Understanding",
      blurb:
        "Two written questions, 10 marks each. Write your answer first, then tick each point the marking scheme looks for and compare with the key.",
      questions: [
        {
          id: "pc24",
          title: "Different Methods in the Same Delivery Problem",
          marks: 10,
          type: "checklist",
          tag: "5.1 · Different methods, one problem",
          prompt: `For the campus delivery example, explain in one short sentence EACH how these approaches evaluate candidate actions or routes: (i) rules/forward chaining; (ii) UCS or A*; (iii) Minimax; (iv) Bayesian inference and expected utility; (v) supervised learning; (vi) Q-learning. State the key information used by each. Also explain briefly why Bayesian inference alone does not find a collision-free route.`,
          points: [
            {
              label: "(i) Rules / forward chaining",
              marks: 1.5,
              text: "Match known facts against IF–THEN rules to infer which actions are valid; the key information is the current facts plus the rule base.",
              key: "Rules/forward chaining: match known facts to IF–THEN rules to infer valid actions (1.5).",
            },
            {
              label: "(ii) UCS / A*",
              marks: 1.5,
              text: "Order the frontier by accumulated cost g, or by f = g + h; the key information is the edge costs, plus the heuristic for A*.",
              key: "UCS/A*: use accumulated path cost g or f = g + h to prioritize nodes (1.5).",
            },
            {
              label: "(iii) Minimax",
              marks: 1.5,
              text: "Back up MIN and MAX values from the leaves, assuming the least favourable response from the opponent or environment.",
              key: "Minimax: evaluate the least favorable response from an opponent or environment and back up MIN/MAX values (1.5).",
            },
            {
              label: "(iv) Bayes and expected utility",
              marks: 1.5,
              text: "Update state probabilities with the evidence, then compare probability-weighted utilities; the key information is the likelihoods and the utilities of each outcome.",
              key: "Bayes and expected utility: update state probabilities with evidence and compare probability-weighted utilities (part of the 2 marks for iv).",
            },
            {
              label: "(v) Supervised learning",
              marks: 1.5,
              text: "Train on labelled examples to predict delivery time or a safety probability that supports route evaluation.",
              key: "Supervised learning: train on labeled examples to predict delivery time or safety probability to support route evaluation (1.5).",
            },
            {
              label: "(vi) Q-learning",
              marks: 2,
              text: "Estimate Q(s, a) from immediate and discounted future rewards to learn how good each action is.",
              key: "Q-learning: estimate Q(s, a) using immediate and future rewards to learn action values (2).",
            },
            {
              label: "The limit of Bayesian inference",
              marks: 0.5,
              text: "Bayesian inference alone gives beliefs, not a plan, so planning and constraints are still needed to guarantee a collision-free route.",
              key: "Bayesian inference alone does not produce a safe route; planning and constraints remain necessary (the rest of the 2 marks for iv).",
            },
          ],
        },
        {
          id: "pc25",
          title: "How Machine Learning Supports Route Decisions",
          marks: 10,
          type: "checklist",
          tag: "5.2 · Machine learning for route decisions",
          prompt: `Historical records include route distance, weather, congestion level, actual delivery time, and whether a route was safe.`,
          points: [
            {
              group: "(a)",
              groupText: "What type of learning task is predicting “safe or unsafe”? How can its output screen candidate routes?",
              groupMarks: 4,
              label: "Task type",
              marks: 1,
              text: "Binary classification — two labels, safe or unsafe.",
              key: "(a) Binary classification (1).",
            },
            {
              label: "Output",
              marks: 1,
              text: "The model outputs a safety probability (or class), not a route.",
              key: "Output safety probability or class (1).",
            },
            {
              label: "Screening",
              marks: 2,
              text: "A threshold (for example P(safe) ≥ 0.8) or a safety score screens the candidate routes before any time comparison.",
              key: "Use a threshold or safety score to screen candidate routes (2).",
            },
            {
              group: "(b)",
              groupText: "What type of task is predicting delivery time? Assuming both candidate routes meet the same safety requirements, how can predicted times be compared?",
              groupMarks: 3,
              label: "Task type",
              marks: 1,
              text: "Regression — the target is a continuous number of minutes.",
              key: "(b) Regression (1).",
            },
            {
              label: "Output",
              marks: 1,
              text: "The output is an estimated delivery time in minutes.",
              key: "Output estimated minutes (1).",
            },
            {
              label: "Comparing routes",
              marks: 1,
              text: "Among candidates that satisfy the same safety requirements, favour the smaller predicted time.",
              key: "Favor the smaller predicted time among candidates that satisfy safety constraints (1).",
            },
            {
              group: "(c)",
              groupText: "Outline “model prediction → loss calculation → gradient calculation → parameter update,” and explain why the shortest predicted time does not necessarily mean a route can be executed.",
              groupMarks: 3,
              label: "The loop",
              marks: 1.5,
              text: "Forward prediction → loss calculation → gradient calculation → parameter update.",
              key: "Forward prediction → loss calculation → gradient calculation → parameter update (1.5).",
            },
            {
              label: "Why the shortest time is not enough",
              marks: 1.5,
              text: "A time prediction alone does not prove reachability, obstacle clearance, or the absence of multi-robot collisions — planning and safety checks are still required.",
              key: "A time prediction alone does not prove reachability, obstacle clearance, or absence of multi-robot collisions—planning and safety checks are required (1.5).",
            },
          ],
        },
      ],
    },
  ],
};
