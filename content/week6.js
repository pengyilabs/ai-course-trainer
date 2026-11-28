/* Week 6 — Decision Making, MDPs & Reinforcement Learning.
   All slide images come from the professor's own Week 6 deck (35 pages).
   All code is quoted from ai_week6_decision_mdp_rl_project.py, with line numbers. */

window.WEEK6 = {
  id: "week6",
  n: 6,
  title: "Decision Making, MDPs & Reinforcement Learning",
  date: "Class of 14 October",
  tagline:
    "Week 5 gave the robot a probability. This week it has to turn that probability into an action — and then learn the right actions from experience.",
  chips: ["35 professor slides", "9 sections", "20 checks", "1 Python project"],
  objectives: [
    "Explain why a probability alone does not tell a robot what to do, and what has to be added.",
    "Compute expected utility for competing routes and apply the maximum-expected-utility rule.",
    "Read an MDP tuple (S, A, P, R, γ) and explain what the Markov property buys us.",
    "Trace value iteration and Q-learning line by line, and predict their output.",
    "Recognise the Week 6 questions that carry marks in the final exam.",
  ],
  sections: [
    {
      id: "s1",
      num: "01",
      title: "A probability is not yet a decision",
      slides: [
        { n: 2, cap: "Where Week 6 fits" },
        { n: 3, cap: "Which route?" },
        { n: 4, cap: "One action, many outcomes" },
      ],
      body: [
        `Week 5 ended with a number: <code>P(Risk | Evidence)</code>. That number describes the world. It does not tell the robot what to do. A robot that stops at “the risk is 34%” has not made a decision — it has only measured.`,
        `The campus robot has three routes. Route A is fast but risky, Route B balances time and risk, Route C is safest but slow. Each route has several possible outcomes: arrive on time, arrive late, or fail. If we only compare success probabilities, C always wins. But “safest” is not the same as “best”: a route that always arrives three hours late is safe and useless.`,
        `So a decision needs two ingredients that probability cannot supply on its own — a <b>value</b> for each outcome (a preference), and a <b>goal</b> that says which values matter. In one line: <b>decision = probability + preference + goal</b>. This week turns that line into arithmetic.`,
      ],
      keypoints: [
        `<b>An action is a lottery.</b> Choosing Route A does not produce one outcome; it produces a distribution over outcomes.`,
        `<b>Two things are needed:</b> how likely each outcome is (Week 5) and how much each outcome is worth (this week).`,
        `<b>The safest action is not automatically the best action.</b> Slowness is also a cost.`,
      ],
      questions: [
        {
          id: "w6.q1",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Why can't the robot simply pick the route with the highest success probability?`,
          options: [
            {
              text: `Because a slightly less reliable route may be much faster, and the time loss of the safe route is itself part of the outcome.`,
              correct: true,
              why: `Correct. A decision compares whole outcomes, not one column of probabilities. Expected utility weighs success, delay and failure together.`,
            },
            {
              text: `Because probabilities computed in Week 5 are always wrong.`,
              correct: false,
              why: `No. Week 5 probabilities are the input to this week's decision. We trust them; we just do not stop there.`,
            },
            {
              text: `Because success probability is not a number.`,
              correct: false,
              why: `It is a number between 0 and 1. The issue is that it is only one of several outcomes.`,
            },
            {
              text: `Because the robot cannot store more than one probability.`,
              correct: false,
              why: `Storage is irrelevant. The limit is conceptual: one number cannot express a preference trade-off.`,
            },
          ],
          explain: `The safest route maximises one outcome (success) while ignoring the cost of being slow. A decision rule has to trade success against delay and failure.`,
        },
      ],
    },

    {
      id: "s2",
      num: "02",
      title: "Utility, expected utility and MEU",
      slides: [
        { n: 5, cap: "Utility" },
        { n: 6, cap: "Expected utility" },
        { n: 7, cap: "Three routes" },
        { n: 8, cap: "MEU" },
        { n: 24, cap: "Python: expected utility" },
      ],
      body: [
        `<b>Utility</b> U(s) turns the value of an outcome into a number the robot can do arithmetic with. On the professor's slides: on-time delivery U = 10, late delivery U = 3, failure U = −20. Higher is better; riskier outcomes get lower utilities.`,
        `<b>Expected utility</b> combines the two ingredients by multiplying each outcome's probability by its utility and adding everything up:`,
        `<p class="formula">EU(a) = Σ<sub>s</sub> P(s | a) · U(s)</p>`,
        `The decision rule is <b>MEU</b> — maximum expected utility: choose the action <code>a* = argmax EU(a)</code>. “argmax” just means “the action whose EU is largest”.`,
        `MEU does not mean “never take a risk”. It means the risk is priced. If failure becomes very expensive, safe routes win; if delay becomes very expensive, fast routes win. The same three probabilities can produce a different decision when the utilities change — that is the whole point of separating probability from preference.`,
      ],
      keypoints: [
        `<b>EU is an average.</b> It is the value you would get per attempt if you repeated the same route many times.`,
        `<b>Utilities are a design choice, not a fact.</b> A hospital delivery and a pizza delivery may price failure very differently.`,
        `<b>Changing U changes the decision;</b> changing nothing but the probability model usually changes it too — both are inputs.`,
      ],
      code: {
        file: "ai_week6_decision_mdp_rl_project.py",
        lines: "lines 10–28",
        lang: "python",
        src: `def expected_utility(probabilities, utilities):
    """EU(action) = sum_s P(s | action) * U(s)."""
    return sum(p * u for p, u in zip(probabilities, utilities))


def route_decision_demo():
    # states: success, delay, failure
    # U = [10, 3, -20]
    U = [10, 3, -50]
    # Raising the failure cost to −50 lowers all three EUs, widens the gap, Safe C is still best
    routes = {
        "Fast A":     [0.68, 0.20, 0.12],
        "Balanced B": [0.78, 0.15, 0.07],
        "Safe C":     [0.84, 0.12, 0.04],
    }`,
        note: `The slide shows <code>U = [10, 3, -20]</code>; your project file uses <code>-50</code>. The comment on line 19 records why: raising the failure cost lowers every EU but keeps Safe C first.`,
      },
      questions: [
        {
          id: "w6.q2",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Using the project file's utilities <code>U = [10, 3, −50]</code>, compute the expected utility of <b>Balanced B</b> with probabilities <code>[0.78, 0.15, 0.07]</code>. Give the answer to 2 decimals.`,
          answer: 4.75,
          tol: 0.02,
          unit: "EU",
          steps: [
            "EU(B) = 0.78×10 + 0.15×3 + 0.07×(−50)",
            "= 7.80 + 0.45 − 3.50",
            "= 4.75",
          ],
          explain: `Multiply each probability by its utility, then add. The negative term is the one students forget: 0.07 × (−50) = −3.50, not +3.50.`,
        },
        {
          id: "w6.q3",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Now use the slide's utilities <code>U = [10, 3, −20]</code> and compute the EU of <b>Balanced B</b> again. (The slide prints 6.95 — check whether that is right.)`,
          answer: 6.85,
          tol: 0.02,
          unit: "EU",
          steps: [
            "EU(B) = 0.78×10 + 0.15×3 + 0.07×(−20)",
            "= 7.80 + 0.45 − 1.40",
            "= 6.85",
          ],
          explain: `The slide's 6.95 is an arithmetic slip: 7.80 + 0.45 − 1.40 = 6.85. The ranking does not change (Safe C is still 7.96), but in the exam you should show the multiplication and addition, so a typo in a slide cannot cost you the marks.`,
        },
        {
          id: "w6.q4",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“Choosing the action with maximum expected utility means always choosing the safest action.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `MEU balances benefit against risk. Safety is one utility, not the decision rule.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. MEU can pick a riskier route when its higher success probability or speed outweighs the risk.`,
            },
          ],
          explain: `MEU is a weighted average, so a route with a small failure chance can still win if its upside is large enough. “Safest” only wins when failure is priced very heavily.`,
        },
        {
          id: "w6.q5",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `In a decision network, what does the <b>utility node</b> represent?`,
          options: [
            {
              text: `The value of an outcome, used to compare actions.`,
              correct: true,
              why: `Correct. Chance nodes carry probabilities, decision nodes carry actions, utility nodes carry the payoff.`,
            },
            {
              text: `The probability of rain.`,
              correct: false,
              why: `That is a chance node. Chance = uncertainty.`,
            },
            {
              text: `The action chosen by the robot.`,
              correct: false,
              why: `That is a decision node.`,
            },
            {
              text: `The sensor reading.`,
              correct: false,
              why: `Evidence enters a chance node; utility is about outcome value.`,
            },
          ],
          explain: `A decision network = chance nodes (probabilities) + decision nodes (actions) + utility node (payoff). It is the picture version of the EU formula.`,
        },
      ],
    },

    {
      id: "s3",
      num: "03",
      title: "From one decision to a sequence of decisions",
      slides: [
        { n: 9, cap: "Decision networks" },
        { n: 10, cap: "Sequential decisions" },
        { n: 11, cap: "The MDP tuple" },
      ],
      body: [
        `A decision network handles a single choice: look at the current situation, compare actions, pick one. The campus robot cannot do that. It chooses a move, arrives in a new cell, and then chooses again — and today's choice changes which choices exist tomorrow.`,
        `That is what an <b>MDP</b> (Markov Decision Process) is for. A finite MDP is a five-part object: <b>S</b> states, <b>A</b> actions, <b>P</b> transition probabilities, <b>R</b> rewards, <b>γ</b> the discount factor. Every algorithm this week is a way of solving that five-part object.`,
        `The <b>Markov property</b> is the assumption that makes the problem solvable: the next state depends only on the current state and action, not on the whole history.`,
        `<p class="formula">P(s<sub>t+1</sub> | s<sub>t</sub>, a<sub>t</sub>, history) = P(s<sub>t+1</sub> | s<sub>t</sub>, a<sub>t</sub>)</p>`,
        `This is a warning about how you define a state. “At the library” is not a complete state if the robot's battery is empty: two robots in the same cell but with different batteries do not have the same future. A state is only Markov if it carries everything that matters.`,
      ],
      keypoints: [
        `<b>One decision:</b> compare actions now. <b>Sequence:</b> compare actions now, given their future consequences.`,
        `<b>MDP = (S, A, P, R, γ).</b> S states, A actions, P next-state probabilities, R rewards, γ discount.`,
        `<b>Markov:</b> the present state is a sufficient summary of the past.`,
      ],
      questions: [
        {
          id: "w6.q6",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“The Markov property says the next state depends on the entire history of states and actions.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `That is exactly what the Markov property denies.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct — given the current state and action, the history adds no information.`,
            },
          ],
          explain: `The formula on slide 12 sets the history-conditioned probability equal to the short one. If your state is badly designed, that equality breaks — the fix is a richer state, not a longer memory.`,
        },
        {
          id: "w6.q7",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `Which state description is <b>least</b> likely to satisfy the Markov property for the delivery robot?`,
          options: [
            {
              text: `“The robot is in the library.”`,
              correct: true,
              why: `Correct. It hides battery, weather, whether the package is still on board, and whether the task is done. Two robots in that cell can have different futures.`,
            },
            {
              text: `“The robot is in the library, battery 12%, package on board, rain, task not delivered.”`,
              correct: false,
              why: `This is the kind of rich state that can be Markov: it carries the factors that change the future.`,
            },
            {
              text: `“(row 2, column 3), battery 80%, dry road, package on board.”`,
              correct: false,
              why: `These are the relevant variables. The exact format does not matter — completeness does.`,
            },
            {
              text: `“Package on board, battery 55%, at the cafe, task in progress.”`,
              correct: false,
              why: `Reasonably complete. Location, energy and task status are all present.`,
            },
          ],
          explain: `A state is a summary that must be sufficient for predicting the future. Location alone is the classic under-specified state in this course.`,
        },
      ],
    },

    {
      id: "s4",
      num: "04",
      title: "Reward, return and the discount factor",
      slides: [
        { n: 12, cap: "Map → MDP" },
        { n: 13, cap: "Reward function" },
        { n: 14, cap: "Return G" },
        { n: 15, cap: "V(s) and Q(s,a)" },
      ],
      body: [
        `On a grid, every cell is a state, every arrow is an action, obstacles give negative reward and the goal gives positive reward. The <b>reward function</b> R is where the goal becomes a number: +10 for reaching the goal, −5 for hitting an obstacle, −0.2 for each ordinary step (slide 13).`,
        `That −0.2 per step is doing real work: it makes standing still expensive, so the robot prefers short routes. A badly designed reward produces a badly behaved robot — if idling were free, the optimal policy could be to never move.`,
        `The robot should not be greedy about one step. The <b>return</b> adds up all future rewards, with a discount factor γ that shrinks distant rewards:`,
        `<p class="formula">G<sub>t</sub> = R<sub>t+1</sub> + γR<sub>t+2</sub> + γ²R<sub>t+3</sub> + …</p>`,
        `γ close to 1 means the future matters almost as much as now; small γ means the robot is short-sighted. Path planning usually uses γ ≈ 0.9.`,
      ],
      keypoints: [
        `<b>Rewards define behaviour.</b> The robot will do exactly what the numbers reward, including things you did not intend.`,
        `<b>Return is cumulative and discounted.</b> A reward ten steps away is worth γ¹⁰ of its face value.`,
        `<b>γ is a preference about time,</b> not a probability. It never changes what happened; it changes how much the future counts.`,
      ],
      questions: [
        {
          id: "w6.q8",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `A route earns <code>−0.2</code>, then <code>−0.2</code>, then <code>+10</code>. With γ = 0.9, what is the return G at the first step? Give 2 decimals.`,
          answer: 7.72,
          tol: 0.02,
          unit: "return",
          steps: [
            "G = (−0.2) + 0.9×(−0.2) + 0.9²×10",
            "= −0.2 − 0.18 + 8.10",
            "= 7.72",
          ],
          explain: `Each reward is multiplied by γ raised to its delay. The goal reward arrives two steps later, so it is discounted by 0.81, not by 0.9.`,
        },
        {
          id: "w6.q9",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `What happens as γ moves from 0.5 towards 0.99?`,
          options: [
            {
              text: `Future rewards count for more, so the robot becomes more willing to accept a short-term cost for a long-term gain.`,
              correct: true,
              why: `Correct. γ is the weight on tomorrow; raising it makes distant rewards matter more.`,
            },
            {
              text: `The robot ignores the future and only maximises the next reward.`,
              correct: false,
              why: `That is γ → 0, not γ → 1.`,
            },
            {
              text: `The transition probabilities become more accurate.`,
              correct: false,
              why: `γ has nothing to do with P. It is a preference about time.`,
            },
            {
              text: `The number of states increases.`,
              correct: false,
              why: `The state set is fixed by the problem; γ only changes the value of future reward.`,
            },
          ],
          explain: `γ is the discount factor: weight 1 on the next reward, γ on the one after, γ² on the one after that.`,
        },
      ],
    },

    {
      id: "s5",
      num: "05",
      title: "V(s), Q(s,a) and the Bellman equation",
      slides: [
        { n: 16, cap: "State value and action value" },
        { n: 17, cap: "Bellman equation" },
      ],
      body: [
        `<b>V(s)</b> is the long-term value of standing in state s and then behaving well. Cells near the goal have high V; cells next to an obstacle have low V.`,
        `<b>Q(s, a)</b> is the long-term value of taking action a in state s. The difference is small but important: V scores a <i>place</i>, Q scores a <i>move</i>. If you know Q, choosing is trivial — take the action with the largest Q.`,
        `The <b>Bellman equation</b> says that value now = reward now + discounted value later:`,
        `<p class="formula">V(s) = max<sub>a</sub> [ R(s,a) + γ Σ<sub>s′</sub> P(s′ | s, a) V(s′) ]</p>`,
        `In the deterministic version used in the project code, the sum collapses to one next state: <code>r + γ·V(next)</code>. That is the line you will see inside value iteration.`,
      ],
      keypoints: [
        `<b>V scores states; Q scores state–action pairs.</b>`,
        `<b>Bellman = one step of reward plus discounted future.</b> It turns an infinite sum into a one-step rule.`,
        `<b>If Q is known, the policy is free:</b> <code>argmax_a Q(s,a)</code>.`,
      ],
      questions: [
        {
          id: "w6.q10",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `From state s the robot has two actions. Action <b>up</b>: reward −0.2, next state value 4.0. Action <b>right</b>: reward −5, next state value 0 (the episode ends). With γ = 0.9, what is V(s)?`,
          answer: 3.4,
          tol: 0.02,
          unit: "V(s)",
          steps: [
            "up: −0.2 + 0.9×4.0 = −0.2 + 3.6 = 3.40",
            "right: −5 + 0.9×0 = −5.00",
            "V(s) = max(3.40, −5.00) = 3.40",
          ],
          explain: `Bellman takes the max over actions. The expensive obstacle move is rejected even though it ends the episode.`,
        },
        {
          id: "w6.q11",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `If the full table Q(s, a) is known, how does the agent choose an action?`,
          options: [
            {
              text: `Pick the action with the largest Q(s, a) in the current state.`,
              correct: true,
              why: `Correct — no search or simulation needed. Q already contains the long-term consequences.`,
            },
            {
              text: `Pick the action with the largest immediate reward only.`,
              correct: false,
              why: `Immediate reward ignores the future, which is exactly what Q summarises.`,
            },
            {
              text: `Pick a random action to keep exploring.`,
              correct: false,
              why: `Random choice is for exploration while Q is still unknown, not for using a known Q.`,
            },
            {
              text: `Pick the action that moves towards the largest V(s) regardless of reward.`,
              correct: false,
              why: `V alone does not say which action reaches it; the max over Q does.`,
            },
          ],
          explain: `Q(s,a) is the value of the move itself, so the greedy policy is simply argmax over the four actions.`,
        },
      ],
    },

    {
      id: "s6",
      num: "06",
      title: "Value iteration and policy iteration",
      slides: [
        { n: 18, cap: "Value iteration" },
        { n: 19, cap: "Policy iteration" },
        { n: 25, cap: "Python: the MDP environment" },
        { n: 26, cap: "Python: value iteration" },
      ],
      body: [
        `<b>Value iteration</b> starts every V(s) at 0, then repeatedly applies the Bellman update to every state. After enough sweeps the values stop changing, and the policy is read off the final values.`,
        `<b>Policy iteration</b> works at the level of the policy instead: evaluate the current policy (compute its values), then improve it (act greedily with those values), and repeat until the policy stops changing. Both converge to an optimal policy; value iteration is usually simpler to code, which is why the project uses it.`,
        `The code below is the exact loop from your project. Notice three details: the goal is pinned to +10, the <code>(1 - done)</code> factor removes the future once an episode ends, and the policy is extracted separately by re-scoring all four actions.`,
      ],
      code: {
        file: "ai_week6_decision_mdp_rl_project.py",
        lines: "lines 62–90",
        lang: "python",
        src: `def value_iteration(mdp, iterations=30):
    V = {s: 0.0 for s in mdp.states()}
    for _ in range(iterations):
        newV = V.copy()
        for s in mdp.states():
            if s == mdp.goal:
                newV[s] = 10.0
                continue
            values = []
            for a in range(len(mdp.actions)):
                ns, r, done = mdp.move(s, a)
                values.append(r + mdp.gamma * V[ns] * (1 - done))
            newV[s] = max(values)
        V = newV
    return V


def extract_policy(mdp, V):
    policy = {}
    for s in mdp.states():
        if s == mdp.goal or s in mdp.obstacles:
            continue
        scores = []
        for a in range(len(mdp.actions)):
            ns, r, done = mdp.move(s, a)
            scores.append(r + mdp.gamma * V[ns] * (1 - done))
        policy[s] = int(np.argmax(scores))
    return policy`,
      },
      questions: [
        {
          id: "w6.q12",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `Inside value iteration, why is the future term multiplied by <code>(1 - done)</code>?`,
          options: [
            {
              text: `Because when the episode has ended there is no future state value to add — only the terminal reward counts.`,
              correct: true,
              why: `Correct. <code>done</code> is True at the goal or an obstacle, so <code>(1 - done)</code> is 0 and the discounted future vanishes.`,
            },
            {
              text: `Because the discount factor must be reset to 1 after every step.`,
              correct: false,
              why: `γ is unchanged; the whole future term is removed, not rescaled.`,
            },
            {
              text: `Because it normalises the values between 0 and 1.`,
              correct: false,
              why: `There is no normalisation here; V values can exceed 1.`,
            },
            {
              text: `Because it prevents the robot from entering obstacles.`,
              correct: false,
              why: `Obstacle avoidance comes from the negative reward in <code>move()</code>, not from this factor.`,
            },
          ],
          explain: `<code>done</code> marks terminal transitions. Multiplying by 0 is a compact way of writing “the future after this step is worth nothing”.`,
        },
        {
          id: "w6.q13",
          tag: "Calculation",
          type: "numeric",
          marks: 2,
          prompt: `One sweep of value iteration starts with every V = 0. A cell adjacent to the goal can move into the goal, earning reward +10 with <code>done = True</code>. What is that cell's new V after the first sweep?`,
          answer: 10,
          tol: 0.01,
          unit: "V",
          steps: [
            "value = r + γ·V(goal)·(1 − done)",
            "= 10 + 0.9·V(goal)·0",
            "= 10",
          ],
          explain: `Because the move ends the episode, the future term is switched off and the cell simply inherits the +10 terminal reward. Neighbours further away pick up value only on later sweeps — that is how value "spreads" backwards from the goal.`,
        },
      ],
    },

    {
      id: "s7",
      num: "07",
      title: "When actions slip — and when the model is unknown",
      slides: [
        { n: 20, cap: "Stochastic transitions" },
        { n: 21, cap: "Model unknown → RL" },
      ],
      body: [
        `So far every action worked. On a wet campus it may not: the robot chooses “up”, but with probability 0.8 it really moves up, 0.1 it slips left, 0.1 it slips right. This is a <b>stochastic transition</b> P(s′ | s, a). It does not break the MDP; it just means the Bellman equation keeps its sum over next states.`,
        `Value iteration needs to know P and R in advance. That is <b>model-based planning</b>. But a real robot often has no accurate model: it does not know how slippery a corridor is until it drives there.`,
        `<b>Reinforcement learning</b> replaces the model with experience. The robot acts, observes a reward, and updates its estimates. The method you must know is <b>Q-learning</b>, which learns Q(s, a) directly from trials — no P, no R table required.`,
      ],
      keypoints: [
        `<b>Slipping = a probability distribution over next states,</b> not an error in the code.`,
        `<b>Model-based:</b> you know P and R, so you can plan (value iteration).`,
        `<b>Model-free:</b> you do not know them, so you learn from interaction (Q-learning).`,
      ],
      questions: [
        {
          id: "w6.q14",
          tag: "Calculation",
          type: "numeric",
          marks: 2,
          prompt: `The robot is at row 2 and tries to move <b>up</b>. With probability 0.8 it reaches row 1, with 0.1 it stays in row 2 (slip left), with 0.1 it stays in row 2 (slip right). What is the expected row after the action?`,
          answer: 1.2,
          tol: 0.02,
          unit: "row",
          steps: [
            "E[row] = 0.8×1 + 0.1×2 + 0.1×2",
            "= 0.8 + 0.2 + 0.2",
            "= 1.2",
          ],
          explain: `Two slip outcomes keep the robot in row 2, so their probabilities add: 0.2 × 2 = 0.4. The intended move only happens eight times in ten.`,
        },
        {
          id: "w6.q15",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `When is Q-learning the right tool rather than value iteration?`,
          options: [
            {
              text: `When the transition probabilities and rewards are not known in advance, but the robot can interact with the environment.`,
              correct: true,
              why: `Correct. Q-learning is model-free: it learns from (s, a, r, s′) experience.`,
            },
            {
              text: `When the state space is empty.`,
              correct: false,
              why: `Q-learning still needs states and actions.`,
            },
            {
              text: `When the robot must translate a sentence.`,
              correct: false,
              why: `That is Week 8 NLP, not reinforcement learning.`,
            },
            {
              text: `When you want to compress a file.`,
              correct: false,
              why: `Unrelated.`,
            },
          ],
          explain: `Value iteration assumes a known model. Q-learning assumes only that you can try actions and see what happens.`,
        },
      ],
    },

    {
      id: "s8",
      num: "08",
      title: "Q-learning: learning from experience",
      slides: [
        { n: 22, cap: "The Q update" },
        { n: 23, cap: "Exploration vs exploitation" },
      ],
      body: [
        `The Q-learning update is one line, and it is the most examinable line in the whole week:`,
        `<p class="formula">Q(s,a) ← Q(s,a) + α [ r + γ max<sub>a′</sub> Q(s′,a′) − Q(s,a) ]</p>`,
        `Read it as: <i>new estimate = old estimate + learning rate × (target − old estimate)</i>. The bracket is the <b>error</b> — how wrong the old estimate turned out to be. α (alpha) decides how far you move towards the new evidence: α = 0.1 means “move ten percent of the way”.`,
        `There is a second problem. If the robot always takes the action with the best Q so far, it may never discover a better route. <b>ε-greedy</b> solves this: with probability ε explore a random action, otherwise exploit the best known one. In the project ε starts at 0.4 and decays by 0.98 per episode down to 0.05 — explore early, exploit late.`,
      ],
      code: {
        file: "ai_week6_decision_mdp_rl_project.py",
        lines: "lines 107–137",
        lang: "python",
        src: `def q_learning_demo(episodes=140, alpha=0.1, gamma=0.5, epsilon=0.4):
    mdp = GridMDP(gamma=gamma)
    n_states = mdp.rows * mdp.cols
    Q = np.zeros((n_states, 4))
    def idx(s): return s[0] * mdp.cols + s[1]
    rewards = []
    for ep in range(episodes):
        s = mdp.start
        total = 0
        for _ in range(60):
            if np.random.rand() < epsilon:
                a = np.random.randint(4)
            else:
                a = np.argmax(Q[idx(s)])
            ns, r, done = mdp.move(s, a)
            Q[idx(s), a] += alpha * (r + gamma * np.max(Q[idx(ns)]) * (1 - done) - Q[idx(s), a])
            s = ns
            total += r
            if done:
                break
        epsilon = max(0.05, epsilon * 0.98)
        rewards.append(total)`,
      },
      questions: [
        {
          id: "w6.q16",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Apply one Q-learning update with <code>Q(s,a) = 2.0</code>, <code>r = −0.2</code>, <code>γ = 0.5</code>, <code>max Q(s′,·) = 4.0</code>, <code>α = 0.1</code>, and the episode <b>not</b> finished. What is the new Q(s,a)?`,
          answer: 1.98,
          tol: 0.01,
          unit: "Q",
          steps: [
            "target = r + γ·max Q(s′) = −0.2 + 0.5×4.0 = 1.80",
            "error = target − Q = 1.80 − 2.00 = −0.20",
            "Q ← 2.00 + 0.1×(−0.20) = 1.98",
          ],
          explain: `The target is lower than the old estimate, so Q moves down by 10% of the gap. A common exam error is to add α to the reward first; the learning rate multiplies the whole error term.`,
        },
        {
          id: "w6.q17",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `In the project, ε starts at 0.4 and is multiplied by 0.98 after every episode. Why does it decay?`,
          options: [
            {
              text: `Early on the Q-table is unreliable, so random exploration is valuable; later the estimates are good, so the robot should exploit them.`,
              correct: true,
              why: `Correct. Decay shifts the balance from exploration to exploitation as knowledge improves.`,
            },
            {
              text: `Because random actions become more expensive as battery drains.`,
              correct: false,
              why: `The reward function does not change with ε; this is a learning-schedule choice.`,
            },
            {
              text: `To make the discount factor smaller over time.`,
              correct: false,
              why: `γ and ε are independent. γ is fixed at 0.5 in the demo.`,
            },
            {
              text: `To reduce the number of states in the grid.`,
              correct: false,
              why: `The grid is fixed at 5×5.`,
            },
          ],
          explain: `Exploration is how the agent discovers; exploitation is how it cashes in. ε-decay is the standard schedule for doing the first, then the second.`,
        },
        {
          id: "w6.q18",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `What happens if the learning rate α is set to 0?`,
          options: [
            {
              text: `Q never changes, so the robot learns nothing.`,
              correct: true,
              why: `Correct: Q ← Q + 0 × error leaves Q untouched.`,
            },
            {
              text: `Q jumps straight to the target every update.`,
              correct: false,
              why: `That is α = 1, not α = 0.`,
            },
            {
              text: `The robot explores more.`,
              correct: false,
              why: `Exploration is controlled by ε, not α.`,
            },
            {
              text: `The goal reward doubles.`,
              correct: false,
              why: `α scales the update, not the reward.`,
            },
          ],
          explain: `α ∈ (0, 1] controls how much of the error is absorbed each time. Zero means frozen estimates.`,
        },
      ],
    },

    {
      id: "s9",
      num: "09",
      title: "Reading the output — and what the exam asks",
      slides: [
        { n: 27, cap: "How to read results" },
        { n: 28, cap: "How the weeks connect" },
        { n: 31, cap: "Python practice" },
        { n: 32, cap: "Week 6 summary" },
        { n: 33, cap: "The six ideas" },
        { n: 34, cap: "Next week" },
      ],
      body: [
        `When you run the project, the route block prints the three EUs and the policy block prints a 5×5 grid of arrows. Two things are worth noticing. First, with the file's <code>U = [10, 3, −50]</code> the numbers are <b>1.40 / 4.75 / 6.76</b>, not the slide's 5.00 / 6.95 / 7.96 — same ranking, different utilities. Second, the file's obstacles sit in column 2 (<code>{(1,2), (2,2), (3,2)}</code>), while the slide puts them in a different column; that is why your arrow grid will not match the slide exactly.`,
        `A policy grid is read cell by cell: each arrow is the action with the largest Q (or the best Bellman score). Arrows should flow around obstacles towards the goal, and the goal cell is printed as <code>G</code>.`,
        `In the final exam, Week 6 appears in three shapes: an <b>expected-utility calculation</b> (show the multiplication, not just the winner), a <b>Bellman or Q-update</b> (show target then error then new value), and a <b>concept true/false</b> about Markov, MEU or exploration. The method marks live in the intermediate lines.`,
      ],
      keypoints: [
        `Local code ≠ slide numbers: <b>U = −50</b> and obstacles in <b>column 2</b>.`,
        `Q-update method marks: <b>target → error → new value</b>.`,
        `EU method marks: <b>each product → sum → argmax</b>.`,
      ],
      code: {
        file: "expected output, ai_week6_decision_mdp_rl_project.py",
        lines: "run with python",
        lang: "text",
        src: `Expected utility of route options:
Fast A    : EU = 1.40
Balanced B: EU = 4.75
Safe C    : EU = 6.76

Policy from value iteration:
 →  →  →  →  G
 ↑  ↑  #  ↑  ↑
 ↑  ↑  #  ↑  ↑
 ↑  ↑  #  ↑  ↑
 ↑  ↑  →  ↑  ↑`,
      },
      questions: [
        {
          id: "w6.q19",
          tag: "Exam style",
          type: "mcq",
          marks: 2,
          prompt: `The program prints Fast A = 1.40, Balanced B = 4.75, Safe C = 6.76. Which statement is correct?`,
          options: [
            {
              text: `Safe C is chosen; the failure cost of −50 is heavy enough that reliability dominates speed.`,
              correct: true,
              why: `Correct. C has both the highest success probability and the lowest failure probability, so it wins under any sensible utility.`,
            },
            {
              text: `Fast A is chosen because it is fastest.`,
              correct: false,
              why: `Speed is not the objective; EU is. A has the lowest EU.`,
            },
            {
              text: `The EUs are invalid because one utility is negative.`,
              correct: false,
              why: `Negative utilities are normal for bad outcomes.`,
            },
            {
              text: `Balanced B wins because it is between the other two.`,
              correct: false,
              why: `Being in the middle is not a decision rule.`,
            },
          ],
          explain: `Read the numbers, not the labels: 6.76 > 4.75 > 1.40, so the policy is C.`,
        },
        {
          id: "w6.q20",
          tag: "Exam style",
          type: "numeric",
          marks: 3,
          prompt: `Exam-shaped: a route has success 0.7 (U = 10), delay 0.2 (U = 3), failure 0.1 (U = −50). Compute its expected utility.`,
          answer: 2.6,
          tol: 0.02,
          unit: "EU",
          steps: [
            "0.7×10 = 7.00",
            "0.2×3 = 0.60",
            "0.1×(−50) = −5.00",
            "EU = 7.00 + 0.60 − 5.00 = 2.60",
          ],
          explain: `Show all three products. If the probabilities do not sum to 1, stop and fix them before computing — a very common mark-loser.`,
        },
      ],
    },
  ],
};
