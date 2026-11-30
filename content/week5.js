/* Week 5 — Probability and Bayesian Reasoning.
   All slide images come from the professor's own Week 5 deck (34 pages).
   All code is quoted from ai_week5_probability_bayes_project.py, with line numbers.
   Every printed number below was taken from an actual run of that file. */

window.WEEK5 = {
  id: "week5",
  n: 5,
  title: "Probability and Uncertainty",
  date: "",
  tagline:
    "Week 4 could only answer yes or no. This week the robot gets a number for “maybe” — and a rule for turning that number into a belief it can act on.",
  chips: ["34 professor slides", "7 steps", "14 checks", "1 Python project"],
  objectives: [
    "Reason with incomplete information: sensors can be wrong, weather and roads are uncertain, and the same route may change from safe to risky.",
    "Turn uncertainty into numbers — probability, random variable, belief — with Σ P(x) = 1 for one variable.",
    "Use conditional probability as “how likely after we know something”, and simplify with independence and conditional independence.",
    "Update beliefs with Bayes' rule — posterior ∝ likelihood × prior — and keep updating as new evidence arrives.",
    "Organize uncertainty with Bayesian networks: nodes, arrows and CPTs, and exact queries answered by enumeration.",
    "Keep probabilistic reasoning tied to action: probability describes what may happen; utility and expected utility guide the choice.",
  ],
  sections: [
    {
      id: "s1",
      num: "01",
      title: "From a certain world to a world of odds",
      goal: "Explain why imperfect sensors and changing road conditions force the robot to replace True/False with “how likely”, and hold that number as a belief.",
      exam: "Paper C I.8 — what inference updates: the probability that the road is blocked",
      slides: [
        { n: 1, cap: "AI Foundations — Week 5" },
        { n: 2, cap: "Where Week 5 fits" },
        { n: 3, cap: "Project question: use the same route in rain?" },
        { n: 4, cap: "Probability: put a number on uncertainty" },
        { n: 5, cap: "Probability distribution: all possibilities add up" },
        { n: 6, cap: "Prior, evidence, posterior" },
      ],
      flow: [
        { p: `The deck's cover slide sets the topic: AI Foundations, Week 5 — probability and reasoning under uncertainty, after the 4th edition of AIMA.` },
        { slide: 1, cap: "AI Foundations — Week 5" },
        { p: `Weeks 1 to 4 all assumed the world was clear. Search returned a path or failed; minimax returned a move; logic returned True or False for a sentence. Slide 2 puts the two worlds side by side: <b>logic asks “is it the case?”, probability asks “how likely is it?”</b>.` },
        { slide: 2, cap: "Where Week 5 fits" },
        { p: `The campus delivery robot is the reason for the switch. Its weather sensor says rain may be coming, its camera sees something that might be water, its LiDAR may have missed an obstacle, and its GPS has error (slide 3). Any of those can be wrong, and the same route can be safe at 9am and risky at 5pm. The goal on slide 3 is not certainty — it is <i>a feasible route with low risk</i>.` },
        { slide: 3, cap: "Project question: use the same route in rain?" },
        { p: `Slide 4 supplies the vocabulary. An <b>event</b> is something that may happen — Rain, WetRoad, Blocked — and it is true or false. A <b>random variable</b> is a variable for an unknown state, such as Weather with values {sunny, rain}, and its values carry a distribution P(Weather). A <b>belief</b> is the robot's current probability, which is not the same thing as the state of the world.` },
        { slide: 4, cap: "Probability: put a number on uncertainty" },
        { p: `Slide 5 adds the one constraint that makes the numbers a distribution: for a single variable, <code>Σ P(x) = 1</code>. The bars in the chart are the robot's belief, not a measurement, and new sensor evidence moves the bars.` },
        { slide: 5, cap: "Probability distribution: all possibilities add up" },
        { p: `Slide 6 then names the three words the rest of the week uses: <b>prior</b> (belief before the evidence), <b>evidence</b> (the new observation), <b>posterior</b> (belief after using it). The slide states the whole idea as an inequality: <code>P(Rain | Camera sees water) &gt; P(Rain)</code>.` },
        { slide: 6, cap: "Prior, evidence, posterior" },
      ],
      keypoints: [
        `<b>Logic answers Yes/No; probability answers how likely.</b> The robot needs the second because sensors are wrong sometimes.`,
        `<b>A probability is a belief held by the agent,</b> not a property the robot reads off the world.`,
        `<b>Prior → evidence → posterior</b> is the shape of every calculation in this week.`,
        `<b>Σ P(x) = 1</b> for one variable — if your numbers do not add up, nothing after that is trustworthy.`,
      ],
      questions: [
        {
          id: "w5.q1",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Slide 2 summarises Weeks 1–4 as reasoning in a certain world. What exactly does Week 5 add?`,
          options: [
            {
              text: `A way to act when sensors can be wrong and the same route can turn from safe to risky — probabilities instead of only True/False.`,
              correct: true,
              why: `Correct. The slide lists exactly this: sensors can be wrong, weather and roads are uncertain, a route can change, so the robot needs probabilities.`,
            },
            {
              text: `A faster search algorithm for the campus map.`,
              correct: false,
              why: `Search was Week 2. Week 5 does not change how the robot searches; it changes what it knows while searching.`,
            },
            {
              text: `A proof that the robot's logical rules are consistent.`,
              correct: false,
              why: `That was Week 4. This week keeps the rules and adds a number to them.`,
            },
            {
              text: `A guarantee that the robot never chooses a risky route.`,
              correct: false,
              why: `Nothing in the deck promises certainty. Slide 9 insists that evidence strengthens belief without creating certainty.`,
            },
          ],
          explain: `Logic: Yes/No. Probability: how likely. The change is forced by imperfect sensors, not by a flaw in logic.`,
        },
        {
          id: "w5.q2",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“On slide 6, the prior is the belief after the new evidence has been used.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `Backwards. The prior is the belief <i>before</i> the evidence arrives.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct — the posterior is the updated belief; the prior is what the robot believed beforehand.`,
            },
          ],
          explain: `Slide 6 order: prior, then evidence, then posterior. The inequality on that slide only makes sense if P(Rain) is the old belief and P(Rain | camera sees water) is the new one.`,
        },
      ],
    },

    {
      id: "s2",
      num: "02",
      title: "Conditional probability, independence, and why a full table explodes",
      goal: "Compute P(A|B) without confusing it with P(B|A), and use independence to see why the full joint table cannot be built.",
      slides: [
        { n: 7, cap: "Conditional probability: probability of A given B" },
        { n: 11, cap: "Independence: can we split the calculation?" },
        { n: 12, cap: "Joint distribution: complete but expensive" },
      ],
      flow: [
        { p: `Slide 7 defines conditional probability as <code>P(A|B) = P(A ∧ B) / P(B)</code>, read as “probability of A when B is known to be true”. The campus example is <code>P(WetRoad | Rain) = 0.80</code>: on rainy campus moments the road is wet four times in five. <code>P(WetRoad | NoRain)</code> is the low one.` },
        { slide: 7, cap: "Conditional probability: probability of A given B" },
        { p: `The warning printed right under it is the reason the next section exists: <b>P(A|B) is not P(B|A)</b>. “Rain makes roads wet” is not the same statement as “a wet road suggests rain”. Bayes' rule is the machine that converts one direction into the other.` },
        { p: `Slide 11 gives the shortcut that makes large problems tractable. Two variables are <b>independent</b> when <code>P(A,B) = P(A)P(B)</code>, and <b>conditionally independent given C</b> when <code>P(A,B|C) = P(A|C)P(B|C)</code>. The professor's judgement call matters more than the algebra: library opening hours and battery level are probably unrelated, rain and wet roads are certainly not, and two moisture sensors may be nearly independent <i>once you know whether it rained</i>. The slide's last line is the bridge to Bayesian networks — they exist to exploit conditional independence.` },
        { slide: 11, cap: "Independence: can we split the calculation?" },
        { p: `Slide 12 shows the cost of skipping all that structure. A joint distribution over five variables, <code>P(Rain, WetRoad, Slip, Delay, SafeRoute)</code>, is complete — it answers every question — but each binary variable doubles the table. The slide's figures are 5 variables → 32 rows, 10 variables → 1,024 rows, 30 variables → over one billion rows (2³⁰ is exactly 1,073,741,824). Your project network has six binary variables, so it would need 64 rows if you ever wrote the table out. The code never does.` },
        { slide: 12, cap: "Joint distribution: complete but expensive" },
      ],
      keypoints: [
        `<b>Conditioning restricts the sample space.</b> P(A|B) looks only at rows where B is true.`,
        `<b>P(A|B) and P(B|A) answer different questions</b> — cause to symptom versus symptom to cause.`,
        `<b>Independence makes multiplication legal;</b> conditional independence makes it legal inside each parent setting, which is what a Bayesian network does.`,
        `<b>The joint table is exponential:</b> 2ⁿ rows, so structure is not an optimisation, it is the only option.`,
      ],
      questions: [
        {
          id: "w5.q3",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Slide 7 fixes <code>P(WetRoad | Rain) = 0.80</code>. Which sentence says that, and only that?`,
          options: [
            {
              text: `In 80% of the cases where it is raining, the road is wet; the number says nothing directly about the chance that it is raining when a road is wet.`,
              correct: true,
              why: `Correct. The conditioning variable is Rain, so the 0.80 describes wet roads inside the rainy cases.`,
            },
            {
              text: `80% of wet roads were caused by rain.`,
              correct: false,
              why: `That is the reverse conditional, P(Rain | WetRoad), which the slide explicitly says is a different quantity.`,
            },
            {
              text: `Rain and wet road are independent events.`,
              correct: false,
              why: `The opposite. The slide uses them as its example of dependence.`,
            },
            {
              text: `P(Rain | WetRoad) must be 0.20 because the two must add to 1.`,
              correct: false,
              why: `P(A|B) and P(B|A) do not add to 1. Only a value and its complement, such as P(Rain|WetRoad) and P(NoRain|WetRoad), do.`,
            },
          ],
          explain: `Read the bar as a partition: P(A|B) is the share of B-cases that are also A-cases. Swapping the two letters changes the denominator and therefore the answer.`,
        },
        {
          id: "w5.q4",
          tag: "Calculation",
          type: "numeric",
          marks: 2,
          prompt: `Your project builds a network over six binary variables (<code>rain, wet, low_visibility, slip, delay, safe</code>). Following slide 12's <code>2ⁿ</code> rule, how many rows would the full joint table have?`,
          answer: 64,
          tol: 0.5,
          unit: "rows",
          steps: [
            "rows = 2ⁿ with n = 6",
            "= 2⁶",
            "= 64",
          ],
          explain: `Six binary variables already need 64 rows; the deck's 30-variable example needs more than a billion. This is precisely what the factorization on slide 15 avoids, and why joint_probability multiplies local factors instead of looking anything up.`,
        },
      ],
    },

    {
      id: "s3",
      num: "03",
      title: "Bayes' rule: turning evidence into belief",
      goal: "Apply Bayes' rule to turn an observed alarm into a posterior belief about a blocked road, and say which input keeps it below 1.",
      exam: "Paper C III.4(a) — P(rain | wet road) from 0.40, 0.75, 0.25",
      slides: [
        { n: 8, cap: "Bayes' rule: reason backward to a cause" },
        { n: 9, cap: "Bayes example: can we trust the alarm?" },
        { n: 10, cap: "Bayes update: how beliefs change" },
        { n: 18, cap: "Python example 1: Bayes' rule" },
        { n: 30, cap: "Class exercise: calculate Bayes by hand" },
      ],
      flow: [
        { p: `Slide 8 states the rule: <code>P(A|B) = P(B|A) P(A) / P(B)</code>. The situation it is built for: we know how a cause affects an outcome, and we want the probability of the cause after seeing the outcome. The mechanical form to memorise is <b>posterior ∝ likelihood × prior</b> — updated belief equals prior belief times the support the evidence gives it.` },
        { slide: 8, cap: "Bayes' rule: reason backward to a cause" },
        { p: `Slide 9 works it with the alarm. Prior <code>P(Blocked) = 0.20</code>, alarm sensitivity <code>P(Alarm | Blocked) = 0.90</code>, false-alarm rate <code>P(Alarm | NotBlocked) = 0.10</code>. Numerator 0.90 × 0.20 = 0.18; denominator 0.18 + 0.10 × 0.80 = 0.26; posterior 0.18 / 0.26 = 0.692. The belief about a blocked road rises from 0.20 to 0.692 and stops there, because one alarm in ten fires on nothing. Evidence strengthens belief; it does not create certainty.` },
        { slide: 9, cap: "Bayes example: can we trust the alarm?" },
        { p: `Slide 10 is the picture of that arithmetic: prior bar, evidence weight, posterior bar. It is drawn as a chart because the operation repeats — the posterior becomes tomorrow's prior, which is exactly what the filter in section 06 does.` },
        { slide: 10, cap: "Bayes update: how beliefs change" },
        { p: `Slide 30 is the same computation with different inputs: <code>P(Blocked) = 0.10</code>, <code>P(Alarm|Blocked) = 0.90</code>, <code>P(Alarm|NotBlocked) = 0.20</code>. Numerator 0.09; denominator 0.09 + 0.20 × 0.90 = 0.27; posterior 0.09 / 0.27 = 0.333. Nothing about the formula changed — only the three inputs.` },
        { p: `Now the code. Slide 18 calls <code>bayes_rule(0.30, 0.80, 0.15)</code>, which gives 0.696. Your project file calls the same function one step differently: <code>simple_bayes_demo</code> keeps the prior at 0.30 and the sensitivity at 0.90, but raises the false-alarm-rate to 0.35, so it prints <b>0.524</b>. Line 25 and line 27 of the file still carry the slide's 0.80 and 0.15 as comments, and slide 31 lists those two values as the parameters to try. Same prior, same sensitivity, more false alarms — a much weaker posterior: 0.696 becomes 0.524.` },
        { slide: 18, cap: "Python example 1: Bayes' rule" },
        { slide: 30, cap: "Class exercise: calculate Bayes by hand" },
      ],
      keypoints: [
        `<b>Numerator = likelihood × prior</b> (the support for the hypothesis). <b>Denominator = total probability of the evidence</b> (all the ways the observation could have happened).`,
        `<b>Posterior is a ratio,</b> so it can never exceed 1 — and it sits between the prior and 1, never outside.`,
        `<b>The false-alarm rate is what keeps the posterior below certainty.</b> 0.15 → 0.696; 0.35 → 0.524.`,
        `<b>In the exam, write all three lines:</b> numerator, denominator, division. The method marks are in the first two.`,
      ],
      code: {
        file: "ai_week5_probability_bayes_project.py",
        lines: "lines 16–33",
        lang: "python",
        src: `def bayes_rule(prior_rain, p_alarm_given_rain, p_alarm_given_no_rain):
    """Compute P(Rain | Alarm) from Bayes rule."""
    numerator = p_alarm_given_rain * prior_rain
    denominator = numerator + p_alarm_given_no_rain * (1 - prior_rain)
    return numerator / denominator


def simple_bayes_demo():
    prior_rain = 0.30
    # p_alarm_given_rain = 0.80
    p_alarm_given_rain = 0.90
    # p_alarm_given_no_rain = 0.15
    p_alarm_given_no_rain = 0.35
    posterior = bayes_rule(prior_rain, p_alarm_given_rain, p_alarm_given_no_rain)
    print("P(Rain) =", prior_rain)
    print("P(Alarm | Rain) =", p_alarm_given_rain)
    print("P(Alarm | NotRain) =", p_alarm_given_no_rain)
    print("P(Rain | Alarm) =", round(posterior, 3))`,
        note: `The deck's slide 18 passes 0.80 and 0.15 and gives 0.696; the file's demo passes 0.90 and 0.35 and prints 0.524. The prior is 0.30 in both, so the difference comes only from the two alarm rates. Note also that the code writes the prior of “no rain” as <code>1 - prior_rain</code>, which is why the denominator is the total probability of the evidence.`,
      },
      questions: [
        {
          id: "w5.q5",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Use the project file's numbers — prior <code>P(Rain) = 0.30</code>, <code>P(Alarm | Rain) = 0.90</code>, <code>P(Alarm | NotRain) = 0.35</code> — and compute <code>P(Rain | Alarm)</code>. Give 3 decimals.`,
          answer: 0.524,
          tol: 0.002,
          unit: "P(Rain | Alarm)",
          steps: [
            "numerator = 0.90 × 0.30 = 0.270",
            "denominator = 0.270 + 0.35 × 0.70 = 0.270 + 0.245 = 0.515",
            "posterior = 0.270 / 0.515 = 0.5243 → 0.524",
          ],
          explain: `This is what the file prints: P(Rain | Alarm) = 0.524. The alarm roughly doubles the belief in rain, from 0.30 to 0.52, but 0.35 is a loud false-alarm rate, so it cannot do better.`,
        },
        {
          id: "w5.q6",
          tag: "Calculation",
          type: "numeric",
          marks: 2,
          prompt: `With the same three numbers, what is the denominator of the rule — the total probability of hearing the alarm, <code>P(Alarm)</code>? Give 3 decimals.`,
          answer: 0.515,
          tol: 0.002,
          unit: "P(Alarm)",
          steps: [
            "P(Alarm) = P(Alarm|Rain)·P(Rain) + P(Alarm|NotRain)·P(NotRain)",
            "= 0.90 × 0.30 + 0.35 × 0.70",
            "= 0.270 + 0.245",
            "= 0.515",
          ],
          explain: `The denominator is the line students skip. It sums over both ways the alarm could sound, which is exactly what <code>denominator = numerator + p_alarm_given_no_rain * (1 - prior_rain)</code> does in code. If you skip it, you have 0.27, which is not a probability of anything useful.`,
        },
        {
          id: "w5.q7",
          tag: "Exam skill",
          type: "mcq",
          marks: 2,
          prompt: `Slide 9 gets <code>P(Blocked | Alarm) = 0.692</code>. Why is the answer not close to 1, given that the alarm is 90% reliable when the road really is blocked?`,
          options: [
            {
              text: `Because P(Alarm | NotBlocked) = 0.10: one alarm in ten fires with nothing blocking the road, so the numerator 0.18 has to be divided by 0.26.`,
              correct: true,
              why: `Correct. The false-alarm branch adds 0.08 to the evidence probability, and 0.18/0.26 is 0.692 — evidence, not proof.`,
            },
            {
              text: `Because the prior 0.20 is ignored in the numerator.`,
              correct: false,
              why: `The prior is multiplied in: 0.90 × 0.20 = 0.18. Without it the numerator would be 0.90.`,
            },
            {
              text: `Because a probability of a cause can never exceed 0.7.`,
              correct: false,
              why: `There is no such ceiling. A very specific symptom with a rare false alarm can push the posterior to 0.99.`,
            },
            {
              text: `Because 0.18 was divided by 0.20 instead of by 0.26.`,
              correct: false,
              why: `That would give 0.90, the likelihood. The slide divides by the total evidence probability, 0.26.`,
            },
          ],
          explain: `Method worth copying: numerator first, then the two branches of the denominator, then divide. 0.18 / 0.26 = 0.6923, printed as 0.692 on the slide.`,
        },
        {
          id: "w5.q8",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `This is <code>bayes_rule</code> from your project, lines 16–20. What is the term <code>p_alarm_given_no_rain * (1 - prior_rain)</code> doing?`,
          code: `def bayes_rule(prior_rain, p_alarm_given_rain, p_alarm_given_no_rain):
    """Compute P(Rain | Alarm) from Bayes rule."""
    numerator = p_alarm_given_rain * prior_rain
    denominator = numerator + p_alarm_given_no_rain * (1 - prior_rain)
    return numerator / denominator`,
          options: [
            {
              text: `It is the false-alarm branch: the chance the alarm fires when it is not raining. Added to the numerator it gives P(Alarm) over both cases.`,
              correct: true,
              why: `Correct. <code>1 - prior_rain</code> is P(NotRain), so the product is P(Alarm | NotRain)·P(NotRain) — the second term of the total-probability denominator.`,
            },
            {
              text: `It is the second half of the numerator, the support for rain.`,
              correct: false,
              why: `Support for rain is only the first product. This term is about the case where it is <i>not</i> raining.`,
            },
            {
              text: `It converts the prior into a likelihood so that the two can be added.`,
              correct: false,
              why: `Nothing is converted. The prior stays a prior; the likelihood is multiplied by it, as Bayes' rule requires.`,
            },
            {
              text: `It is the normalising constant of the whole Bayesian network.`,
              correct: false,
              why: `This function knows nothing about the network. It only handles one variable with one binary observation.`,
            },
          ],
          explain: `The function is Bayes' rule with P(B) written out as a sum of two branches. Change the third argument and you change the denominator — which is exactly how 0.696 becomes 0.524.`,
        },
      ],
    },

    {
      id: "s4",
      num: "04",
      title: "Bayesian networks: a graph plus local tables",
      goal: "Read a Bayesian network — nodes, arrows, CPT rows — and replace the joint table with a product of local factors.",
      slides: [
        { n: 13, cap: "Bayesian networks: organize probability with a graph" },
        { n: 14, cap: "How to read a CPT" },
        { n: 15, cap: "Bayesian network factorization" },
        { n: 16, cap: "What questions can probability answer?" },
      ],
      flow: [
        { p: `Slide 13 gives the four parts: a <b>node</b> is a random variable, an <b>arrow</b> is a probabilistic influence, each node carries a <b>conditional probability table</b>, and the graph itself encodes which conditional independencies hold. Structure plus CPTs equals a Bayesian network.` },
        { slide: 13, cap: "Bayesian networks: organize probability with a graph" },
        { p: `Reading a CPT is a four-step routine (slide 14): set the parent values, find the matching row, read the probabilities of the current node, and check that the row sums to 1. The campus network in your project has one node with two parents, and it is worth seeing as a table: <code>P_safe</code> is 0.20 when both slip and delay are true, 0.45 when only slip is true, 0.65 when only delay is true, and 0.92 when neither is. Four rows, each a complete little distribution.` },
        { slide: 14, cap: "How to read a CPT" },
        { p: `Slide 15 is the payoff: <code>P(x₁, …, xₙ) = ∏ᵢ P(xᵢ | Parents(xᵢ))</code>. Instead of one table with 2ⁿ rows, each node needs a table sized by its parents only. The deck's reason is practical — sensors, weather, road conditions and risk all fit in one network, and observed evidence can be used to infer hidden states.` },
        { slide: 15, cap: "Bayesian network factorization" },
        { p: `Slide 16 then separates the questions such a network can answer: <b>prediction</b> (known cause, predict outcome — P(Slip | Rain)), <b>diagnosis</b> (observed outcome, infer cause — P(Rain | WetRoad)), and <b>explaining away</b> (several causes could explain one observation — the alarm may come from Blocked or from SensorError, and finding one makes the other less likely). One graph, three kinds of reasoning, one inference engine.` },
        { slide: 16, cap: "What questions can probability answer?" },
      ],
      keypoints: [
        `<b>Node = variable, arrow = direct influence, CPT = the numbers.</b> The graph is a claim about independence, not decoration.`,
        `<b>Every CPT row is a distribution over the node's values,</b> so each row sums to 1.`,
        `<b>Factorization is what beats 2ⁿ:</b> multiply local tables instead of storing one global one.`,
        `<b>Three queries, one network:</b> prediction, diagnosis, explaining away.`,
      ],
      code: {
        file: "ai_week5_probability_bayes_project.py",
        lines: "lines 40–68",
        lang: "python",
        src: `P_RAIN = {True: 0.55, False: 0.45}

def P_wet(wet, rain):
    p = 0.80 if rain else 0.20
    return p if wet else 1 - p

def P_visibility(low, rain):
    p = 0.70 if rain else 0.10
    return p if low else 1 - p

def P_slip(slip, wet):
    p = 0.75 if wet else 0.08
    return p if slip else 1 - p

def P_delay(delay, low_visibility):
    p = 0.60 if low_visibility else 0.15
    return p if delay else 1 - p

def P_safe(safe, slip, delay):
    # Risk increases if either slip or delay is true.
    if slip and delay:
        p_safe = 0.20
    elif slip:
        p_safe = 0.45
    elif delay:
        p_safe = 0.65
    else:
        p_safe = 0.92
    return p_safe if safe else 1 - p_safe`,
        note: `Slide 19 prints only three of these tables and sets <code>P_RAIN = {True: 0.35, False: 0.65}</code>; the file uses 0.55 / 0.45. The three local numbers that appear on both — 0.80 / 0.20 for wet given rain, and 0.75 / 0.08 for slip given wet — match exactly. The functions are single CPT rows written as one line, which is why the deck calls this “the code mirrors the network structure”.`,
      },
      questions: [
        {
          id: "w5.q9",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `Slide 15 replaces the joint distribution with a product of local terms. What does that buy the robot?`,
          options: [
            {
              text: `One small table per node instead of one table with 2ⁿ rows, so the model size grows with the number of parents rather than with the number of variables.`,
              correct: true,
              why: `Correct. <code>P_safe</code> needs 4 numbers, not 64; the six-variable joint table from slide 12 is never built.`,
            },
            {
              text: `It makes all the variables independent, so the network can be discarded.`,
              correct: false,
              why: `The arrows stay. Factorization uses the dependencies, it does not remove them.`,
            },
            {
              text: `It guarantees that exact inference is fast for any network.`,
              correct: false,
              why: `Slide 17 and slide 27 both say the opposite: enumeration still explodes, which is why approximate methods exist.`,
            },
            {
              text: `It removes the need for CPTs, since the graph already contains the numbers.`,
              correct: false,
              why: `The graph has no numbers at all. Structure plus CPTs is the network (slide 13).`,
            },
          ],
          explain: `Factorization is the reason a network over many variables is storable. It does not make inference cheap — that is a separate problem, handled by enumeration (section 05) and by approximation (section 07).`,
        },
        {
          id: "w5.q10",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“In a CPT, each row — one fixed setting of the parents — must sum to 1.”`,
          answer: true,
          options: [
            {
              text: "True",
              correct: true,
              why: `Correct. Slide 14 lists it as the last step of reading a CPT: the row is a distribution over the node's own values.`,
            },
            {
              text: "False",
              correct: false,
              why: `If a row did not sum to 1 it would not be a distribution, and the joint product would not be a probability.`,
            },
          ],
          explain: `Check this while reading any table in the exam: <code>P_safe</code> rows are 0.20/0.80, 0.45/0.55, 0.65/0.35 and 0.92/0.08 — four rows, each summing to 1.`,
        },
      ],
    },

    {
      id: "s5",
      num: "05",
      title: "Exact inference by enumeration — and what the program prints",
      goal: "Trace enumeration in the project code: fix the evidence, sum over the hidden variables, normalise, and predict the printed distribution.",
      slides: [
        { n: 17, cap: "Exact inference: enumeration" },
        { n: 19, cap: "Python example 2: local probabilities in a Bayesian network" },
        { n: 20, cap: "Python example 3: joint probability" },
        { n: 21, cap: "Python example 4: enumeration query" },
        { n: 22, cap: "How to read the output" },
      ],
      flow: [
        { p: `Slide 17 gives the recipe: try every value of the unknown variables, compute each joint probability, add the ones that match the query, and normalise. In symbols, <code>P(Query | Evidence) = Normalize(Σ_hidden P(all))</code>. The slide is honest about the cost — simple to understand, exponential to run.` },
        { slide: 17, cap: "Exact inference: enumeration" },
        { p: `Slides 19 and 20 show how the network becomes arithmetic. Each local function is a CPT row; <code>joint_probability</code> multiplies the six of them (rain, wet, visibility, slip, delay, safe). No table is looked up, nothing is enumerated by hand: the factorization is the code.` },
        { slide: 19, cap: "Python example 2: local probabilities in a Bayesian network" },
        { slide: 20, cap: "Python example 3: joint probability" },
        { p: `Slide 21 is the loop. Evidence is copied into <code>fixed</code>, the query variable is pinned to one value, <code>itertools.product</code> walks every combination of what is left, and the joint probabilities are summed. Do that for both values of <code>safe</code> and normalise — the two totals become a conditional distribution. One detail in the file: line 85 computes a list called <code>hidden</code> that is never used, because line 91 recomputes <code>unknown</code> inside the loop after <code>safe</code> has been added to <code>fixed</code>. The result is correct; the earlier line is simply dead.` },
        { slide: 21, cap: "Python example 4: enumeration query" },
        { p: `Running the project prints, with the file's own tables: Query 1 (rain = True) → <b>{True: 0.511, False: 0.489}</b>; Query 2 (rain = True, wet = True) → <b>{True: 0.449, False: 0.551}</b>; Query 3 (rain, wet, delay) → <b>{True: 0.3125, False: 0.6875}</b>. The risk bars are 0.232 for clear weather, 0.489 for rain, 0.551 for rain plus a wet road, 0.688 for rain, wet and delay — risk being 1 − P(safe).` },
        { p: `Slide 22 prints 0.61 / 0.39 for the first query and 0.50 / 0.50 for the second. Those numbers do not come from the file's tables. The evidence <code>rain = True</code> multiplies both totals by the same constant P_RAIN[True], which cancels inside <code>normalize</code> — swapping the prior to the slide's 0.35 leaves 0.511 / 0.489 unchanged. So the slide's output must come from different visibility, delay or safe rows, and the slide does not print those tables. In the exam, quote your own run.` },
        { slide: 22, cap: "How to read the output" },
      ],
      keypoints: [
        `<b>Enumeration = fix evidence, sum hidden, normalise.</b> The normalisation is not optional: the sums are joint probabilities, not yet a conditional.`,
        `<b>Your run's numbers:</b> 0.511 / 0.489, then 0.449 / 0.551, then 0.313 / 0.688.`,
        `<b>More evidence moves the belief:</b> each extra observation pushes P(safe) down in this network, from 0.511 to 0.449 to 0.313.`,
        `<b>Slide 22's 0.61 / 0.39 is illustrative</b> — the file cannot produce it, and the prior is not the reason.`,
      ],
      code: {
        file: "ai_week5_probability_bayes_project.py",
        lines: "lines 82–106",
        lang: "python",
        src: `def query_safe_route(evidence):
    """Enumeration inference: compute P(SafeRoute | evidence)."""
    variables = ["rain", "wet", "low_visibility", "slip", "delay", "safe"]
    hidden = [v for v in variables if v not in evidence]
    dist = {True: 0.0, False: 0.0}

    for safe_value in [True, False]:
        fixed = dict(evidence)
        fixed["safe"] = safe_value
        unknown = [v for v in variables if v not in fixed]
        total = 0.0
        for values in itertools.product([True, False], repeat=len(unknown)):
            assignment = dict(zip(unknown, values))
            assignment.update(fixed)
            total += joint_probability(
                assignment["rain"],
                assignment["wet"],
                assignment["low_visibility"],
                assignment["slip"],
                assignment["delay"],
                assignment["safe"],
            )
        dist[safe_value] = total

    return normalize(dist)`,
        note: `The two totals in <code>dist</code> are unnormalised; <code>normalize</code> on lines 11–13 divides by their sum, which is P(evidence). That division is the “Normalize” in slide 17's formula, and it is why the answer for one value is not simply the sum you just computed.`,
      },
      questions: [
        {
          id: "w5.q11",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `These are lines 84–95 of the project. When the inner loop finishes for one value of <code>safe_value</code>, what does <code>total</code> hold?`,
          code: `    variables = ["rain", "wet", "low_visibility", "slip", "delay", "safe"]
    hidden = [v for v in variables if v not in evidence]
    dist = {True: 0.0, False: 0.0}

    for safe_value in [True, False]:
        fixed = dict(evidence)
        fixed["safe"] = safe_value
        unknown = [v for v in variables if v not in fixed]
        total = 0.0
        for values in itertools.product([True, False], repeat=len(unknown)):
            assignment = dict(zip(unknown, values))
            assignment.update(fixed)`,
          options: [
            {
              text: `The sum of the joint probabilities of every assignment consistent with the evidence and with that value of safe — that is, an unnormalised P(safe_value, evidence).`,
              correct: true,
              why: `Correct. It is a joint, not a conditional, which is why <code>normalize</code> is called at the end.`,
            },
            {
              text: `P(safe_value | evidence), already correct and ready to print.`,
              correct: false,
              why: `No division happens inside the loop. The two totals are conditional only after <code>normalize</code>.`,
            },
            {
              text: `The number of hidden combinations the loop walked through.`,
              correct: false,
              why: `It accumulates probability mass, not a counter. The loop walks 2<sup>k</sup> combinations, k being the number of hidden variables, and sums their joints.`,
            },
            {
              text: `P(evidence), which is the same for both values of <code>safe_value</code>.`,
              correct: false,
              why: `P(evidence) is the <i>sum</i> of the two totals, and it appears only as the denominator inside <code>normalize</code>.`,
            },
          ],
          explain: `Enumeration computes joints and fixes them afterwards. Once you see that, slide 17's formula is just this function written in one line.`,
        },
        {
          id: "w5.q12",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Using the project's local tables, compute <code>P(slip = True | rain = True)</code>. Give 3 decimals.`,
          answer: 0.616,
          tol: 0.002,
          unit: "probability",
          steps: [
            "sum over the hidden parent: P(slip|rain) = P(wet|rain)·P(slip|wet) + P(not wet|rain)·P(slip|not wet)",
            "= 0.80 × 0.75 + 0.20 × 0.08",
            "= 0.600 + 0.016",
            "= 0.616",
          ],
          explain: `This is a mini enumeration: the one hidden variable is <code>wet</code>, so you add two joint terms. 0.616 is the same number the network uses when the query in the program sums over <code>slip</code>.`,
        },
      ],
    },

    {
      id: "s6",
      num: "06",
      title: "Beliefs over time: predict, then update",
      goal: "Track one belief over time by predicting with the transition model and then updating it with each observation.",
      slides: [
        { n: 23, cap: "Sensor model: observation is not the truth" },
        { n: 25, cap: "Uncertainty over time: states change" },
        { n: 26, cap: "Hidden Markov Model (HMM): what if the true state is hidden?" },
      ],
      flow: [
        { p: `Everything so far treated the evidence as a fixed fact. Slide 23 explains why that is already an approximation: a camera may misclassify water, LiDAR may miss an obstacle, GPS has error. The missing piece is the <b>sensor model</b> <code>P(Observation | State)</code> — what the robot is likely to see, given what is actually there.` },
        { slide: 23, cap: "Sensor model: observation is not the truth" },
        { p: `Slide 25 adds time. Road conditions change, the robot keeps receiving observations, and each step combines the previous belief with new evidence. That is temporal probabilistic reasoning, and its rhythm is printed on the slide: <b>predict → update → predict again</b>.` },
        { slide: 25, cap: "Uncertainty over time: states change" },
        { p: `Slide 26 names the setting: an <b>HMM</b>. The state is hidden (is the road really wet? is the area really crowded?), the observations are indirect clues (camera images, moisture sensors, speed changes), the state changes over time, and the state generates the observations. The true state is never seen; the belief is estimated step by step.` },
        { slide: 26, cap: "Hidden Markov Model (HMM): what if the true state is hidden?" },
        { p: `The project's filter is fifteen lines. A <b>predict</b> step pushes the old belief through the transition model — with <code>transition_stay = 0.75</code>, a belief of 0.30 becomes 0.75 × 0.30 + 0.25 × 0.70 = 0.40, pulled towards the middle because the world is allowed to change. An <b>update</b> step then multiplies by the likelihood of the observation and divides by the total probability of seeing it — Bayes' rule again, with the predicted belief in place of the prior.` },
        { p: `The six observations in the file are dry, wet, wet, wet, dry, wet, and the printed belief runs <b>0.111, 0.652, 0.852, 0.899, 0.304, 0.741</b>. Two things are worth noticing: one dry reading after wet ones drops the belief from 0.899 to 0.304, because the observation model treats “dry” as strong evidence against wetness; and repeated agreeing observations push the belief towards 0.9 but never to 1.` },
      ],
      keypoints: [
        `<b>The sensor model is P(Observation | State),</b> not the other way round. Turning it around is what Bayes' rule does.`,
        `<b>Predict uses the transition, update uses the likelihood.</b> Two steps, one observation, per timestep.`,
        `<b>The predict step alone pulls the belief towards the stationary point</b> — 0.30 becomes 0.40 with a 0.75 stay probability.`,
        `<b>Repeated observations converge, they do not certify.</b> Three wet readings give 0.899, not 1.`,
      ],
      code: {
        file: "ai_week5_probability_bayes_project.py",
        lines: "lines 143–162",
        lang: "python",
        src: `def temporal_filtering_demo():
    """Simple belief tracking: update belief about WetRoad over time."""
    observations = ["dry", "wet", "wet", "wet", "dry", "wet"]
    belief_wet = 0.30
    transition_stay = 0.75
    likelihood = {
        "wet": {True: 0.85, False: 0.20},
        "dry": {True: 0.15, False: 0.80},
    }

    beliefs = []
    for obs in observations:
        # predict
        prior_wet = transition_stay * belief_wet + (1 - transition_stay) * (1 - belief_wet)

        # update
        p_obs = likelihood[obs][True] * prior_wet + likelihood[obs][False] * (1 - prior_wet)
        belief_wet = likelihood[obs][True] * prior_wet / p_obs
        beliefs.append(belief_wet)
        print(f"obs={obs:3s}, belief P(WetRoad)={belief_wet:.3f}")`,
        note: `Two lines, two ideas: <code>prior_wet</code> is the predict step, and <code>belief_wet</code> on the next line is Bayes' rule with the predicted belief as the prior. <code>p_obs</code> is the same denominator as in section 03 — the total probability of the observation.`,
      },
      questions: [
        {
          id: "w5.q13",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Take the project's filter: <code>belief_wet = 0.30</code>, <code>transition_stay = 0.75</code>, and the likelihood table in the code. Apply one full step for the first observation, <code>"dry"</code>. What is the new belief? Give 3 decimals.`,
          answer: 0.111,
          tol: 0.002,
          unit: "P(WetRoad)",
          steps: [
            "predict: 0.75 × 0.30 + 0.25 × 0.70 = 0.225 + 0.175 = 0.400",
            "P(dry) = 0.15 × 0.400 + 0.80 × 0.600 = 0.060 + 0.480 = 0.540",
            "update: 0.15 × 0.400 / 0.540 = 0.060 / 0.540",
            "= 0.1111 → 0.111",
          ],
          explain: `The program prints 0.111 for the first step. Note the order: predict first, then Bayes. Skipping the predict step gives 0.15 × 0.30 / (0.15 × 0.30 + 0.80 × 0.70) = 0.074, which is not what the code prints.`,
        },
      ],
    },

    {
      id: "s7",
      num: "07",
      title: "The handover to decisions — and what to do when inference is too slow",
      goal: "Explain why probability alone does not choose a route, and hand the risk numbers over to utility and expected utility.",
      exam: "Paper C V.1(iv) — how Bayesian inference and expected utility judge a route",
      slides: [
        { n: 27, cap: "What if exact inference is too slow?" },
        { n: 28, cap: "Naive Bayes: simple, useful probabilistic classification" },
        { n: 29, cap: "Quick quiz" },
        { n: 24, cap: "Route risk: how probability supports choice" },
        { n: 31, cap: "Python practice after class" },
        { n: 32, cap: "Week 5 summary" },
        { n: 33, cap: "Next week: decisions, MDPs & reinforcement learning" },
        { n: 34, cap: "One last idea" },
      ],
      flow: [
        { p: `Slide 27 admits the limit of section 05: enumerating every combination becomes slow as sensors and states multiply. Three escape hatches are named — <b>sampling</b> (estimate probabilities from random samples), <b>particle filtering</b> (represent a dynamic belief with particles), and <b>variational methods</b> (approximate a complex distribution with a simpler one). The deck's instruction is: learn exact inference first, study approximation later.` },
        { slide: 27, cap: "What if exact inference is too slow?" },
        { p: `Slide 28 is the model you will meet again in machine learning: <code>P(Class | Features) ∝ P(Class) ∏ᵢ P(Featureᵢ | Class)</code>. It is called <b>naive</b> because it assumes the features are conditionally independent given the class — a strong assumption, and the reason the product is one multiplication per feature. For the campus robot the features are weather, sensor alarms and crowd level, and the class is low-risk or high-risk route. That is how supervised learning and probabilistic models join up.` },
        { slide: 28, cap: "Naive Bayes: simple, useful probabilistic classification" },
        { p: `Slide 29's quiz is a fair summary of the week, and the answers are: 1 → <b>B</b> (P(A) when B occurs), 2 → <b>B</b> (infer a cause probability), 3 → <b>A</b> (a random variable), 4 → <b>A</b> (conditional probability table). If all four feel obvious, the week's vocabulary has landed.` },
        { slide: 29, cap: "Quick quiz" },
        { p: `Slide 24 states the handover plainly: Week 5 computes risk probabilities; deciding which route to take needs utility, expected utility and MDPs.` },
        { slide: 24, cap: "Route risk: how probability supports choice" },
        { p: `Slide 31 sends you back to the terminal: run the project, watch the Bayes posterior, change the evidence and compare the route risk, then watch the belief curve over time. The two parameters to change are the ones commented out on lines 25 and 27 — 0.80 and 0.15 — which is exactly how the deck's 0.696 relates to your 0.524.` },
        { slide: 31, cap: "Python practice after class" },
        { p: `Slide 32 collects the six ideas, and slide 33 states the boundary this course is about to cross: Week 5 computes risk probabilities and knows which routes are more likely to go wrong, but it has <i>not</i> answered “which route should we choose?”. That needs utility, expected utility, MDPs and, eventually, reinforcement learning — Week 6. Probability describes possibilities; utility guides choices.` },
        { slide: 32, cap: "Week 5 summary" },
        { slide: 33, cap: "Next week: decisions, MDPs & reinforcement learning" },
        { p: `The last slide is the sentence to keep: do not assume the world is perfectly clear, let the robot represent how uncertain it is, and that becomes the foundation for reliable behaviour.` },
        { slide: 34, cap: "One last idea" },
      ],
      keypoints: [
        `<b>Naive Bayes = Bayes' rule plus conditional independence of features given the class.</b> Cheap, and still a real classifier.`,
        `<b>Approximation is a later topic:</b> sampling, particle filters, variational methods — recognise the names for the exam.`,
        `<b>Probability is not yet a decision.</b> Slide 24 and slide 33 both say the choice comes next week.`,
        `<b>Quiz answers: B, B, A, A.</b>`,
      ],
      questions: [
        {
          id: "w5.q14",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“Naive Bayes is called naive because it assumes the features are conditionally independent given the class.”`,
          answer: true,
          options: [
            {
              text: "True",
              correct: true,
              why: `Correct — slide 28 lists exactly that assumption, and it is what turns the joint into a product of one-term factors.`,
            },
            {
              text: "False",
              correct: false,
              why: `The assumption is the whole point of the name. Without it the product formula would not be justified.`,
            },
          ],
          explain: `The assumption is usually false in reality — two moisture sensors are correlated — and yet the classifier often works. That gap between “false assumption” and “useful model” is worth remembering.`,
        },
      ],
    },
  ],
};
