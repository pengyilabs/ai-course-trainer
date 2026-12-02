/* Week 6 — Decision Making, MDPs & Reinforcement Learning.
   All slide images come from the professor's own Week 6 deck (35 pages).
   All code is quoted from ai_week6_decision_mdp_rl_project.py, with line numbers. */

window.WEEK6 = {
  id: "week6",
  n: 6,
  title: "Decision Making, MDPs & RL",
  date: "Class of 14 October",
  tagline:
    "Week 5 gave the robot a probability. This week it has to turn that probability into an action — and then learn the right actions from experience.",
  chips: ["35 professor slides", "9 steps", "28 checks", "1 Python project"],
  // The outcomes are stated up front ("Turn risk probabilities into decisions / Learn utility,
  // expected utility, and MDPs / Learn policies with value iteration and Q-learning"), restated under
  // "Remember these 6 ideas", and summarised as probability → decision → learning.
  objectives: [
    "Turn risk probabilities into decisions — probability tells what may happen; decisions tell what to do.",
    "Learn utility and expected utility: expected utility combines probability and preference.",
    "Apply MEU — choose the action with the largest expected utility.",
    "Learn MDPs: model sequential decisions with (S, A, P, R, γ), where Bellman = reward now + future value.",
    "Learn policies with value iteration — extract the policy from the values.",
    "Learn Q-learning: learn action values from interaction, exploring early and exploiting later.",
  ],
  sections: [
    {
      id: "s1",
      num: "01",
      title: "A probability is not yet a decision",
      goal: "Turn a risk probability into a decision by adding a value for each outcome and a goal.",
      exam: "Paper C · V.1(iv) — why Bayesian inference alone cannot pick a route",
      slides: [
        { n: 2, cap: "Where Week 6 fits" },
        { n: 3, cap: "Which route?" },
        { n: 4, cap: "One action, many outcomes" },
      ],
      flow: [
        { p: `Week 5 ended with a number: <code>P(Risk | Evidence)</code>. That number describes the world. It does not tell the robot what to do. A robot that stops at “the risk is 34%” has not made a decision — it has only measured.` },
        { slide: 2, cap: "Where Week 6 fits" },
        { p: `The campus robot has three routes. Route A is fast but risky, Route B balances time and risk, Route C is safest but slow. Each route has several possible outcomes: arrive on time, arrive late, or fail.` },
        { slide: 3, cap: "Which route?" },
        { p: `If we only compare success probabilities, C always wins. But “safest” is not the same as “best”: a route that always arrives three hours late is safe and useless.` },
        { slide: 4, cap: "One action, many outcomes" },
        { p: `So a decision needs two ingredients that probability cannot supply on its own — a <b>value</b> for each outcome (a preference), and a <b>goal</b> that says which values matter. In one line: <b>decision = probability + preference + goal</b>. This week turns that line into arithmetic.` },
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
      goal: "Learn utility and expected utility, then choose the route with the maximum expected utility (MEU).",
      exam: "Paper C · III.4(b) — expected utility of two routes from a posterior (4 of 8 marks)",
      slides: [
        { n: 5, cap: "Utility" },
        { n: 6, cap: "Expected utility" },
        { n: 7, cap: "Three routes" },
        { n: 8, cap: "MEU" },
        { n: 24, cap: "Python: expected utility" },
      ],
      flow: [
        { p: `<b>Utility</b> U(s) turns the value of an outcome into a number the robot can do arithmetic with. The utilities used all week: on-time delivery U = 10, late delivery U = 3, failure U = −20. Higher is better; riskier outcomes get lower utilities.` },
        { slide: 5, cap: "Utility" },
        { p: `<b>Expected utility</b> combines the two ingredients by multiplying each outcome's probability by its utility and adding everything up:` },
        { slide: 6, cap: "Expected utility" },
        { p: `<p class="formula">EU(a) = Σ<sub>s</sub> P(s | a) · U(s)</p>` },
        { p: `Run that formula on the three routes and Fast A scores 5.0 while Safe C scores 7.96, so the highest expected utility wins.` },
        { slide: 7, cap: "Three routes" },
        { p: `The decision rule is <b>MEU</b> — maximum expected utility: choose the action <code>a* = argmax EU(a)</code>. “argmax” just means “the action whose EU is largest”.` },
        { slide: 8, cap: "MEU" },
        { p: `MEU does not mean “never take a risk”. It means the risk is priced. If failure becomes very expensive, safe routes win; if delay becomes very expensive, fast routes win. The same three probabilities can produce a different decision when the utilities change — that is the whole point of separating probability from preference.` },
        { p: `The same formula in Python is <code>expected_utility</code>, which zips probabilities with utilities, so every route gets one EU and the larger one is preferred.` },
        { slide: 24, cap: "Python: expected utility" },
      ],
      keypoints: [
        `<b>EU is an average.</b> It is the value you would get per attempt if you repeated the same route many times.`,
        `<b>Utilities are a design choice, not a fact.</b> A hospital delivery and a pizza delivery may price failure very differently.`,
        `<b>Changing U changes the decision;</b> changing nothing but the probability model usually changes it too — both are inputs.`,
      ],
      pointer: {
        step: 8,
        tag: "Homework",
        title: "Chapter 6, bullets 1 and 2 start here",
        text: "The run prints 1.40 / 4.75 / 6.76 against a utility vector that is already −50, not −20.",
      },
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
        note: `The worked example uses <code>U = [10, 3, -20]</code>; your project file uses <code>-50</code>. The comment on line 19 records why: raising the failure cost lowers every EU but keeps Safe C first.`,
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
          prompt: `Now use the utilities <code>U = [10, 3, −20]</code> and compute the EU of <b>Balanced B</b> again. (The worked example prints 6.95 — check whether that is right.)`,
          answer: 6.85,
          tol: 0.02,
          unit: "EU",
          steps: [
            "EU(B) = 0.78×10 + 0.15×3 + 0.07×(−20)",
            "= 7.80 + 0.45 − 1.40",
            "= 6.85",
          ],
          explain: `The printed 6.95 is an arithmetic slip: 7.80 + 0.45 − 1.40 = 6.85. The ranking does not change (Safe C is still 7.96), but in the exam you should show the multiplication and addition, so a slip in one printed figure cannot cost you the marks.`,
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

    {
      id: "s3",
      num: "03",
      title: "Decision networks: probability, action and utility in one picture",
      goal: "Use a decision network to turn uncertainty into a choice with chance, decision and utility nodes.",
      slides: [{ n: 9, cap: "Decision networks" }],
      flow: [
        { p: `A decision network takes the three ingredients of a decision and gives each one a shape: three node types, and the drawing is the picture version of the expected-utility formula from the last step.` },
        { slide: 9, cap: "Decision networks" },
        { p: `<b>Chance node.</b> Represents uncertainty — Rain, SlipRisk — and is described by probabilities. This is where Week 5's work enters the network.` },
        { p: `<b>Decision node.</b> Represents an action the agent chooses — Route = A/B/C. Nothing about it is uncertain; it is the thing being decided.` },
        { p: `<b>Utility node.</b> Represents the value of an outcome — on time, safe, energy saving — and is what actions are compared on.` },
        { p: `Solving the network means exactly what the EU formula says: fix a value of the decision node (one route), push the probabilities through the chance nodes, weight the utilities, and keep the action with the largest weighted total. A decision network turns uncertainty into a choice.` },
      ],
      keypoints: [
        `<b>Chance = uncertainty, decision = choice, utility = payoff.</b> Three node types, three different jobs.`,
        `<b>The network adds no new arithmetic;</b> it organises <code>Σ P(s|a)·U(s)</code> so that the comparison between actions is visible.`,
        `<b>A network still holds one decision.</b> Nothing in it represents “and then what happens next”.`,
      ],
      questions: [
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
      id: "s4",
      num: "04",
      title: "The MDP tuple, the Markov property and reward",
      video: {
        url: "https://www.youtube.com/shorts/4uA_qyXU3yc",
        label: "Video explainer · Markov decision process",
      },
      goal: "Read an MDP as (S, A, P, R, γ), explain the Markov property, and write the reward and discount that define long-term value.",
      exam: "Paper C · I.10 — what the discount factor γ controls",
      slides: [
        { n: 10, cap: "Sequential decisions" },
        { n: 11, cap: "The MDP tuple" },
        { n: 12, cap: "The Markov property" },
        { n: 13, cap: "Reward function" },
        { n: 14, cap: "Return G" },
        { n: 15, cap: "V(s) and Q(s,a)" },
      ],
      flow: [
        { p: `A decision network handles a single choice: look at the current situation, compare actions, pick one. The campus robot cannot do that. It chooses a move, arrives in a new cell, and then chooses again — and today's choice changes which choices exist tomorrow.` },
        { slide: 10, cap: "Sequential decisions" },
        { p: `That is what an <b>MDP</b> (Markov Decision Process) is for. A finite MDP is a five-part object: <b>S</b> states, <b>A</b> actions, <b>P</b> transition probabilities, <b>R</b> rewards, <b>γ</b> the discount factor. Every algorithm this week is a way of solving that five-part object.` },
        { slide: 11, cap: "The MDP tuple" },
        { p: `The <b>Markov property</b> is the assumption that makes the problem solvable: the next state depends only on the current state and action, not on the whole history.` },
        { slide: 12, cap: "The Markov property" },
        { p: `<p class="formula">P(s<sub>t+1</sub> | s<sub>t</sub>, a<sub>t</sub>, history) = P(s<sub>t+1</sub> | s<sub>t</sub>, a<sub>t</sub>)</p>` },
        { p: `This is a warning about how you define a state. “At the library” is not a complete state if the robot's battery is empty: two robots in the same cell but with different batteries do not have the same future. A state is only Markov if it carries everything that matters.` },
        { p: `On a grid, every cell is a state, every arrow is an action, obstacles give negative reward and the goal gives positive reward.` },
        { slide: 13, cap: "Reward function" },
        { p: `The <b>reward function</b> R is where the goal becomes a number: +10 for reaching the goal, −5 for hitting an obstacle, −0.2 for each ordinary step.` },
        { slide: 14, cap: "Return G" },
        { p: `That −0.2 per step is doing real work: it makes standing still expensive, so the robot prefers short routes. A badly designed reward produces a badly behaved robot — if idling were free, the optimal policy could be to never move.` },
        { p: `The robot should not be greedy about one step. The <b>return</b> adds up all future rewards, with a discount factor γ that shrinks distant rewards:` },
        { slide: 15, cap: "V(s) and Q(s,a)" },
        { p: `<p class="formula">G<sub>t</sub> = R<sub>t+1</sub> + γR<sub>t+2</sub> + γ²R<sub>t+3</sub> + …</p>` },
        { p: `γ close to 1 means the future matters almost as much as now; small γ means the robot is short-sighted. Path planning usually uses γ ≈ 0.9.` },
      ],
      keypoints: [
        `<b>One decision:</b> compare actions now. <b>Sequence:</b> compare actions now, given their future consequences.`,
        `<b>MDP = (S, A, P, R, γ).</b> S states, A actions, P next-state probabilities, R rewards, γ discount.`,
        `<b>Markov:</b> the present state is a sufficient summary of the past.`,
        `<b>Rewards define behaviour.</b> The robot will do exactly what the numbers reward, including things you did not intend.`,
        `<b>Return is cumulative and discounted.</b> A reward ten steps away is worth γ¹⁰ of its face value.`,
        `<b>γ is a preference about time,</b> not a probability. It never changes what happened; it changes how much the future counts.`,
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
          explain: `The Markov formula sets the history-conditioned probability equal to the short one. If your state is badly designed, that equality breaks — the fix is a richer state, not a longer memory.`,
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
      title: "V(s), Q(s,a) and value iteration",
      goal: "Apply the Bellman update to every state until the values stop changing.",
      slides: [
        { n: 16, cap: "State value and action value" },
        { n: 17, cap: "Bellman equation" },
        { n: 18, cap: "Value iteration" },
        { n: 25, cap: "Python: the MDP environment" },
        { n: 26, cap: "Python: value iteration" },
      ],
      flow: [
        { p: `<b>V(s)</b> is the long-term value of standing in state s and then behaving well. Cells near the goal have high V; cells next to an obstacle have low V.` },
        { slide: 16, cap: "State value and action value" },
        { p: `<b>Q(s, a)</b> is the long-term value of taking action a in state s. The difference is small but important: V scores a <i>place</i>, Q scores a <i>move</i>. If you know Q, choosing is trivial — take the action with the largest Q.` },
        { p: `The <b>Bellman equation</b> says that value now = reward now + discounted value later:` },
        { slide: 17, cap: "Bellman equation" },
        { p: `<p class="formula">V(s) = max<sub>a</sub> [ R(s,a) + γ Σ<sub>s′</sub> P(s′ | s, a) V(s′) ]</p>` },
        { p: `In the deterministic version used in the project code, the sum collapses to one next state: <code>r + γ·V(next)</code>. That is the line you will see inside value iteration.` },
        { p: `<b>Value iteration</b> starts every V(s) at 0, then repeatedly applies that Bellman update to every state. After enough sweeps the values stop changing, and the policy is read off the final values.` },
        { slide: 18, cap: "Value iteration" },
        { p: `The environment the loop runs on is <code>GridMDP</code>, built from start, goal and obstacles, with a <code>move</code> returning next state, reward and done.` },
        { slide: 25, cap: "Python: the MDP environment" },
        { p: `The code below is the exact loop from your project. Notice three details: the goal is pinned to +10, the <code>(1 - done)</code> factor removes the future once an episode ends, and the policy is not stored here at all — the values are extracted into a policy in the next step.` },
        { slide: 26, cap: "Python: value iteration" },
      ],
      keypoints: [
        `<b>V scores states; Q scores state–action pairs.</b>`,
        `<b>Bellman = one step of reward plus discounted future.</b> It turns an infinite sum into a one-step rule.`,
        `<b>If Q is known, the policy is free:</b> <code>argmax_a Q(s,a)</code>.`,
      ],
      code: {
        file: "ai_week6_decision_mdp_rl_project.py",
        lines: "lines 62–76",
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
    return V`,
      },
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
      id: "s6",
      num: "06",
      title: "Extracting the policy and reading the output",
      goal: "Extract a policy by taking the best action in every cell, and read the numbers and arrows the project prints.",
      slides: [
        { n: 19, cap: "Policy iteration" },
        { n: 27, cap: "How to read results" },
      ],
      flow: [
        { p: `Solve an MDP and what you really want is not a table of values but an action for every cell. That is the <b>policy</b>, and it is extracted by re-scoring all four actions with the final V and keeping the highest — <code>argmax</code> per state. The extraction reuses the same Bellman score as value iteration; only the last operation changes, from <code>max</code> (store a value) to <code>argmax</code> (store an action).` },
        { p: `<b>Policy iteration</b> reaches the same answer by working at the level of the policy: evaluate the current policy (compute its values), then improve it (act greedily with those values), and repeat until the policy stops changing. Value iteration updates values; policy iteration updates a policy. Both converge to an optimal policy, and value iteration is usually simpler to code, which is why the project uses it.` },
        { slide: 19, cap: "Policy iteration" },
        { p: `Reading the output takes two passes. The route block prints one EU per route, and the larger EU is the preferred route. The policy block prints a 5×5 grid of arrows: each arrow is the action with the best score in that cell, the goal is printed as <code>G</code>, obstacles as <code>#</code>, and arrows should flow around obstacles towards the goal.` },
        { slide: 27, cap: "How to read results" },
        { p: `Watch the numbers when you run the file. With <code>U = [10, 3, −50]</code> the EUs are <b>1.40 / 4.75 / 6.76</b>, not the professor's worked values of 5.00 / 6.95 / 7.96 — same ranking, different utilities. The file's obstacles also sit in column 2 (<code>{(1,2), (2,2), (3,2)}</code>) while the worked grid puts them elsewhere, so your arrow grid will not match that grid exactly.` },
      ],
      keypoints: [
        `Local code ≠ worked-example numbers: <b>U = −50</b> and obstacles in <b>column 2</b>.`,
        `<b>Policy extraction is one extra line:</b> <code>argmax</code> over the action scores instead of <code>max</code> over them.`,
        `<b>Read a policy grid cell by cell:</b> every arrow is one action, <code>G</code> is the goal, <code>#</code> is an obstacle.`,
      ],
      pointer: {
        step: 8,
        tag: "Homework",
        title: "Chapter 6, bullet 3 reads this grid",
        text: "21 arrows, three obstacles and one goal — and only four arrows move when the obstacles do.",
      },
      code: {
        file: "ai_week6_decision_mdp_rl_project.py",
        lines: "lines 79–89",
        lang: "python",
        src: `def extract_policy(mdp, V):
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
        note: `<code>print_policy</code> (lines 92–104) turns this dictionary into the arrow grid: <code>G</code> for the goal, <code>#</code> for an obstacle, and the arrow of the stored action everywhere else.`,
      },
      questions: [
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
      ],
    },

    {
      id: "s7",
      num: "07",
      title: "Q-learning: one update at a time",
      goal: "Learn Q(s,a) from interaction with the target-minus-estimate update when the model is unknown.",
      exam: "Paper C · IV.3 — one Q update (5 marks) · II.5 — a Q-value is long-term",
      videos: [
        {
          url: "https://www.youtube.com/watch?v=Mgsgj-Wcmvo",
          label: "Video explainer · Q-learning",
        },
      ],
      slides: [
        { n: 20, cap: "Stochastic transitions" },
        { n: 21, cap: "Model unknown → RL" },
        { n: 22, cap: "The Q update" },
        { n: 31, cap: "Python practice" },
      ],
      flow: [
        { p: `So far every action worked. On a wet campus it may not: the robot chooses “up”, but with probability 0.8 it really moves up, 0.1 it slips left, 0.1 it slips right. This is a <b>stochastic transition</b> P(s′ | s, a). It does not break the MDP; it just means the Bellman equation keeps its sum over next states.` },
        { slide: 20, cap: "Stochastic transitions" },
        { p: `Value iteration needs to know P and R in advance. That is <b>model-based planning</b>. But a real robot often has no accurate model: it does not know how slippery a corridor is until it drives there.` },
        { slide: 21, cap: "Model unknown → RL" },
        { p: `<b>Reinforcement learning</b> replaces the model with experience. The robot acts, observes a reward, and updates its estimates. The method you must know is <b>Q-learning</b>, which learns Q(s, a) directly from trials — no P, no R table required. The update is one line, and it is the most examinable line in the whole week:` },
        { p: `<p class="formula">Q(s,a) ← Q(s,a) + α [ r + γ max<sub>a′</sub> Q(s′,a′) − Q(s,a) ]</p>` },
        { slide: 22, cap: "The Q update" },
        { p: `Read it as: <i>new estimate = old estimate + learning rate × (target − old estimate)</i>. The bracket is the <b>error</b> — how wrong the old estimate turned out to be. α (alpha) decides how far you move towards the new evidence: α = 0.1 means “move ten percent of the way”.` },
        { p: `Two things are worth noticing. First, the update happens after every single move, not once per episode, so one episode of the 5×5 grid performs dozens of updates. Second, the exam asks for exactly two numbers — <code>target</code> and the new <code>Q</code> — so write the target first, the error second, the new value last.` },
        { p: `The practical work closes the week: run the project file, compare the three routes' EU, print the value-iteration policy and watch the reward curve.` },
        { slide: 31, cap: "Python practice" },
      ],
      keypoints: [
        `<b>Slipping = a probability distribution over next states,</b> not an error in the code.`,
        `<b>Model-based:</b> you know P and R, so you can plan (value iteration).`,
        `<b>Model-free:</b> you do not know them, so you learn from interaction (Q-learning).`,
        `<b>Q-update method marks: target → error → new value.</b> α multiplies the whole bracket, never just the reward.`,
      ],
      pointer: {
        step: 8,
        tag: "Homework",
        title: "Chapter 6, bullet 4 watches this curve",
        text: "140 episodes per run: early ones average about −10, the last twenty about +8, best 8.60.",
      },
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
        note: `Line 122 is the whole algorithm: <code>Q = old Q + alpha × (target − old Q)</code>, with <code>(1 - done)</code> switching the future off at a terminal state.`,
      },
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
      id: "s8",
      num: "08",
      title: "Exploration, exploitation and the limits of the week",
      goal: "Balance exploration and exploitation, and know what these methods assume before you trust their answers.",
      slides: [
        { n: 23, cap: "Exploration vs exploitation" },
        { n: 28, cap: "How the weeks connect" },
        { n: 32, cap: "Week 6 summary" },
        { n: 33, cap: "The six ideas" },
      ],
      flow: [
        { p: `If the robot always takes the action with the best Q so far, it may never discover a better route. <b>ε-greedy</b> solves this: with probability ε explore a random action, otherwise exploit the best known one. In the project ε starts at 0.4 and decays by 0.98 per episode down to 0.05 — explore early, exploit late.` },
        { slide: 23, cap: "Exploration vs exploitation" },
        { p: `Each method this week has a price. MEU needs utilities you must choose, and a bad utility gives a confidently wrong answer. Value iteration needs P and R in advance. Q-learning needs neither, but it needs many episodes of real interaction and a table with one entry per state–action pair, and the reward function still decides what gets learned: bad rewards lead to bad policies.` },
        { p: `In the final exam, Week 6 appears in three shapes: an <b>expected-utility calculation</b> (show the multiplication, not just the winner), a <b>Bellman or Q-update</b> (show target, then error, then new value), and a <b>concept question</b> about Markov, MEU or exploration. The method marks live in the intermediate lines.` },
        { p: `The week has a clear place in the course: Week 5 estimates risk, Week 6 balances risk and reward, Week 7 learns patterns from data, Week 8 integrates perception, language, robotics and ethics. Probability estimates; decisions act; learning improves models.` },
        { slide: 28, cap: "How the weeks connect" },
        { p: `The week condenses into one chain: probability → utility → expected utility → MDP → reinforcement learning.` },
        { slide: 32, cap: "Week 6 summary" },
        { p: `Six one-line ideas to remember restate the week.` },
        { slide: 33, cap: "The six ideas" },
      ],
      keypoints: [
        `<b>Exploration is how the agent discovers; exploitation is how it cashes in.</b> ε-decay does the first, then the second.`,
        `<b>EU method marks: each product → sum → argmax.</b> Show the arithmetic even when the winner is obvious.`,
        `<b>Every method here assumes a well-designed reward and a state that is Markov.</b> These are modelling choices, not guarantees.`,
      ],
      questions: [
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
      ],
    },

    {
      id: "s9",
      num: "09",
      title: "Chapter 6 homework — utilities, policies and the reward curve",
      goal:
        "Do the Chapter 6 homework the way the sheets ask: run the project, compare the three routes' expected utility, read the value-iteration policy and the Q-learning curve — then change the failure utility, the discount and the obstacles, and say which of the three actually moves a decision.",
      exam: "Lab report · the same three edits are the exam's favourite \"what would change the policy\" question",
      slides: [],
      flow: [
        { p: `Chapter 6 is one project file and two short sheets. <b>Sheet 1</b> asks you to run <code>ai_week6_decision_mdp_rl_project.py</code>, compare the expected utility of the three routes, view the value-iteration policy, and view the Q-learning reward curve. <b>Sheet 2</b> gives three edits — failure utility −20 → −50, discount γ 0.9 → 0.5, move the obstacles — and one question: does the policy change?` },
        { p: `Run it before anything else, and read line 18 while you are there: the file ships with <code>U = [10, 3, -50]</code>. The professor's starting point of −20 is sitting one line above it as a comment, so <b>half of sheet 2 is already applied</b>. The run prints 1.40 / 4.75 / 6.76, which is the −50 answer; with −20 the same lines would read 5.00 / 6.85 / 7.96. Same winner, different margins.` },
        { p: `That is the first observation to write down: raising the failure cost from −20 to −50 takes 3.6 points off Fast A and 1.2 off Safe C, so the gap widens from 0.96 to 2.01 while the choice stays <b>Safe C</b>. Expected utility punishes failure in proportion to how much failure probability each route carries — 0.12, 0.07, 0.04 — and that proportion is what a bigger penalty amplifies.` },
        { p: `The policy grid is a 5×5 picture with 21 arrows, three <code>#</code> cells in column 2 and one <code>G</code>. Read it from the start at the bottom-left: the obstacle column splits the board, so the robot walks right along the bottom row before turning up. Every arrow is an <code>argmax</code> over four one-step look-aheads with <code>r + γV(s′)</code>, which is exactly the same score value iteration maximised one step earlier.` },
        { p: `The Q-learning curve is the only part the program does not print — it calls <code>plt.show()</code>. To quote it, capture the <code>rewards</code> list and seed <code>np.random</code>: over 140 episodes the first twenty average about <b>−10</b> (step costs and −5 obstacle bumps), the last twenty about <b>+7.6</b>, and the best episode reaches <b>8.60</b> against a theoretical 10. Without a seed every run draws a different curve, which is itself worth a sentence in the report.` },
        { p: `Now sheet 2's three edits, all measured. <b>Failure utility</b> −20: numbers change, winner does not. <b>Discount</b> 0.5 instead of 0.9: <b>not one arrow changes</b> — 0 of 21 cells — because the shortest way around the obstacle column is also the cheapest under a myopic discount; note too that <code>q_learning_demo</code> already runs at γ = 0.5 while value iteration runs at 0.9. <b>Obstacles</b> moved to the commented original set <code>{(2,1),(2,2),(3,1)}</code>: <b>4 of 21 arrows change</b>.` },
        { p: `So the answer to “does the policy change?” is a ranking, not a yes: obstacles change it, discount does not, and utility changes the numbers it is computed from. Obstacles alter the transition structure, which is what a policy is a function of; the discount only reweights the future, and on this grid no cell's best action flips because of it.` },
      ],
      keypoints: [
        `<b>The file ships at −50, not −20:</b> 1.40 / 4.75 / 6.76 is already sheet 2's first edit applied.`,
        `<b>Safe C wins under both utility vectors</b>; the margin widens from 0.96 to 2.01.`,
        `<b>21 arrows</b> in the policy grid: 25 cells minus 3 obstacles minus the goal.`,
        `<b>γ 0.9 → 0.5 changes 0 of 21 arrows</b> on this map, and Q-learning already uses 0.5.`,
        `<b>Moving the obstacles changes 4 of 21 arrows</b> — transitions beat discount.`,
        `<b>The reward curve is plotted, not printed:</b> capture it and seed the RNG before quoting numbers.`,
      ],
      questions: [
        {
          id: "w6.h1",
          tag: "Sheet 1 · run",
          type: "numeric",
          marks: 2,
          prompt: `Bullet 1: run the file unchanged. What expected utility does it print for <b>Safe C</b>?`,
          answer: 6.76,
          tol: 0.02,
          unit: "EU",
          steps: [
            "Safe C = [0.84, 0.12, 0.04] with U = [10, 3, -50].",
            "0.84 × 10 = 8.40; 0.12 × 3 = 0.36; 0.04 × (−50) = −2.00.",
            "8.40 + 0.36 − 2.00 = 6.76.",
          ],
          explain: `If you computed 7.96 you used −20 for failure — that is the professor's starting vector, still visible as a comment on line 17. Check which line is live before you check your arithmetic.`,
        },
        {
          id: "w6.h2",
          tag: "Sheet 1 · compare",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 2: compare the expected utility of the three routes. Which comparison is correct for the run you just did?`,
          options: [
            {
              text: `Safe C 6.76 > Balanced B 4.75 > Fast A 1.40, a margin of 2.01 over B and 5.36 over A.`,
              correct: true,
              why: `Correct, and the ordering follows both the success and the failure probabilities: C is best on both, so it wins under any utility with a negative failure term.`,
            },
            {
              text: `Safe C 7.96 > Balanced B 6.85 > Fast A 5.00.`,
              correct: false,
              why: `Those are the −20 numbers. The live line is −50, so every route loses more points the more failure probability it carries.`,
            },
            {
              text: `Fast A wins, because it is the fastest option.`,
              correct: false,
              why: `Speed is not in the utility vector at all. Only success, delay and failure outcomes are scored.`,
            },
            {
              text: `Balanced B is a tie with Safe C at 4.75.`,
              correct: false,
              why: `4.75 is B's value alone; C is 6.76. There is no tie anywhere in the table.`,
            },
          ],
          explain: `In the report, give the ordering and the margin. The margin is what makes the next bullet visible: a bigger failure penalty does not change the winner here, it just separates the routes further.`,
        },
        {
          id: "w6.h3",
          tag: "Sheet 1 · compare",
          type: "mcq",
          marks: 2,
          prompt: `Why does raising the failure utility from −20 to −50 widen the gap between the routes instead of closing it?`,
          options: [
            {
              text: `Each route carries a different failure probability (0.12, 0.07, 0.04), so a bigger penalty subtracts more from the riskiest route — 3.6 from A, 2.1 from B, 1.2 from C.`,
              correct: true,
              why: `Correct. Expected utility is a weighted sum, so the penalty is multiplied by each route's own failure mass. The same change is not the same loss.`,
            },
            {
              text: `Because the utilities are normalised, and a larger penalty rescales all three.`,
              correct: false,
              why: `Nothing normalises the utility vector; the components keep their own magnitudes.`,
            },
            {
              text: `Because the probabilities also change when the utility changes.`,
              correct: false,
              why: `The probability rows are literals in the <code>routes</code> dictionary and are untouched. Utility and probability are separate inputs.`,
            },
            {
              text: `Because −50 makes failure impossible, so it stops contributing.`,
              correct: false,
              why: `A larger penalty contributes <i>more</i> negative value, not less: 0.12 × −50 is −6.0 against 0.12 × −20 = −2.4.`,
            },
          ],
          explain: `This is the exam sentence: “the penalty is weighted by each option's own failure probability, so a uniform increase in the failure cost is not a uniform change in EU.” It generalises to every decision-network question in the paper.`,
        },
        {
          id: "w6.h4",
          tag: "Sheet 1 · policy",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 3: view the value-iteration policy. From the start cell (4, 0) — bottom-left — what does the grid say, and why?`,
          options: [
            {
              text: `The arrow is <b>right</b>: the obstacle column at c = 2 blocks the direct route up, so the robot walks along the bottom row, then turns up on the far side.`,
              correct: true,
              why: `Correct. The bottom row reads → → → →, and the only cell in it with a choice is (4, 2), which points right because going up is impossible.`,
            },
            {
              text: `The arrow is <b>up</b>, because up reduces the row index towards the goal at (0, 4).`,
              correct: false,
              why: `Up is blocked one cell later at (3, 2)… and the value of bumping into an obstacle (−5) makes the right-hand detour cheaper.`,
            },
            {
              text: `There is no arrow at (4, 0), because the start cell has no action.`,
              correct: false,
              why: `Only the goal and the obstacles are excluded from the policy. The start is an ordinary state with four scored actions.`,
            },
            {
              text: `The arrow is <b>left</b>, because the wall pushes the robot away.`,
              correct: false,
              why: `(4, −1) is off the grid; the clamp in <code>move()</code> would keep the robot in place at cost −0.2. That is never optimal here.`,
            },
          ],
          explain: `The policy is a picture of the grid's topology, not of the goal direction: obstacles reshape which move is best. Keep that in mind for sheet 2, where moving the obstacles changes four arrows precisely because it changes the topology.`,
        },
        {
          id: "w6.h5",
          tag: "Sheet 1 · curve",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 4: view the Q-learning reward curve (140 episodes, α = 0.1, γ = 0.5, ε from 0.4 decaying). What shape does it have?`,
          options: [
            {
              text: `It starts negative — early episodes average about −10 — then climbs and flattens near +8, with the best episodes at 8.60 rather than 10.`,
              correct: true,
              why: `Correct. Seeding the RNG gives first-20 means of −9.8 to −10.8 and last-20 means of 7.6 to 8.6 across seeds; without a seed the curve changes shape every run.`,
            },
            {
              text: `It starts near 10 and decreases as ε decays.`,
              correct: false,
              why: `A reward curve that starts optimal and degrades would mean the agent is forgetting, not learning. Early episodes are unskilled: random moves, step costs and obstacle bumps.`,
            },
            {
              text: `It is a straight line, because α is constant.`,
              correct: false,
              why: `α constant does not make learning linear; Q values start at zero and the policy changes as ε decays. The curve is noisy and rises.`,
            },
            {
              text: `It reaches exactly 10 in every episode, because the goal gives +10.`,
              correct: false,
              why: `The +10 is a one-off terminal reward, and it is reduced by every −0.2 step on the way. Best observed total is 8.60, not 10.`,
            },
          ],
          explain: `In the report, note that the program plots this rather than printing it. Capturing <code>rewards</code> and seeding <code>np.random</code> is the only way to quote numbers that a reader can reproduce.`,
        },
        {
          id: "w6.h6",
          tag: "Sheet 2 · utility",
          type: "mcq",
          marks: 2,
          prompt: `Sheet 2, edit 1: failure utility −20 → −50. You change line 18 to −20 and run. What happens?`,
          options: [
            {
              text: `The three EUs become 5.00 / 6.85 / 7.96 and Safe C still wins; the policy grid is unchanged, because the grid comes from the MDP, not from the route utilities.`,
              correct: true,
              why: `Correct on both counts: the route utilities feed only <code>route_decision_demo</code>, while the policy is built from the grid's rewards of +10, −5 and −0.2.`,
            },
            {
              text: `The EUs become 5.00 / 6.85 / 7.96 and Fast A becomes optimal.`,
              correct: false,
              why: `A rises the most in absolute terms, but from the lowest base: 5.00 is still below C's 7.96.`,
            },
            {
              text: `Nothing changes, because the shipped file already uses −50.`,
              correct: false,
              why: `Changing it <i>to</i> −20 does change the printed EUs; what is already true is the reverse direction — the file already contains the −50 version of the edit.`,
            },
            {
              text: `The policy grid changes in four cells, matching the new utility.`,
              correct: false,
              why: `The grid MDP never reads <code>U</code>. Its rewards are hard-coded in <code>move()</code>.`,
            },
          ],
          explain: `The clean way to say it: the two halves of the file are independent, and the route utilities are a three-outcome decision, not a grid reward. Editing them moves three printed lines and nothing else.`,
        },
        {
          id: "w6.h7",
          tag: "Sheet 2 · discount",
          type: "mcq",
          marks: 2,
          prompt: `Sheet 2, edit 2: discount γ 0.9 → 0.5. You set <code>GridMDP(gamma=0.5)</code> and rerun value iteration. What does the policy look like?`,
          options: [
            {
              text: `Identical — 0 of 21 arrows change. A myopic agent still routes around the obstacle column, because that detour is also the shortest way to the goal.`,
              correct: true,
              why: `Correct, and worth pairing with the detail that <code>q_learning_demo</code> already uses γ = 0.5, so the learning half of the file has been running myopically all along.`,
            },
            {
              text: `Every arrow reverses, because a smaller γ reduces the value of the goal.`,
              correct: false,
              why: `A smaller γ reduces distant values in absolute terms, but the ranking of actions in each cell is unchanged on this grid.`,
            },
            {
              text: `Four arrows change — the same four that move when the obstacles move.`,
              correct: false,
              why: `Those four come from the obstacle set. The discount produced no change at all.`,
            },
            {
              text: `The policy becomes empty, because γ = 0.5 breaks convergence.`,
              correct: false,
              why: `Value iteration converges for any γ < 1; 0.5 converges faster than 0.9, if anything.`,
            },
          ],
          explain: `The honest answer to “does the policy change?” is “not for this edit”. Saying so — with the count of changed cells — is stronger than a vague claim that γ matters, and it is exactly the kind of measured answer the report marks.`,
        },
        {
          id: "w6.h8",
          tag: "Sheet 2 · obstacles",
          type: "mcq",
          marks: 2,
          prompt: `Sheet 2, edit 3: move the obstacles. You swap line 39 for the commented set <code>{(2, 1), (2, 2), (3, 1)}</code> and rerun. What is the result?`,
          options: [
            {
              text: `4 of the 21 arrows change: the bottom row loses its forced detour, the obstacle mass moves off the c = 2 column, and the cells beside the new block re-aim.`,
              correct: true,
              why: `Correct, and it makes the ranking of sheet 2 clear: obstacles change the transition structure, which is what a policy is a function of, so they change arrows where a discount change does not.`,
            },
            {
              text: `Nothing changes, because the obstacles are still three cells.`,
              correct: false,
              why: `The count is irrelevant; the positions decide which moves are blocked. Four arrows move.`,
            },
            {
              text: `All 21 arrows change, because the whole grid is re-solved.`,
              correct: false,
              why: `The grid is re-solved, but most cells keep the same best action — the change is local to the cells near the new block.`,
            },
            {
              text: `The program crashes, because the obstacle set must be a frozenset.`,
              correct: false,
              why: `A plain set works for membership tests; <code>self.obstacles</code> is only read with <code>in</code>.`,
            },
          ],
          explain: `Combine the three edits in one sentence for the report: “utility changes the numbers, discount changes nothing, obstacles change four of twenty-one arrows” — and add that γ = 0.5 plus moved obstacles still equals the moved-obstacle grid, so the two effects do not interact here.`,
        },
      ],
    },
  ],
};
