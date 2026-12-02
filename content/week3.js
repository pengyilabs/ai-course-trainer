/* Week 3 — Game Search and Automated Planning.
   All slide images come from the professor's own Week 3 deck (36 pages).
   All code is quoted from ai_week3_game_planning_project.py, with line numbers.
   Every number below was produced by running that file (see notes in the sections). */

window.WEEK3 = {
  id: "week3",
  n: 3,
  title: "Games and Planning",
  date: "",
  tagline:
    "Week 2 found a route on a map that stayed still. This week the map answers back — a patrol cart can block the path — and the delivery is no longer one step but four.",
  chips: ["36 professor slides", "8 steps", "22 checks", "1 Python project"],
  objectives: [
    "Understand adversarial decision making in multi-agent environments: explain why a moving opponent makes route search insufficient, and name the state, actions, MAX and MIN, termination and utility of a game problem.",
    "Master the basic process of Minimax: evaluate the leaves, back the values up the tree, and choose at the root the action that survives the opponent's best reply.",
    "Master the basic process of alpha–beta pruning: maintain α and β, cut a branch when α ≥ β, and state that the Minimax result does not change.",
    "Score a position with the utility function and stop the search at a depth limit, knowing that a cut-off leaf is an estimate rather than a real outcome.",
    "Understand planning problems — initial state, goal, action set, preconditions and effects — and arrange the actions forward from the initial state or backward from the goal.",
    "Be able to run the Python code and complete the campus robot example: the Minimax and alpha–beta search plus the four-step delivery plan.",
  ],
  sections: [
    {
      id: "s1",
      num: "01",
      title: "A world that moves: games are search problems with an opponent",
      goal:
        "Explain why a moving opponent turns a fixed campus map into a game problem, and name the state, actions, MAX and MIN, termination and utility that describe it.",
      exam:
        "Paper C I.5 — why MAX accounts for MIN's response in Minimax",
      slides: [
        { n: 2, cap: "Where Week 3 fits in the 8-week course" },
        { n: 4, cap: "Scenario: campus delivery has become more complex" },
        { n: 5, cap: "Two core methods this week" },
        { n: 6, cap: "One picture to understand this week" },
        { n: 7, cap: "How do we represent a game problem?" },
        { n: 8, cap: "Utility function: how do we judge a position?" },
      ],
      flow: [
        { p: `The week sits on one straight line: <b>opponent changes → game search → multi-step planning → executable action</b>. Week 2 answered “where can I go”. Week 3 asks two harder questions: what happens when something else on the map moves, and how does a task get done in order.` },
        { slide: 2, cap: "Where Week 3 fits in the 8-week course" },
        { p: `The change is the whole point of the week. The old situation was a fixed map where obstacles “usually did not move on their own”, so search was enough. The new situation has a patrol cart that can move and block the route, a robot that “cannot look at only the current step”, and a task — pick up → deliver → return — that has to be arranged in advance. Same robot, same grid, different problem.` },
        { slide: 4, cap: "Scenario: campus delivery has become more complex" },
        { p: `Two methods answer those questions: game search for an opponent, automated planning for a multi-step task.` },
        { slide: 5, cap: "Two core methods this week" },
        { p: `Put together, the two methods make one picture: a robot facing a moving opponent while completing a multi-step delivery plan.` },
        { slide: 6, cap: "One picture to understand this week" },
        { p: `A game problem therefore has five ingredients: <b>state</b> (robot position, opponent position, goal, obstacles), <b>action</b> (the directions either side can move), <b>player</b> (MAX is the robot, MIN is the opponent), <b>termination</b> (reach the goal, get intercepted, or hit the search-depth limit), and <b>utility</b> (a number saying how good an outcome is). The slogan is worth memorising: game search chooses the optimal action in a tree where “I move one step, then the opponent moves one step”.` },
        { slide: 7, cap: "How do we represent a game problem?" },
        { p: `The project's state object is exactly that list, and nothing more:` },
        { p: `<code>robot</code>, <code>guard</code>, <code>goal</code>, <code>obstacles</code>, <code>turn</code> — see the quote below. Note <code>turn</code>: whose move it is, is part of the state, because the same board with the robot to move is a different problem from the same board with the guard to move.` },
        { p: `The scoring rule used throughout the week is <p class="formula">U(s) = −5×dist(robot, goal) + 2×dist(robot, guard)</p> Reading it: closer to the goal is better, farther from the guard is safer, and the two wishes are added with weights 5 and 2. The design is not unique — “different designs lead to different robot behavior”. Line 56 of the project is this formula, and lines 49–52 add two terminal values, +100 for arriving and −100 for being caught.` },
        { slide: 8, cap: "Utility function: how do we judge a position?" },
      ],
      keypoints: [
        `<b>The opponent is part of the state.</b> If the position of the cart or the turn is missing, the “state” does not describe the problem.`,
        `<b>Game search picks the current action, planning orders many actions.</b> Keeping them apart matters: one line answers “what hurts me most”, the other produces an action sequence.`,
        `<b>Utility is a design choice, not a measurement.</b> The weights 5 and 2 are the professor's, and changing them changes where the robot walks.`,
        `<b>Termination has three doors:</b> goal reached, robot caught, or depth exhausted — the third one is what makes depth a topic at all (section 04).`,
      ],
      code: {
        file: "ai_week3_game_planning_project.py",
        lines: "lines 21–27",
        lang: "python",
        src: `@dataclass(frozen=True)
class GameState:
    robot: Tuple[int, int]
    guard: Tuple[int, int]
    goal: Tuple[int, int]
    obstacles: frozenset
    turn: str = "ROBOT"   # ROBOT maximizes, GUARD minimizes`,
        note: `The same class appears here and matches line for line. <code>frozen=True</code> means a state is never edited: every successor is a new object, which is what lets the search treat states as values.`,
      },
      questions: [
        {
          id: "w3.q1",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Why is Week 2's route search no longer enough once the patrol cart can move?`,
          options: [
            {
              text: `Because the cart answers back: a route that looks best now can be blocked after the cart moves, so each candidate move has to be judged by the opponent's best reply.`,
              correct: true,
              why: `Correct. The other side's moves “affect my outcome”, so the decision needs the opponent's best response built in.`,
            },
            {
              text: `Because search algorithms cannot handle grids with obstacles.`,
              correct: false,
              why: `They can — that was Week 2. The new difficulty is a second agent, not the grid.`,
            },
            {
              text: `Because once a cart exists, the goal state is unreachable.`,
              correct: false,
              why: `The goal is still reachable. The robot simply has to plan for being intercepted (utility −100), not give up.`,
            },
            {
              text: `Because A* needs a heuristic and games have none.`,
              correct: false,
              why: `Games use utility and depth limits as the guide. The reason to change method is the opponent, not the absence of a heuristic.`,
            },
          ],
          explain: `The one-liner is the whole answer: “I choose the best; the opponent chooses what hurts me most.” That is a different computation from shortest path.`,
        },
      ],
    },

    {
      id: "s2",
      num: "02",
      title: "Minimax: I move, then you move",
      goal:
        "Trace Minimax on a game tree — evaluate the leaves, take the minimum at MIN layers and the maximum at MAX layers — and state the action the root chooses.",
      exam:
        "Paper C III.3 — Minimax with two MIN nodes: both MIN values, the MAX root, the chosen route (6 marks); V.1(iii) — one sentence on how Minimax evaluates candidate actions",
      slides: [
        { n: 9, cap: "The intuition behind Minimax" },
        { n: 10, cap: "Steps of the Minimax algorithm" },
        { n: 11, cap: "A numeric example of Minimax" },
        { n: 12, cap: "The same example, drawn as a tree" },
      ],
      flow: [
        { p: `Minimax works on two layers. A <b>MAX</b> layer is the robot: it takes the maximum over the candidate moves. A <b>MIN</b> layer is the opponent: it takes the minimum, because it wants the robot's result to be worse. The robot must assume the minimum happens — that assumption is what makes the answer safe.` },
        { slide: 9, cap: "The intuition behind Minimax" },
        { p: `The algorithm itself is five steps: generate the tree, evaluate the leaves, take minima at MIN layers, take maxima at MAX layers, then choose at the root the action with the maximum value. Everything is “backed up from the leaves to the root” — values flow upward, actions are chosen on the way down.` },
        { slide: 10, cap: "Steps of the Minimax algorithm" },
        { p: `The numeric example is deliberately small: three actions scoring 3, 5 and 2 after the opponent's best reply, so MAX chooses max(3, 5, 2) = 5, action B. The reason for B matters: it is chosen “not because B looks best immediately, but because it remains best after considering the opponent's reply”. That is why minimax is called a “conservative but safe” rule.` },
        { slide: 11, cap: "A numeric example of Minimax" },
        { p: `Drawn out, the same idea is a five-level tree (levels 0 to 4). Read it bottom-up: at level 3 the boxes take minima of the leaves below them — min(10, +∞) = 10, min(−10, 7) = −10, min(−∞, −7) = −∞, min(−7, −5) = −7. At level 2 the circles take maxima: max(10, −10) = 10 and max(5, −7) = 5. At level 1 the boxes take minima again: min(10, −10) = −10 and min(5, −7) = −7. At level 0: max(−10, −7) = <b>−7</b>, which is the value printed at the root.` },
        { slide: 12, cap: "The same example, drawn as a tree" },
        { p: `Now the code. The recursion is short enough to read line by line, and it is exactly the five steps: the base case on line 69 returns a score instead of searching; the <code>ROBOT</code> branch starts from <code>−inf</code> and keeps the largest value; the <code>GUARD</code> branch starts from <code>+inf</code> and keeps the smallest. The pair returned is always <b>(value, action)</b>, and the child's action is thrown away with <code>_</code> — only the value travels upward, only the root's action matters.` },
        { p: `One detail students miss: the comparison is strict (<code>&gt;</code> on line 75, <code>&lt;</code> on line 82). On a tie the earlier action in iteration order survives. Since <code>legal_moves</code> walks the <code>ACTIONS</code> dictionary in the order UP, DOWN, LEFT, RIGHT, STAY, a tie is resolved toward the first of those that is legal — which is why the real run prints UP and not RIGHT (see section 04).` },
      ],
      keypoints: [
        `<b>MAX = us, MIN = them.</b> Only the labels alternate; the tree never changes shape.`,
        `<b>Values up, actions down.</b> Each call returns the backed-up value plus the best action for that node; parents ignore the child's action.`,
        `<b>+inf and −inf are sentinels</b>, not real scores. They only guarantee that the first child always wins the comparison.`,
        `<b>Strict inequality decides ties.</b> Two moves with the same value produce the same answer only if you know the iteration order — here the key order of <code>ACTIONS</code>: UP, DOWN, LEFT, RIGHT, STAY.`,
      ],
      pointer: {
        step: 7,
        tag: "Homework",
        title: "Sheet 1 starts here: change the board, not the code",
        text: "Move the guard, add an obstacle and change the depth — the sheet asks whether the printed action moves with them.",
      },
      code: {
        file: "ai_week3_game_planning_project.py",
        lines: "lines 68–84",
        lang: "python",
        src: `def minimax(state: GameState, depth: int):
    if depth == 0 or terminal(state):
        return utility(state), None
    if state.turn == "ROBOT":
        best_value, best_action = float("-inf"), None
        for action, child in successors(state):
            value, _ = minimax(child, depth - 1)
            if value > best_value:
                best_value, best_action = value, action
        return best_value, best_action
    else:
        best_value, best_action = float("inf"), None
        for action, child in successors(state):
            value, _ = minimax(child, depth - 1)
            if value < best_value:
                best_value, best_action = value, action
        return best_value, best_action`,
        note: `The same function appears with one spelling difference: the worked version writes <code>best_value, best_action = -float("inf"), None</code> where the project writes <code>float("-inf")</code>; both are the same sentinel, and the recursion is identical line for line.`,
      },
      questions: [
        {
          id: "w3.q2",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `In this project's Minimax, which side is MAX and which is MIN?`,
          options: [
            {
              text: `The robot is MAX (it maximises the utility) and the guard is MIN (it minimises it).`,
              correct: true,
              why: `Correct. Line 27 says it in a comment: “ROBOT maximizes, GUARD minimizes”. The <code>ROBOT</code> branch of <code>minimax</code> keeps the largest value, the guard branch the smallest.`,
            },
            {
              text: `The guard is MAX because it is chasing, and the robot is MIN because it is running away.`,
              correct: false,
              why: `Labels follow the utility, not the mood. The utility is written from the robot's point of view, so whoever wants a high U is MAX — the robot.`,
            },
            {
              text: `Both sides are MAX; the difference is only which moves are legal.`,
              correct: false,
              why: `If both maximised, the guard would help the robot reach the goal. Minimax requires an opposed layer.`,
            },
            {
              text: `The turn field decides per node who is MAX and who is MIN.`,
              correct: false,
              why: `The turn decides whose move it is, not the objective. The objective is fixed: robot up, guard down.`,
            },
          ],
          explain: `The quick quiz version asks the same thing (“who does the MAX layer usually represent?” — our agent). In code, check the comment on line 27 and the two comparison directions on lines 75 and 82.`,
        },
        {
          id: "w3.q3",
          tag: "Calculation",
          type: "numeric",
          marks: 2,
          prompt: `The demo starts from <code>robot=(4, 0)</code>, <code>guard=(2, 3)</code>, <code>goal=(0, 4)</code>. Using the project's utility (lines 48–56), what score does that <b>starting position</b> get? (It is not terminal, so the linear formula applies.)`,
          answer: -30,
          tol: 0.5,
          unit: "U",
          steps: [
            "Distances are Manhattan (|Δrow| + |Δcol|), not straight lines.",
            "dist(robot, goal) = |4−0| + |0−4| = 4 + 4 = 8",
            "dist(robot, guard) = |4−2| + |0−3| = 2 + 3 = 5",
            "U = −5×8 + 2×5 = −40 + 10 = −30",
          ],
          explain: `Running <code>utility</code> on that state prints −30. This is also the value Minimax would return at depth 0, which is worth remembering when the next question asks for depth 4.`,
        },
        {
          id: "w3.q4",
          tag: "Calculation",
          type: "numeric",
          marks: 4,
          prompt: `Run the project's <code>minimax</code> on the demo state with <code>depth=4</code>. What <b>value</b> comes back at the root?`,
          answer: -26,
          tol: 0.5,
          unit: "U",
          steps: [
            "The robot stands at (4, 0), so DOWN and LEFT leave the 5×5 board (inside(), lines 30–32). Only 3 root moves are legal: UP, RIGHT, STAY.",
            "UP → the guard has 5 legal replies from (2, 3); their backed-up scores are −24, −24, −26, −24, −26, and MIN keeps −26.",
            "RIGHT → replies score −24, −26, −26, −24, −26, so MIN keeps −26.",
            "STAY → replies score −27, −29, −29, −27, −29, so MIN keeps −29.",
            "MAX chooses max(−26, −26, −29) = −26, and the strict > on line 75 keeps the first of the two tied moves, UP.",
          ],
          explain: `The file prints “Minimax: -26 UP” at depth 4. Two of the three root moves tie at −26, which is exactly the situation a tidy diagram hides — say “value −26” in an exam, and add “UP is printed because of the tie-break” if the action is asked for.`,
        },
      ],
    },

    {
      id: "s3",
      num: "03",
      title: "Alpha–beta: the same answer for less work",
      goal:
        "Apply alpha–beta pruning by tracking α and β, cutting a branch when α ≥ β, and showing that the answer matches full Minimax.",
      exam:
        "Paper C II.3 — true or false: alpha–beta skips branches that cannot affect the Minimax decision",
      videos: [
        {
          url: "https://youtu.be/zp3VMe0Jpf8",
          label: "Video explainer · Minimax with alpha–beta pruning (John Levine)",
        },
      ],
      slides: [
        { n: 13, cap: "Why do we need alpha-beta pruning?" },
        { n: 14, cap: "What do α and β mean?" },
        { n: 15, cap: "Steps of alpha-beta pruning" },
        { n: 16, cap: "The same steps, drawn as a tree" },
      ],
      flow: [
        { p: `The starting point is a cost problem: the tree grows as <b>b^d</b>, one more level multiplies the work by the branching factor, and “many branches cannot affect the final decision”. The idea of pruning follows from that last clause: if a branch cannot possibly become better, stop evaluating it. What is thrown away is computation that cannot change the answer — the promise is “compute less, but keep the same answer”.` },
        { slide: 13, cap: "Why do we need alpha-beta pruning?" },
        { p: `Two numbers do the work. <b>α</b> is the best value MAX can guarantee so far (α = max found so far); <b>β</b> is the best value MIN can guarantee so far (β = min found so far). If a later branch is already worse than α, MAX need not care about it; if it is already worse than β, MIN need not care. The cut-off condition is <code>α ≥ β</code>.` },
        { slide: 14, cap: "What do α and β mean?" },
        { p: `Pruning is then five steps: search left to right, update α at MAX layers, update β at MIN layers, stop expanding the current branch when α ≥ β, and carry on with the branches that can still matter.` },
        { slide: 15, cap: "Steps of alpha-beta pruning" },
        { p: `One cut is enough to see the rule. The root is MAX with two MIN children. The left child sees leaves 2 and 7, so it is at most 2 — MIN will not pick 7 — which sets α = 2. The right child sees a 1 first, so it is at most 1, which is already ≤ α; the fourth leaf (left blank in the picture) is never looked at, and the root's value stays 2.` },
        { slide: 16, cap: "The same steps, drawn as a tree" },
        { p: `The code adds three things to Minimax: two parameters with defaults <code>−inf</code> and <code>+inf</code>, the two bounds updated in place (lines 94–95 and 103–104), and a <code>break</code> when the bounds cross (lines 96–97 and 105–106). Note what is returned: the MAX branch returns <code>alpha</code> and the MIN branch returns <code>beta</code>, not a separate <code>best_value</code>. From an inner node that value is therefore a bound rather than a proof; at the root α starts at <code>−inf</code>, so the root value is exact — which is why the run can agree with Minimax exactly.` },
        { p: `Measured on this file at depth 4, plain Minimax calls <code>utility</code> 231 times and alpha–beta 54 times: 177 leaf evaluations disappear and both still return −26 with action UP. Pruning is a change in <b>how much</b> is computed, never in <b>what</b> is computed: the result stays the same.` },
      ],
      keypoints: [
        `<b>α is a floor for MAX, β is a ceiling for MIN.</b> A cut happens when the floor and ceiling meet or cross.`,
        `<b>Pruning is order-sensitive.</b> Left-to-right on a lucky ordering prunes far more; the bound values depend on which child is examined first.`,
        `<b>The answer is unchanged.</b> 231 leaves versus 54 leaves, identical value and identical action.`,
        `<b>The code's return value is a bound.</b> Only the root's α is the true Minimax value, because it starts at −inf.`,
      ],
      code: {
        file: "ai_week3_game_planning_project.py",
        lines: "lines 87–107",
        lang: "python",
        src: `def alphabeta(state: GameState, depth: int, alpha=float("-inf"), beta=float("inf")):
    if depth == 0 or terminal(state):
        return utility(state), None
    if state.turn == "ROBOT":
        best_action = None
        for action, child in successors(state):
            value, _ = alphabeta(child, depth - 1, alpha, beta)
            if value > alpha:
                alpha, best_action = value, action
            if alpha >= beta:
                break
        return alpha, best_action
    else:
        best_action = None
        for action, child in successors(state):
            value, _ = alphabeta(child, depth - 1, alpha, beta)
            if value < beta:
                beta, best_action = value, action
            if beta <= alpha:
                break
        return beta, best_action`,
        note: `The same function appears with two cosmetic differences: the worked version writes <code>depth-1</code> without spaces and omits the space in <code>alpha=-float("inf")</code>; the logic is identical. The project's version keeps the guard branch's cut as <code>beta &lt;= alpha</code>, the mirror image of the robot's <code>alpha &gt;= beta</code>.`,
      },
      questions: [
        {
          id: "w3.q5",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“Alpha–beta pruning can return a different action from plain Minimax, because it skips parts of the tree.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `Pruning removes only branches that cannot change the root value. Skipping work is not the same as skipping evidence.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. Pruning is designed to leave the result alone; on this file both searches return −26 UP at depth 4.`,
            },
          ],
          explain: `The only way pruning changes an answer is if the bound logic is wrong. With correct α ≥ β cuts, the pruned subtree is provably irrelevant at the root, so value and action are preserved.`,
        },
        {
          id: "w3.q6",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Under which condition may the search stop expanding the current branch?`,
          options: [
            {
              text: `When α ≥ β — MAX's guaranteed floor has reached MIN's guaranteed ceiling.`,
              correct: true,
              why: `Correct: the α ≥ β pruning condition, and lines 96–97 / 105–106 in the code.`,
            },
            {
              text: `When α ≤ β, because the bounds are still consistent.`,
              correct: false,
              why: `That is the normal, healthy state where no cut is allowed. The cut needs the bounds the other way round.`,
            },
            {
              text: `When a leaf value equals the value of its parent node.`,
              correct: false,
              why: `Equality of two scores says nothing about the other branches; it does not make them irrelevant.`,
            },
            {
              text: `When the depth is even, so the layer is a MAX layer.`,
              correct: false,
              why: `Parity tells you whose turn it is, not whether the remaining siblings can change the result.`,
            },
          ],
          explain: `Say the sentence in the exam form: MAX already has α, so anything MIN can still offer that is ≤ α is worthless; once β ≤ α, MIN's ceiling is no better than MAX's floor, and the rest of the branch is dead.`,
        },
        {
          id: "w3.q7",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `At <code>depth=4</code> on the demo state, how many <b>leaf evaluations</b> does alpha–beta pruning save — that is, how many fewer calls to <code>utility</code> does it make than plain Minimax?`,
          answer: 177,
          tol: 1,
          unit: "leaves",
          steps: [
            "Instrument the file: count calls to utility() during minimax(state, depth=4).",
            "Minimax evaluates 231 leaves.",
            "Alpha–beta evaluates 54 leaves (21 cut-offs stop 21 branches early).",
            "Saved = 231 − 54 = 177 leaf evaluations.",
            "Both searches still return −26 with action UP, so all 177 were genuinely irrelevant.",
          ],
          explain: `The numbers come from the file itself, not from a textbook tree: 231 − 54 = 177. If you are asked for a percentage, that is about 77% of the leaf work removed.`,
        },
      ],
    },

    {
      id: "s4",
      num: "04",
      title: "Evaluation functions and depth limits: the score, and where the search stops",
      goal:
        "Read the utility function and the depth limit, and explain why a score at the cut-off is an estimate and how depth changes the search value.",
      slides: [
        { n: 26, cap: "Python ①: the game state" },
        { n: 27, cap: "Python ②: Minimax" },
        { n: 31, cap: "What you will see when you run the code" },
      ],
      flow: [
        { p: `The evaluation function is the part of the search that is not search at all: it is a judgement. Here judgement is two terminal values and one linear score. If the robot stands on the goal it gets <b>+100</b>; if it stands on the guard it gets <b>−100</b>; otherwise it gets <code>−5×dist(robot, goal) + 2×dist(robot, guard)</code>, the same weighted-distance formula that scores every position in the game search.` },
        { p: `Why this matters: at a depth limit most leaves are not terminal, so the search never learns whether the robot would have arrived. It only knows the position “looks” good by this formula. Stop at depth 1 and the robot reaches the same answer as stopping at depth 4 (−27 at depth 1, −29 at depth 2, −26 at depths 3 and 4, all measured on this file), which is the honest lesson: with a heuristic like this, extra depth changes the number but not always the action.` },
        { slide: 26, cap: "Python ①: the game state" },
        { p: `The state must carry everything that changes the decision: positions, goal, obstacles, and whose turn it is. A state missing <code>turn</code> would let the search move the robot twice in a row.` },
        { p: `The cut-off sits on Minimax's first two lines: <code>if depth == 0 or terminal(state): return utility(state), None</code>. The condition mixes two very different reasons to stop — the game really ended (arrival or capture) and we simply ran out of budget. Only the first is a fact about the world; the second is a decision the programmer made.` },
        { slide: 27, cap: "Python ②: Minimax" },
        { p: `The printed run needs one warning. The planning half matches this file exactly: four steps, <code>move_home_to_lab</code> through <code>deliver_package</code>. The game half does not. An older screenshot reports <b>“Minimax: -6 RIGHT / Alpha-beta: -6 RIGHT”</b>; running the project at depth 4 prints <b>“Minimax: -26 UP / Alpha-beta: -26 UP”</b>. That −6 / RIGHT pair matches neither the value nor the move this file produces, so treat the screenshot as stale and the run as the fact. What survives the correction is the comment that comes with it: both algorithms produce the same action, and alpha–beta only evaluates fewer branches.` },
        { slide: 31, cap: "What you will see when you run the code" },
      ],
      keypoints: [
        `<b>Two terminal rewards, one linear score.</b> ±100 for arrival and capture; the rest is the weighted distance formula.`,
        `<b>The depth limit is a budget, not a fact.</b> A cut-off leaf is scored by the heuristic and may be wrong about the real outcome.`,
        `<b>Depth changes the value, not necessarily the move.</b> On this file: −27, −29, −26, −26 at depths 1 to 4, always UP.`,
        `<b>Printed result vs the code:</b> the printed game result (−6 RIGHT) is stale; the real run says −26 UP. The planning output printed alongside it is correct.`,
      ],
      pointer: {
        step: 7,
        tag: "Homework",
        title: "Sheet 1, bullet 3: change the search depth",
        text: "Depths 1 to 6 give −27, −29, −26, −26, −21, −23 — all with the same action on the unchanged board.",
      },
      code: {
        file: "ai_week3_game_planning_project.py",
        lines: "lines 44–56",
        lang: "python",
        src: `def terminal(state: GameState):
    return state.robot == state.goal or state.robot == state.guard


def utility(state: GameState):
    if state.robot == state.goal:
        return 100
    if state.robot == state.guard:
        return -100
    # closer to goal is better; farther from guard is better
    rg = abs(state.robot[0] - state.goal[0]) + abs(state.robot[1] - state.goal[1])
    guard_dist = abs(state.robot[0] - state.guard[0]) + abs(state.robot[1] - state.guard[1])
    return -5 * rg + 2 * guard_dist`,
        note: `The same utility is written as U(s) = −5×dist(robot, goal) + 2×dist(robot, guard) — line 56 is that sentence in Python, with Manhattan distance. Two differences: the planning examples use predicates such as <code>At(robot, Lab)</code>, while the code's planner uses flat fact strings; and the printed run output (−6 RIGHT) does not match the file (−26 UP).`,
      },
      questions: [
        {
          id: "w3.q8",
          tag: "Code reading",
          type: "mcq",
          marks: 1,
          prompt: `Line 69 reads <code>if depth == 0 or terminal(state): return utility(state), None</code>. What does the search actually return at a non-terminal node where <code>depth == 0</code>?`,
          options: [
            {
              text: `The heuristic score of that position and no action, so the parent treats a guess as if it were an outcome.`,
              correct: true,
              why: `Correct. <code>None</code> is the action placeholder; the parent only keeps the value, so a depth-limited score flows up like a real one.`,
            },
            {
              text: `0, because the game has not finished.`,
              correct: false,
              why: `No branch returns 0. The only zeros in the file are inside the ACTIONS vectors.`,
            },
            {
              text: `+100 if the robot is nearer the goal than the guard.`,
              correct: false,
              why: `+100 is reserved for the robot standing exactly on the goal (line 50). Nearness is priced by the −5×distance term.`,
            },
            {
              text: `An exception, because a leaf must be terminal.`,
              correct: false,
              why: `The whole point of the depth limit is that leaves need not be terminal. Nothing is raised.`,
            },
          ],
          explain: `This is the price of bounded search: the value returned for a cut-off node is an <b>estimate</b> produced by the evaluation function. The parent cannot tell the difference, which is why the answer at depth 4 depends on the formula and not only on the rules.`,
        },
        {
          id: "w3.q9",
          tag: "Exam skill",
          type: "mcq",
          marks: 1,
          prompt: `An older run reports “Minimax: -6 RIGHT” and “Alpha-beta: -6 RIGHT”. Running <code>ai_week3_game_planning_project.py</code> prints “Minimax: -26 UP” and “Alpha-beta: -26 UP”. What is the right conclusion?`,
          options: [
            {
              text: `The older report is an earlier run; the file is the artefact you submit, so quote −26 and UP, and note the tie that makes UP the printed move.`,
              correct: true,
              why: `Correct. Same code, two depths or two board settings, different numbers. The run is reproducible; the screenshot is not.`,
            },
            {
              text: `The code is broken, because the value must be −6.`,
              correct: false,
              why: `−6 is not reachable from this utility at these positions: the best three root values are −26, −26 and −29.`,
            },
            {
              text: `The difference is caused by alpha–beta pruning.`,
              correct: false,
              why: `Both printed lines differ from the older report in the same way, and pruning cannot change the value at all.`,
            },
            {
              text: `Both are right; the answer depends on whether the guard or the robot moves first.`,
              correct: false,
              why: `The start state fixes <code>turn="ROBOT"</code> (the dataclass default), so there is no ambiguity to exploit.`,
            },
          ],
          explain: `The exam-safe habit: reproduce, then cite. Say “at depth 4 the program returns −26 with action UP; the −6 RIGHT figure comes from a different run”. You still earn the point about both algorithms agreeing, which holds either way.`,
        },
      ],
    },

    {
      id: "s5",
      num: "05",
      title: "Planning: states, actions, preconditions, effects",
      goal:
        "Write an action as preconditions plus add and delete effects, and test whether it is applicable in the current state.",
      slides: [
        { n: 17, cap: "From game search to planning: another kind of problem" },
        { n: 18, cap: "Four parts of an automated planning problem" },
        { n: 19, cap: "Action model: precondition and effect" },
        { n: 20, cap: "STRIPS-style action representation" },
        { n: 29, cap: "Python ④: planning actions" },
      ],
      flow: [
        { p: `The week splits into two halves. Game search asks how the opponent will move and which action to take <b>now</b>. Planning asks which subtasks exist and in what <b>order</b> — its output is a complete action sequence, not a single move.` },
        { slide: 17, cap: "From game search to planning: another kind of problem" },
        { p: `A planning problem has four parts: the <b>initial state</b> (what facts are true now), the <b>goal state</b> (what facts must be true at the end), the <b>action set</b> (what the robot can do), and the <b>action model</b> (each action's preconditions and effects). One sentence to keep: planning finds an action sequence that turns the initial state into a goal state.` },
        { slide: 18, cap: "Four parts of an automated planning problem" },
        { p: `The simplest action model is <code>Move(A, B)</code>: precondition <code>At(robot, A)</code> and <code>Road(A, B)</code>; effect add <code>At(robot, B)</code>, delete <code>At(robot, A)</code>. The deletion is the part beginners forget — an action is not only an addition, and forgetting the delete leaves the robot in two places at once.` },
        { slide: 19, cap: "Action model: precondition and effect" },
        { p: `STRIPS form does the same job for the delivery task. <code>PickPackage</code> requires <code>At(robot, Lab)</code> and <code>PackageAt(package, Lab)</code>, adds <code>Has(robot, package)</code> and deletes <code>PackageAt(package, Lab)</code>. <code>DeliverPackage</code> requires <code>At(robot, Library)</code> and <code>Has(robot, package)</code>, adds <code>Delivered(package)</code> and deletes <code>Has(robot, package)</code>. Notice the handover: what the first action adds is exactly what the second one requires. That chain is the plan.` },
        { slide: 20, cap: "STRIPS-style action representation" },
        { p: `The project's version is deliberately thin — three frozensets and two one-line functions. <code>applicable</code> is a subset test on the preconditions; <code>apply</code> subtracts the delete set and unions the add set, returning a <b>new</b> set. That is also the right mental model for the next section: a planner is mostly a loop that keeps asking “is this action applicable?”.` },
        { slide: 29, cap: "Python ④: planning actions" },
        { p: `Difference to keep straight: the planning model uses predicates with arguments (<code>At(robot, Lab)</code>), the code uses flat strings (<code>at_lab</code>). Same idea, one argument fewer — the project only ever has one robot and one package.` },
      ],
      keypoints: [
        `<b>Four parts:</b> initial state, goal, action set, action model. Missing one of them makes the problem unsolvable rather than hard.`,
        `<b>An action needs a delete list.</b> Otherwise the old fact survives and the state becomes inconsistent.`,
        `<b>applicable = precondition ⊆ state.</b> Line 122 is that sentence, exactly.`,
        `<b>apply = (state − delete) ∪ add.</b> Effects overwrite the world; they do not negotiate with it.`,
      ],
      code: {
        file: "ai_week3_game_planning_project.py",
        lines: "lines 113–126",
        lang: "python",
        src: `@dataclass(frozen=True)
class Action:
    name: str
    pre: frozenset
    add: frozenset
    delete: frozenset


def applicable(action: Action, state: Set[str]):
    return action.pre.issubset(state)


def apply(action: Action, state: Set[str]):
    return (state - set(action.delete)) | set(action.add)`,
        note: `The same two functions appear. The <code>Action</code> block is identical; the project's version just sits under a <code>@dataclass(frozen=True)</code> so an action definition cannot be mutated while planning.`,
      },
      questions: [
        {
          id: "w3.q10",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `Using the two functions above, the state is <code>{"at_lab", "package_at_lab"}</code>. Which action is applicable?`,
          code: `        Action("move_home_to_lab", frozenset({"at_home"}), frozenset({"at_lab"}), frozenset({"at_home"})),
        Action("pick_package", frozenset({"at_lab", "package_at_lab"}), frozenset({"has_package"}), frozenset({"package_at_lab"})),
        Action("move_lab_to_library", frozenset({"at_lab"}), frozenset({"at_library"}), frozenset({"at_lab"})),
        Action("deliver_package", frozenset({"at_library", "has_package"}), frozenset({"delivered"}), frozenset({"has_package"})),`,
          options: [
            {
              text: `<code>pick_package</code> — and also <code>move_lab_to_library</code>, since at_lab alone satisfies it.`,
              correct: true,
              why: `Correct. Both precondition sets are subsets of the state. <code>applicable</code> does not care what the action adds; it only tests <code>pre ⊆ state</code>.`,
            },
            {
              text: `Only <code>pick_package</code>, the other three fail.`,
              correct: false,
              why: `<code>move_lab_to_library</code> needs only <code>at_lab</code>, which is present. Two actions pass, not one.`,
            },
            {
              text: `None, because <code>has_package</code> is still missing.`,
              correct: false,
              why: `<code>has_package</code> is what <code>pick_package</code> produces, not what it requires. Requiring it would make the task impossible.`,
            },
            {
              text: `All four, because <code>apply</code> would add the missing facts anyway.`,
              correct: false,
              why: `<code>apply</code> is only called after <code>applicable</code> returns True; it never invents preconditions.`,
            },
          ],
          explain: `This is the same in-class exercise in a harder form: given the state <code>At(robot, Lab), PackageAt(book, Lab)</code>, can <code>PickPackage</code> run? Yes, and the fact added is <code>Has(robot, book)</code> — in this file, <code>has_package</code>.`,
        },
        {
          id: "w3.q11",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“Since <code>apply</code> only builds a new set, calling it on an action whose preconditions are false is harmless: <code>forward_plan</code> would just apply it anyway.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `Acquiring the effect without earning the precondition is precisely the cheating the precondition exists to forbid.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. Lines 137–138 call <code>apply</code> only inside <code>if applicable(a, state)</code>, so inapplicable actions are filtered before any effect is added.`,
            },
          ],
          explain: `<code>apply</code> itself is indeed unconditional — it just does set arithmetic. The guarantee comes from the caller, not the function: the planner is a loop of “applicable? then apply”. If you write your own planner and forget the test, the robot teleports and the plan looks short and wrong.`,
        },
      ],
    },

    {
      id: "s6",
      num: "06",
      title: "Forward or backward, and why planning is still search",
      goal:
        "Distinguish forward planning from the initial state and backward planning from the goal, and explain why planning is search with action semantics.",
      slides: [
        { n: 21, cap: "Forward planning: from the present toward the goal" },
        { n: 22, cap: "Backward planning: reason backward from the goal" },
        { n: 24, cap: "What is the relationship between planning and search?" },
      ],
      flow: [
        { p: `Forward planning is the loop you already know from Week 2 with a new edge label: start at the initial state, find the actions that are applicable now, apply them to get new states, repeat until the goal is satisfied. Its verdict: intuitive and easy to implement, but it “may generate many states unrelated to the goal”, which is why it needs a search strategy or a heuristic.` },
        { slide: 21, cap: "Forward planning: from the present toward the goal" },
        { p: `Backward planning runs the film in reverse: start from the goal, ask which action can produce it, then ask what that action's preconditions are, and keep going until the preconditions are satisfied by the initial state. Suitable when the goal is clear, the action set is large, and you want to cut irrelevant expansion.` },
        { slide: 22, cap: "Backward planning: reason backward from the goal" },
        { p: `The relationship between the two is simple: in both, nodes are states and edges are actions. The difference is that a planning edge carries semantics — preconditions, add effects, delete effects — so planning is “search with action semantics”. That sentence is the bridge between Week 2 and Week 3.` },
        { slide: 24, cap: "What is the relationship between planning and search?" },
        { p: `The project implements forward only. <code>frontier</code> holds pairs of (state, plan-so-far), <code>visited</code> holds states already reached, the goal test is <code>goal.issubset(state)</code>, and a new state is enqueued with the plan extended by the action's name. Because <code>pop(0)</code> with <code>append</code> is FIFO, the search is breadth-first, so the first plan returned uses the fewest actions. Removing <code>visited</code> would still find plans, but it would happily loop: move to the lab, move back, move to the lab again.` },
        { p: `There is no backward solver in the file, so backward planning must be traced by hand — start from <code>delivered</code>, notice that only <code>deliver_package</code> adds it, so its preconditions <code>at_library</code> and <code>has_package</code> become sub-goals, and continue until you reach <code>at_home</code>. Done that way you obtain the same four actions, in the same order, as the forward run.` },
      ],
      keypoints: [
        `<b>Forward = from facts to goal, backward = from goal to facts.</b> Same plan, opposite direction of reasoning.`,
        `<b>Planning is search with labelled edges.</b> States and actions are unchanged; the action model is the new information.`,
        `<b>pop(0) means breadth-first</b>, which buys a shortest (fewest-action) plan on this problem.`,
        `<b>visited is load-bearing.</b> Without it, a reversible action makes the frontier loop forever.`,
      ],
      code: {
        file: "ai_week3_game_planning_project.py",
        lines: "lines 129–143",
        lang: "python",
        src: `def forward_plan(initial: Set[str], goal: Set[str], actions: List[Action]):
    frontier = [(initial, [])]
    visited = {frozenset(initial)}
    while frontier:
        state, plan = frontier.pop(0)
        if goal.issubset(state):
            return plan
        for a in actions:
            if applicable(a, state):
                ns = apply(a, state)
                fns = frozenset(ns)
                if fns not in visited:
                    visited.add(fns)
                    frontier.append((ns, plan + [a.name]))
    return None`,
        note: `The same function appears with one detail different: it tests <code>if frozenset(ns) not in visited</code> before adding, without naming the temporary <code>fns</code>. The behaviour is identical; the project just computes the frozenset once and reuses it for both the test and the insert.`,
      },
      questions: [
        {
          id: "w3.q12",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Which description is <b>backward</b> planning?`,
          options: [
            {
              text: `Start from the goal, find an action whose effect produces it, treat that action's preconditions as new sub-goals, and repeat until the initial state satisfies them.`,
              correct: true,
              why: `Correct: the chain goal ← action effect ← preconditions ← initial.`,
            },
            {
              text: `Start from the initial state, apply every applicable action, and stop when the goal is a subset of the state.`,
              correct: false,
              why: `That is forward planning — and it is what <code>forward_plan</code> implements.`,
            },
            {
              text: `Start from the goal and search the game tree for the opponent's best reply.`,
              correct: false,
              why: `That mixes planning with game search; the opponent does not appear in a planning problem at all.`,
            },
            {
              text: `Start anywhere and maximise the utility until it stops improving.`,
              correct: false,
              why: `That is a local-search idea, not one of the two planning directions.`,
            },
          ],
          explain: `Backward reasoning pays when the goal is clear, many actions exist, and you want to avoid expanding states irrelevant to the goal. Forward planning's stated weakness is exactly that irrelevant expansion.`,
        },
        {
          id: "w3.q13",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `<code>frontier.pop(0)</code> removes the oldest entry and <code>frontier.append</code> adds at the end. What does that ordering guarantee about the first plan returned?`,
          code: `    frontier = [(initial, [])]
    visited = {frozenset(initial)}
    while frontier:
        state, plan = frontier.pop(0)
        if goal.issubset(state):
            return plan
        for a in actions:
            if applicable(a, state):
                ns = apply(a, state)
                fns = frozenset(ns)
                if fns not in visited:
                    visited.add(fns)
                    frontier.append((ns, plan + [a.name]))`,
          options: [
            {
              text: `The queue is FIFO, so states are expanded by plan length and the first plan found has the fewest actions.`,
              correct: true,
              why: `Correct. Breadth-first order, unit action costs: the first goal test that succeeds is at minimal depth.`,
            },
            {
              text: `The queue is LIFO, so it behaves like depth-first search and returns the first plan it stumbles on.`,
              correct: false,
              why: `<code>pop(0)</code> takes the front, not the back. Depth-first would be <code>pop()</code> or <code>pop(-1)</code>.`,
            },
            {
              text: `It guarantees the plan with the fewest facts added, because <code>apply</code> is a set union.`,
              correct: false,
              why: `The ordering counts actions along the path, not facts. Nothing minimises the number of added facts.`,
            },
            {
              text: `Nothing about the plan: <code>visited</code> alone decides which plan is returned.`,
              correct: false,
              why: `<code>visited</code> prevents revisiting a state; the queue order still decides which of several plans is reached first.`,
            },
          ],
          explain: `Also notice where the goal test sits: before generating successors, so <code>visited</code> never blocks the solution state, and a plan can be returned at the moment its state is dequeued.`,
        },
      ],
    },

    {
      id: "s7",
      num: "07",
      title: "The project's planner, end to end",
      goal:
        "Trace the project's planner end to end, from the campus delivery example to the four actions it prints.",
      slides: [
        { n: 23, cap: "A planning example for campus delivery" },
        { n: 32, cap: "In-class exercise: can this action be executed?" },
        { n: 34, cap: "After-class Python exercises" },
        { n: 35, cap: "Weekly summary" },
      ],
      flow: [
        { p: `The example runs in predicate form: initial <code>At(robot, Home)</code>, <code>PackageAt(book, Lab)</code>, <code>Road(Home, Lab)</code>, <code>Road(Lab, Library)</code>; goal <code>Delivered(book)</code>; plan move → pick → move → deliver. The project's <code>demo_planning</code> is the same story with the roads folded into the action names and the facts flattened to strings.` },
        { slide: 23, cap: "A planning example for campus delivery" },
        { p: `Trace it once by hand. Initial <code>{at_home, package_at_lab}</code>. The only applicable action is <code>move_home_to_lab</code>: it needs <code>at_home</code>, adds <code>at_lab</code>, deletes <code>at_home</code>. Now <code>pick_package</code> becomes applicable and replaces <code>package_at_lab</code> with <code>has_package</code>. <code>move_lab_to_library</code> needs <code>at_lab</code> and swaps it for <code>at_library</code>. Finally <code>deliver_package</code> needs <code>at_library</code> and <code>has_package</code>, adds <code>delivered</code>, removes <code>has_package</code>, and the goal <code>{delivered}</code> is satisfied. Four actions, and the run prints them numbered 1 to 4.` },
        { p: `Why this order and not another: <code>pick_package</code> cannot run at home because <code>at_lab</code> is false, and <code>has_package</code> can only be produced at the lab. The plan is not a preference; it is forced by the precondition chain. Reading a plan is exactly the skill of finding that chain.` },
        { p: `The one-step in-class exercise is the same idea: state <code>At(robot, Lab), PackageAt(book, Lab)</code>, action <code>PickPackage</code> with those two preconditions — yes it can run, and it adds <code>Has(robot, book)</code>.` },
        { slide: 32, cap: "In-class exercise: can this action be executed?" },
        { p: `The after-class exercises ask you to break the plan on purpose: move the guard or add an obstacle and change the depth to see whether the best action changes, and add a <code>charge_battery</code> action with precondition <code>battery_ok</code> to see the plan grow. Both exercises are the cheapest way to check that you understand section 04 and section 05.` },
        { slide: 34, cap: "After-class Python exercises" },
        { p: `The weekly summary is a five-point exam checklist: game search handles other agents; Minimax chooses after the opponent's reply; alpha–beta reduces computation without changing the result; planning turns a task into states, actions, preconditions, effects and goals; forward planning is search for an action sequence in the state space.` },
        { slide: 35, cap: "Weekly summary" },
      ],
      keypoints: [
        `<b>The plan is forced, not chosen.</b> Each step exists because the next action's precondition needs it.`,
        `<b>Four actions, four line-161-to-164 definitions</b> — read them as a chain, not a list.`,
        `<b>Predicates vs fact strings:</b> predicates with arguments versus flat fact strings; same four-step plan.`,
        `<b>Exercise 2 is the real test:</b> add <code>charge_battery</code> with precondition <code>battery_ok</code> and predict the new sequence before you run it.`,
      ],
      pointer: {
        step: 7,
        tag: "Homework",
        title: "Sheet 2 lives here: extend the action list",
        text: "Add charge_battery, make battery_ok matter, and predict which position the plan puts the charge in.",
      },
      code: {
        file: "ai_week3_game_planning_project.py",
        lines: "lines 159–171",
        lang: "python",
        src: `def demo_planning():
    actions = [
        Action("move_home_to_lab", frozenset({"at_home"}), frozenset({"at_lab"}), frozenset({"at_home"})),
        Action("pick_package", frozenset({"at_lab", "package_at_lab"}), frozenset({"has_package"}), frozenset({"package_at_lab"})),
        Action("move_lab_to_library", frozenset({"at_lab"}), frozenset({"at_library"}), frozenset({"at_lab"})),
        Action("deliver_package", frozenset({"at_library", "has_package"}), frozenset({"delivered"}), frozenset({"has_package"})),
    ]
    initial = {"at_home", "package_at_lab"}
    goal = {"delivered"}
    plan = forward_plan(initial, goal, actions)
    print("Plan:")
    for step, name in enumerate(plan, 1):
        print(step, name)`,
        note: `Running the file prints, after the game-search lines: <code>Plan:</code> then <code>1 move_home_to_lab</code>, <code>2 pick_package</code>, <code>3 move_lab_to_library</code>, <code>4 deliver_package</code> — identical to the worked example's planning half, unlike its game-search half.`,
      },
      questions: [
        {
          id: "w3.q14",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Why must <code>move_home_to_lab</code> be the first action of the generated plan, rather than <code>pick_package</code>?`,
          options: [
            {
              text: `Because <code>at_lab</code>, one of <code>pick_package</code>'s preconditions, is only produced by <code>move_home_to_lab</code> — at the initial state the pick is not applicable.`,
              correct: true,
              why: `Correct. The initial state has <code>at_home</code>, and only the move action adds <code>at_lab</code>.`,
            },
            {
              text: `Because the planner sorts actions by name and m comes before p.`,
              correct: false,
              why: `Nothing sorts. The frontier order comes from which actions pass <code>applicable</code>.`,
            },
            {
              text: `Because <code>pick_package</code> deletes <code>package_at_lab</code>, which the goal still needs.`,
              correct: false,
              why: `The goal is <code>{delivered}</code> only, so deleting <code>package_at_lab</code> costs nothing.`,
            },
            {
              text: `Because actions are limited to four steps, so the short move has to come first.`,
              correct: false,
              why: `There is no step limit anywhere in <code>forward_plan</code>; it stops when the goal is a subset of the state.`,
            },
          ],
          explain: `The precondition chain is the plan. If you can answer “which action produces the fact this action needs?”, you can write the plan by hand and use the program only to check it.`,
        },
      ],
    },

    {
      id: "s8",
      num: "08",
      title: "Chapter 3 homework — modify the game, extend the plan",
      goal:
        "Do the Chapter 3 homework the way the sheets ask: change the game environment one knob at a time and see whether the printed action moves with it, then extend the planning task and predict where the new action lands.",
      exam: "Lab report · the two sheets are the same questions Paper C asks about depth and preconditions",
      slides: [],
      flow: [
        { p: `Chapter 3 comes as two sheets again, one per half of the week. <b>Sheet 1, Modify the Game Environment</b>, asks for four edits: move the guard's starting cell, add an obstacle, change the search depth, and observe whether the optimal action changes. <b>Sheet 2, Extend the Planning Task</b>, asks for four more: add a <code>charge_battery</code> action, add a <code>battery_ok</code> precondition, make the robot charge before it delivers, and observe how the plan sequence changes.` },
        { p: `The baseline is the run from step 07: both searches print <b>−26 UP</b>, and the planner prints four actions. The sheets are asking a single question in eight forms — <i>which input actually decides the output?</i> — so change one thing, run, and write down both the value and the action, because they move independently.` },
        { p: `Sheet 1, measured on this file at depth 4. Moving the guard does not always matter, and when it does it matters a lot: guard at (3, 0) gives <b>−28 RIGHT</b>, at (0, 0) <b>−22 RIGHT</b>, at (0, 1) <b>−24 RIGHT</b>, while (1, 2), (1, 4), (2, 3), (2, 4), (3, 3), (3, 4) and (4, 3) all stay <b>−26 UP</b>.` },
        { p: `An obstacle behaves the same way: it only changes the answer when it removes the move the robot wanted. Put one at (3, 0), the cell directly above the robot, and the legal moves from (4, 0) become RIGHT and STAY — the run prints <b>−26 RIGHT</b>. Put it at (4, 1) instead and the legal moves are UP and STAY, so the answer stays <b>−26 UP</b>. Adding an obstacle somewhere harmless, such as (3, 3) or (4, 2), changes nothing at all.` },
        { p: `Depth is the interesting one, because it moves the number and not the action. On the unchanged board Minimax returns <b>−27, −29, −26, −26, −21, −23</b> at depths 1 to 6, and the action is UP every time. So “does the optimal action change with depth?” honestly answers <i>not on this board</i> — but the question is not idle: with the guard moved to (1, 2), depth 4 says UP and depth 5 says <b>−21 RIGHT</b>. A shallow search has not looked far enough to see the move that a deeper one prefers, which is exactly why the depth limit is called a budget.` },
        { p: `Sheet 2 is about the interaction between an action and a precondition, and the first surprise is that adding the action alone changes nothing. Append <code>charge_battery</code> — precondition <code>at_home</code>, effect <code>battery_ok</code> — and the plan is still the same four actions, because no action and no goal requires <code>battery_ok</code>. An effect nobody asks for is dead weight; the shortest plan ignores it.` },
        { p: `Now give <code>deliver_package</code> the extra precondition <code>battery_ok</code> and the plan grows to five: <b>1 charge_battery, 2 move_home_to_lab, 3 pick_package, 4 move_lab_to_library, 5 deliver_package</b>. The charge sits first because its own precondition is <code>at_home</code>. Change that precondition to <code>at_lab</code> and the charge moves to position 2. Drop the precondition entirely (<code>frozenset()</code>) and put the action last in the list, and the planner still charges — but at position 4, immediately before the delivery it is needed for.` },
        { p: `The last observation is the diagnostic one. If you require <code>battery_ok</code> but give <code>charge_battery</code> a precondition no state ever satisfies — <code>battery_low</code>, say — then <code>forward_plan</code> returns <code>None</code>, and <code>demo_planning</code> raises <code>TypeError: 'NoneType' object is not iterable</code> at <code>enumerate(plan, 1)</code>. Read that traceback as information, not as a bug in the file: the planner found no plan, and the demo assumed one existed.` },
      ],
      keypoints: [
        `<b>Baseline:</b> −26 UP from both searches, four planning actions.`,
        `<b>The action changes when a move disappears or the guard's position makes another move better</b> — guard at (3, 0) → RIGHT, obstacle at (3, 0) → RIGHT.`,
        `<b>Depth moves the value, not the action, on the unchanged board:</b> −27, −29, −26, −26, −21, −23 at depths 1 to 6, always UP.`,
        `<b>An action is only as useful as its effect is required.</b> <code>charge_battery</code> alone changes nothing until <code>battery_ok</code> becomes a precondition.`,
        `<b>Where the charge lands is decided by its own precondition</b>: at_home → first, at_lab → second, empty and listed last → just before delivery.`,
        `<b><code>plan is None</code> means no plan exists</b>; the demo's <code>enumerate(plan, 1)</code> is what turns that into a TypeError.`,
      ],
      questions: [
        {
          id: "w3.h1",
          tag: "Sheet 1 · guard",
          type: "mcq",
          marks: 2,
          prompt: `Sheet 1, bullet 1: move the guard's starting cell. On the unchanged board, depth 4 gives −26 UP. Which new guard cell makes the robot open with RIGHT?`,
          options: [
            {
              text: `Guard at (3, 0): the run prints −28 RIGHT.`,
              correct: true,
              why: `Correct. With the guard starting in the robot's own column, the backed-up value drops to −28 and the chosen move flips to RIGHT. (0, 0) and (0, 1) flip it too, with −22 and −24.`,
            },
            {
              text: `Guard at (1, 2): the run prints −26 RIGHT.`,
              correct: false,
              why: `(1, 2) still prints −26 UP at depth 4. It does flip at depth 5 — but that is bullet 3, not bullet 1.`,
            },
            {
              text: `Guard at (2, 4): the run prints −24 RIGHT.`,
              correct: false,
              why: `(2, 4) gives −26 UP. Several guard cells change the <i>value</i> without changing the action, which is exactly what the sheet wants you to notice.`,
            },
            {
              text: `None: the robot always opens with UP whatever the guard does.`,
              correct: false,
              why: `Guard at (3, 0) is a counter-example from a real run: −28 RIGHT.`,
            },
          ],
          explain: `Write both columns in the report — value and action — because they disagree often. On this board, moving the guard changes the action in 3 of the 12 cells tested and changes the value in several more.`,
        },
        {
          id: "w3.h2",
          tag: "Sheet 1 · obstacle",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 2: add an obstacle. You add (3, 0), the cell directly above the robot at (4, 0). What changes?`,
          options: [
            {
              text: `UP stops being a legal move: only RIGHT and STAY remain, and the run prints −26 RIGHT.`,
              correct: true,
              why: `Correct. <code>legal_moves</code> filters by <code>q not in obstacles</code> (line 39), so the move is never generated; nothing about utility changed, the option simply disappeared.`,
            },
            {
              text: `The value drops to −28 and the action stays UP.`,
              correct: false,
              why: `−28 is the guard-at-(3, 0) result. An obstacle does not rescale the utility; it removes moves.`,
            },
            {
              text: `The search returns None, because the robot is trapped.`,
              correct: false,
              why: `RIGHT is still free, so the robot has two legal moves. Trapping it would need obstacles at both (3, 0) and (4, 1).`,
            },
            {
              text: `Nothing: obstacles only affect the guard's legal moves.`,
              correct: false,
              why: `<code>state.obstacles</code> is shared by both sides; the robot's <code>legal_moves</code> call uses the same set.`,
            },
          ],
          explain: `Compare with the same obstacle at (4, 1): legal moves become UP and STAY, and the answer stays −26 UP. An obstacle changes the decision only when it removes the move the decision needed.`,
        },
        {
          id: "w3.h3",
          tag: "Sheet 1 · depth",
          type: "numeric",
          marks: 2,
          prompt: `Bullet 3: change the search depth. On the unchanged board, what value does <code>minimax</code> return at <b>depth 2</b>?`,
          answer: -29,
          tol: 0.5,
          unit: "U",
          steps: [
            "Run minimax(state, depth=2) on robot (4, 0), guard (2, 3), goal (0, 4).",
            "Depths 1 to 6 give −27, −29, −26, −26, −21, −23.",
            "At depth 2 the value is −29, and the action is still UP.",
          ],
          explain: `The sequence is not monotone in depth, which is the point of a cut-off being an estimate: depth 2 scores worse than depth 1, because a two-ply look-ahead sees the guard's reply but not the robot's escape. The value settles at −26 for depths 3 and 4 — the depth the file actually uses.`,
        },
        {
          id: "w3.h4",
          tag: "Sheet 1 · observe",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 4, the observation: does changing the search depth change the optimal action?`,
          options: [
            {
              text: `Not on the unchanged board — depths 1 to 6 all return UP and only the value moves. It can change, though: with the guard at (1, 2), depth 4 gives −26 UP and depth 5 gives −21 RIGHT.`,
              correct: true,
              why: `Correct, and it is the honest version of the answer: the depth limit is a budget, so a deeper search can see a move that a shallow one cannot afford to find.`,
            },
            {
              text: `Yes, every depth returns a different action.`,
              correct: false,
              why: `All six depths print UP on the unchanged board. Only the values differ.`,
            },
            {
              text: `Yes: at depth 2 the robot picks RIGHT.`,
              correct: false,
              why: `Depth 2 returns −29 <b>UP</b>. The action never changes on the default board.`,
            },
            {
              text: `No: the depth limit has no effect on the output at all.`,
              correct: false,
              why: `The value changes at every depth: −27, −29, −26, −26, −21, −23. Only the action is stable.`,
            },
          ],
          explain: `This is the sentence to write in the report: “depth changes the score, and changes the move only when a deeper look reveals a better option” — verified here by the (1, 2) / depth-5 case.`,
        },
        {
          id: "w3.h5",
          tag: "Sheet 2 · new action",
          type: "mcq",
          marks: 2,
          prompt: `Sheet 2, bullet 1: add an action <code>charge_battery</code> with precondition <code>at_home</code> and effect <code>battery_ok</code>. Nothing else is changed. What does the plan become?`,
          code: `Action("charge_battery", frozenset({"at_home"}), frozenset({"battery_ok"}), frozenset()),`,
          options: [
            {
              text: `Unchanged — the same four actions, with no charge in it, because nothing in the goal or in another action's preconditions asks for <code>battery_ok</code>.`,
              correct: true,
              why: `Correct. The planner searches for the shortest plan that satisfies <code>{delivered}</code>; an effect nobody requires is simply not worth an action.`,
            },
            {
              text: `Five actions, with <code>charge_battery</code> first.`,
              correct: false,
              why: `That is what happens after bullet 2, when <code>battery_ok</code> becomes a precondition of the delivery. On its own, the new action changes nothing.`,
            },
            {
              text: `Five actions, with <code>charge_battery</code> last.`,
              correct: false,
              why: `Same mistake: an unused action never enters the plan. Position depends on preconditions, and here there is no reason to include it at all.`,
            },
            {
              text: `The planner fails, because the action list no longer matches the goal.`,
              correct: false,
              why: `Extra actions are always allowed; <code>forward_plan</code> just ignores the ones it does not need.`,
            },
          ],
          explain: `The first observation of sheet 2 is a negative one, and it is worth writing down: adding an action does not add a step. Only a requirement does.`,
        },
        {
          id: "w3.h6",
          tag: "Sheet 2 · precondition",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 2: add the precondition <code>battery_ok</code>. Which action should carry it, and what does the plan look like afterwards?`,
          options: [
            {
              text: `<code>deliver_package</code> gains <code>battery_ok</code>; the plan becomes five actions, starting with <code>charge_battery</code> and ending with the delivery.`,
              correct: true,
              why: `Correct. The requirement forces the charge into the plan, and the charge's own precondition (<code>at_home</code>) is true only at the start, so it lands in position 1.`,
            },
            {
              text: `<code>pick_package</code> gains <code>battery_ok</code>; the plan stays four actions.`,
              correct: false,
              why: `Any action that needs <code>battery_ok</code> forces the charge in, so the plan cannot stay at four. The precondition also has to be attached somewhere it makes sense: the battery matters for the delivery.`,
            },
            {
              text: `No action can carry it, because <code>battery_ok</code> is not in the initial state.`,
              correct: false,
              why: `That is precisely why <code>charge_battery</code> exists: it adds the fact. A precondition is allowed to be false initially — it must be made true by an effect.`,
            },
            {
              text: `<code>deliver_package</code> gains <code>battery_ok</code>, and the plan becomes four actions with the charge replacing the delivery.`,
              correct: false,
              why: `The delivery is what produces <code>delivered</code>, so it cannot be replaced. The plan grows by one action, it does not swap one for another.`,
            },
          ],
          explain: `This is the pair the sheet is built around: an effect with no requirement does nothing, a requirement with no effect makes the task impossible, and a requirement with a matching effect inserts exactly the action that supplies it.`,
        },
        {
          id: "w3.h7",
          tag: "Sheet 2 · charge first",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 3: make the robot charge before delivery. Predict where <code>charge_battery</code> lands in each of these three designs.`,
          options: [
            {
              text: `Precondition <code>at_home</code> → position 1; precondition <code>at_lab</code> → position 2; empty precondition with the action listed last → position 4, just before the delivery.`,
              correct: true,
              why: `Correct, all three verified by running. The charge can only happen where its own precondition is true, and with no precondition the breadth-first planner simply takes the shortest plan, which puts it directly before the step that needs it.`,
            },
            {
              text: `Position 1 in all three cases, because charging is always the first thing a robot should do.`,
              correct: false,
              why: `With <code>at_lab</code> the first move is <code>move_home_to_lab</code>, and the charge comes second. The planner has no opinion about what a robot “should” do.`,
            },
            {
              text: `Position 5 in all three cases, because <code>deliver_package</code> requires it and the requirement comes last.`,
              correct: false,
              why: `The requirement only says the fact must hold when the delivery runs; the action that produces it can appear anywhere before that, as far as its own precondition allows.`,
            },
            {
              text: `It never appears: preconditions only apply to the move actions.`,
              correct: false,
              why: `Any action can carry any precondition. <code>deliver_package</code> already carries two.`,
            },
          ],
          explain: `Report the sequence, not just the length: 5 actions is the same count in all three designs, and the designs are distinguished only by <i>where</i> the charge sits. That is what “observe how the plan sequence changes” asks for.`,
        },
        {
          id: "w3.h8",
          tag: "Sheet 2 · observe",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 4, the observation. You require <code>battery_ok</code> for the delivery but give <code>charge_battery</code> the precondition <code>battery_low</code>, which no action ever produces. What does the run do?`,
          options: [
            {
              text: `<code>forward_plan</code> returns <code>None</code>, and <code>demo_planning</code> then raises <code>TypeError: 'NoneType' object is not iterable</code> at <code>enumerate(plan, 1)</code>.`,
              correct: true,
              why: `Correct. The charge is never applicable, so <code>battery_ok</code> is never true, so no state satisfies the goal; the demo's loop then tries to iterate over <code>None</code>.`,
            },
            {
              text: `The planner skips the missing precondition and prints the four-step plan.`,
              correct: false,
              why: `Nothing skips a precondition — that guarantee is what makes the plan meaningful. The goal simply stays unreachable.`,
            },
            {
              text: `The planner prints an empty plan: <code>Plan:</code> with no numbered lines.`,
              correct: false,
              why: `An empty list would print <code>Plan:</code> and stop; the failure is <code>None</code>, not <code>[]</code>, which is why the traceback appears.`,
            },
            {
              text: `It prints the five-step plan anyway, because charging happened at home earlier.`,
              correct: false,
              why: `Both designs have a charge at home, but here the charge itself needs <code>battery_low</code>, which is false in every reachable state — so it never runs.`,
            },
          ],
          explain: `Two habits come out of this. First, <code>None</code> from a planner means “no plan exists”, and a caller that prints a plan must handle it. Second, when you add a precondition, always name the action that adds the fact — the pair travels together, which is exactly what bullet 1 and bullet 2 were teaching.`,
        },
      ],
    },
  ],
};
