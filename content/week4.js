/* Week 4 — Knowledge Representation and Logic.
   All slide images come from the professor's own Week 4 deck (35 pages).
   All code is quoted from ai_week4_logic_reasoning_project.py, with line numbers. */

window.WEEK4 = {
  id: "week4",
  n: 4,
  title: "Logic and Knowledge Reasoning",
  date: "",
  tagline:
    "Weeks 1–3 taught the robot to find a route. This week it has to defend the route: write the world down as facts and rules, and derive the answer in steps you can check.",
  chips: ["35 professor slides", "9 steps", "22 checks", "1 Python project"],
  objectives: [
    "Explain why a map says where but knowledge says whether, and write the world down as facts plus rules.",
    "Read and write propositional sentences with ¬, ∧, ∨, ⇒ and ⇔, and state the one row in which P ⇒ Q is false.",
    "Check entailment with a model-checking truth table, and derive conclusions with modus ponens and resolution.",
    "Run forward chaining over Horn rules, and prove one goal by backward chaining.",
    "Write first-order rules with objects, variables, predicates and quantifiers, and match them to facts with unification.",
    "State the strengths and limits of logical reasoning: clear and explainable, but uncertain sensor data needs probability.",
  ],
  sections: [
    {
      id: "s1",
      num: "01",
      title: "A map says where; knowledge says whether",
      goal: "Explain why a map says only where, and how facts plus rules turn observations into an explainable decision.",
      exam: "Paper C I.1 — rule-based inference",
      slides: [
        { n: 2, cap: "Week 4 in the 32-hour course" },
        { n: 3, cap: "Feasible and reasonable routes" },
        { n: 4, cap: "Why knowledge representation?" },
        { n: 5, cap: "Knowledge base: facts and rules" },
      ],
      flow: [
        { p: `This week sits on the map of the course: Week 1 gave us agents and problems, Week 2 search and constraints, Week 3 games and planning. All three produce a <b>plan</b>. The output of Week 4 is different in kind — a <b>decision plus a reason</b>, written as <i>SafeRoute because Rain + Umbrella ⇒ Protected</i>. Three columns carry that idea: <b>facts</b> (the known world), <b>rules</b> (general knowledge), <b>decision</b> (an explainable action).` },
        { slide: 2, cap: "Week 4 in the 32-hour course" },
        { p: `Why is a route plan not already an answer? Because a map tells you <i>where</i>, not <i>whether</i>. A map holds paths and buildings, and usually does not hold safety, opening time or delivery rules. Two connected buildings can still be an unsafe route if it is raining or if a corridor is blocked. Connection is geometry; safety is a judgement that needs extra facts and the policy that turns them into conclusions.` },
        { slide: 3, cap: "Feasible and reasonable routes" },
        { p: `The working definition is worth memorising: <b>knowledge representation is writing the world in machine-usable sentences</b>. A sentence is machine-usable when an algorithm can test it and combine it. “The path is quite slippery today” is knowledge for a human and not a sentence for a program; <code>Wet(Library, Cafe)</code> is.` },
        { slide: 4, cap: "Why knowledge representation?" },
        { p: `Those sentences pack into one object: <b>KB = Facts ∪ Rules</b>. The facts are the present situation — <code>At(Robot, Dorm)</code>, <code>Connected(Dorm, Library)</code>, <code>Clear(Dorm, Library)</code>, <code>BatteryOK(Robot)</code>. The rules are the general conditionals — <code>Rain(x) ⇒ Wet(x)</code>, <code>Wet(x) ⇒ Slippery(x)</code>, <code>Blocked(x) ⇒ NotSafe(x)</code>, <code>Clear(a, b) ⇒ CanMove(a, b)</code>.` },
        { slide: 5, cap: "Knowledge base: facts and rules" },
        { p: `That loop has the name the paper uses: <b>rule-based inference</b>. The agent matches the facts it holds against stored <i>if … then …</i> rules and acts on the conclusion — <code>if BatteryLow ∧ CongestionAhead then Recharge</code>. Nothing is learned and nothing is guessed, because the rule was written in advance. Step 05 runs exactly this machinery as forward chaining.` },
        { p: `Notice that the two notations are already mixed here: <code>BatteryOK(Robot)</code> is really a proposition with a name, while <code>Rain(x) ⇒ Wet(x)</code> has a variable. The mixture is deliberate — the course stays at the propositional level until step 07, where variables and objects are what first-order logic adds. Do not let the mixture confuse you in the exam: the shape <i>condition ⇒ conclusion</i> is what matters at this stage.` },
      ],
      keypoints: [
        `<b>Rule-based inference</b> is the name the paper uses: match facts against stored if–then rules and act on the conclusion. Nothing is learned — the rule was written in advance (Paper C I.1).`,
        `<b>Facts are about now; rules are about always.</b> <code>Clear(Dorm, Library)</code> can change tomorrow; <code>Wet(x) ⇒ Slippery(x)</code> is the general law.`,
        `<b>KB = Facts ∪ Rules.</b> One set of sentences, two kinds of sentence.`,
        `<b>Explainable means traceable.</b> Every derived sentence must point back to the facts and the rule that produced it — “each step is recorded”.`,
      ],
      questions: [
        {
          id: "w4.q1",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `The robot's map knows that Dorm and Library are connected. Why is that not enough to decide that the route is safe?`,
          options: [
            {
              text: `Because connection is only geometry: safety also needs current facts (rain, construction) and rules that turn those facts into conclusions such as NotSafe or Protected.`,
              correct: true,
              why: `Correct. The distinction separates what the map holds (paths, buildings) from what knowledge adds (facts, rules, inference).`,
            },
            {
              text: `Because a map has too low a resolution to store a path.`,
              correct: false,
              why: `Resolution is not the issue — the map stores the path perfectly. It simply has no column for safety.`,
            },
            {
              text: `Because “Connected(Dorm, Library)” is a rule rather than a fact.`,
              correct: false,
              why: `It is a fact: a ground sentence about two named objects, true or false right now. Rules contain variables or conditionals.`,
            },
            {
              text: `Because a knowledge base cannot store more than one sentence.`,
              correct: false,
              why: `A KB is a set of sentences; size is not the limitation.`,
            },
          ],
          explain: `In one line: the map shows paths and buildings, but not always safety, opening time or delivery rules. A KB adds facts, rules and inference on top of the map.`,
        },
      ],
    },

    {
      id: "s2",
      num: "02",
      title: "Propositional logic: syntax, connectives, implication",
      goal: "Read and write propositional sentences with the five connectives, and say which single row makes P ⇒ Q false.",
      slides: [
        { n: 6, cap: "Knowledge representation languages" },
        { n: 7, cap: "Propositional logic: propositions and connectives" },
        { n: 8, cap: "Implication P ⇒ Q" },
      ],
      flow: [
        { p: `Before choosing a language, four tests must be set. <b>Syntax</b>: how do we write legal sentences? <b>Semantics</b>: what do those sentences mean in the world? <b>Inference</b>: how do we derive new sentences? <b>Usefulness</b>: can it support real decisions? The slogan under the table is <b>express → reason → act</b>. Keep these four words: almost every Week 4 exam question is really asking which of the four is being discussed.` },
        { slide: 6, cap: "Knowledge representation languages" },
        { p: `Propositional logic is the smallest language that passes the first two tests. A <b>proposition</b> is a statement that is either true or false — for example P: it is raining, Q: the path is wet, R: the path is slippery. There are no objects, no variables and no quantifiers: P is one bit, and that is all the language can say about the world.` },
        { slide: 7, cap: "Propositional logic: propositions and connectives" },
        { p: `The <b>connectives</b> build bigger sentences from those bits: <code>¬P</code> not P, <code>P ∧ Q</code> P and Q, <code>P ∨ Q</code> P or Q, <code>P ⇒ Q</code> if P then Q, <code>P ⇔ Q</code> if and only if. The campus sentence <code>Rain ⇒ Wet</code> reads “if it rains, the path is wet”.` },
        { p: `<b>Implication is the one students lose marks on</b>, so it gets a page of its own. Of the four rows, three are true and only one is false: P true with Q false. The mnemonic is exact — <i>true before, false after → rule is false</i>. A rule is not a claim that the antecedent happened; it is a claim about what follows <i>if</i> it happens.` },
        { slide: 8, cap: "Implication P ⇒ Q" },
        { p: `That gives the two rows people find strange. When P is false, <code>P ⇒ Q</code> is <b>true</b>, whether or not Q holds. The plain wording explains it: the rule is violated only when it rains but the path is not wet, so a dry day cannot violate a rule about rain. And that is exactly what the project's helper encodes: <code>implies(a, b)</code> returns <code>(not a) or b</code>. Two lines of Python, the same four-row table.` },
      ],
      keypoints: [
        `<b>Syntax / semantics / inference / usefulness</b> — the four tests a knowledge representation language must pass.`,
        `<b>P ⇒ Q is false in exactly one row:</b> P true, Q false. Never for a false antecedent.`,
        `<b>A proposition is a single bit.</b> “It is raining in the library corridor” needs its own letter — which is the pain that first-order logic fixes.`,
      ],
      questions: [
        {
          id: "w4.q2",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“P ⇒ Q is false only when P is false and Q is true.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `That row is true. A false antecedent cannot violate a conditional.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. The single false row is P true, Q false — “true before, false after”.`,
            },
          ],
          explain: `Read the truth table downwards: T T → T, T F → F, F T → T, F F → T. One F only. The word “only” in the question is what makes the swapped version wrong.`,
        },
        {
          id: "w4.q6",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `The project defines implication in two lines (lines 10–11), the same definition the truth-table program uses. What does <code>implies(False, False)</code> return, and what does that mean for the campus rule?`,
          code: `def implies(a, b):
    return (not a) or b`,
          options: [
            {
              text: `It returns True: with a false antecedent the rule is not violated, so “if it rains the path is wet” stays true on a dry day.`,
              correct: true,
              why: `Correct. <code>not False</code> is True, so the <code>or</code> comes out True — the bottom row of the truth table, where the rule is not violated.`,
            },
            {
              text: `It returns False, because nothing follows from two false inputs.`,
              correct: false,
              why: `Confusing implication with conjunction. <code>a and b</code> would be False; implication is not conjunction.`,
            },
            {
              text: `It returns None, because the function only handles a True antecedent.`,
              correct: false,
              why: `There is no special case in the code; the return is a plain boolean expression that always evaluates.`,
            },
            {
              text: `It raises an error, because <code>not</code> cannot be applied to a boolean.`,
              correct: false,
              why: `Applying <code>not</code> to a boolean is the elementary use of the operator.`,
            },
          ],
          explain: `The Python is a transliteration of the truth table: <code>(not a) or b</code> is false in exactly one combination, a True with b False. Everything else it reports true — including the rows where the antecedent never happened.`,
        },
      ],
    },

    {
      id: "s3",
      num: "03",
      title: "Truth tables and entailment: KB ⊨ α",
      goal: "Decide whether a KB entails a sentence by listing every True/False row and checking only the rows where the KB is true.",
      slides: [
        { n: 9, cap: "Logical entailment: KB ⊨ α" },
        { n: 12, cap: "Method 1: model checking" },
        { n: 24, cap: "Python code 1: truth table" },
      ],
      flow: [
        { p: `<b>Entailment</b> is a statement about meaning, not about any program: <code>KB ⊨ α</code> means α is true in every world where the KB is true. It is worded twice — a semantic idea (truth in all possible worlds), and a model version: if every model of the KB also makes α true, then the KB entails α. The campus instance is short enough to hold in your head: from <code>Rain ⇒ Wet</code> and <code>Rain</code>, the conclusion <code>Wet</code> is forced, so <code>{Rain ⇒ Wet, Rain} ⊨ Wet</code>.` },
        { slide: 9, cap: "Logical entailment: KB ⊨ α" },
        { p: `<b>Model checking</b> is the brute-force proof: list every True/False assignment, keep the rows where the KB is true, then check that the conclusion holds in all of them. In the two-variable table only one row survives (<code>Rain⇒Wet</code> and <code>Rain</code> both true means Rain = T, Wet = T), and <code>Wet</code> is true there, so the entailment holds. Every extra proposition doubles the table — 4 rows for Rain and Wet in that table, 8 in the project — which is the honest reason it is a teaching method rather than an industrial one.` },
        { slide: 12, cap: "Method 1: model checking" },
        { p: `In code, model checking becomes a loop over <code>product([False, True], repeat=2)</code>, which produces 4 rows.` },
        { slide: 24, cap: "Python code 1: truth table" },
        { p: `Your project file does the same thing one variable wider: <b>line 17</b> uses <code>repeat=3</code>, so the table has 8 rows, and it adds <code>safe = not slippery</code> on line 20. Run it and you will see <code>Rain->Wet</code> false in exactly the two rows where Rain is True and Wet is False — the implication rule, printed eight times.` },
      ],
      keypoints: [
        `<b>⊨ means true in every model of the KB</b> — a claim about meaning, never about any program.`,
        `<b>Model checking checks every row,</b> and every extra proposition doubles the table — 4 rows for the example, 8 in the project.`,
        `<b>The campus case is one line:</b> <code>{Rain ⇒ Wet, Rain} ⊨ Wet</code>, because no model makes both premises true and Wet false.`,
      ],
      pointer: {
        step: 8,
        tag: "Homework",
        title: "Chapter 4, bullet 1 starts here",
        text: "The sheet's first task is to run the file and read the eight-row table it prints.",
      },
      code: {
        file: "ai_week4_logic_reasoning_project.py",
        lines: "lines 14–21",
        lang: "python",
        src: `def truth_table_rain_example():
    print("\\n1) Propositional logic truth table")
    print("Rain Wet Slippery | Rain->Wet  Wet->Slippery  Safe")
    for rain, wet, slippery in product([False, True], repeat=3):
        rule1 = implies(rain, wet)
        rule2 = implies(wet, slippery)
        safe = not slippery
        print(f"{rain!s:5} {wet!s:5} {slippery!s:8} | {rule1!s:9} {rule2!s:14} {safe}")`,
        note: `This is the worked program with one extra proposition: <code>repeat=2</code> becomes <code>repeat=3</code>, and <code>safe = not slippery</code> (line 20) implements the exercise “add Slippery, then define Safe = not Slippery”.`,
      },
      questions: [
        {
          id: "w4.q3",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Take the compound sentence <code>P ⇒ (Q ∧ R)</code> over the three propositions P, Q, R. How many of its 8 truth-table rows are <b>true</b>?`,
          answer: 5,
          tol: 0,
          unit: "rows",
          steps: [
            "8 rows total: product([False, True], repeat=3) in the project.",
            "The sentence is false only where the antecedent P is true and the consequent (Q ∧ R) is false.",
            "Rows with P true: (T,T,T) → Q∧R true → sentence true; (T,T,F), (T,F,T), (T,F,F) → Q∧R false → sentence false.",
            "All four rows with P false are true, because a false antecedent never violates the conditional: (F,F,F), (F,F,T), (F,T,F), (F,T,T).",
            "True rows = 1 + 4 = 5.",
          ],
          explain: `Count the false rows instead of the true ones: there are 3, all of them with P true and at least one of Q, R false. 8 − 3 = 5. Doing it this way is faster and much harder to miscount.`,
        },
      ],
    },

    {
      id: "s4",
      num: "04",
      title: "Inference rules: modus ponens and resolution",
      goal: "Apply modus ponens and resolution to derive a new sentence, and say what soundness and completeness each promise.",
      exam: "Paper C V.1(i) — how rules evaluate candidate actions",
      slides: [
        { n: 10, cap: "Entailment vs. inference" },
        { n: 11, cap: "Soundness and completeness" },
        { n: 13, cap: "Method 2: inference rules (modus ponens)" },
        { n: 14, cap: "Resolution and CNF" },
      ],
      flow: [
        { p: `The exam likes one distinction: <b>entailment KB ⊨ α</b> asks <i>must α be true?</i> and lives at the level of meaning; <b>inference KB ⊢ α</b> asks <i>can an algorithm derive α?</i> and lives at the level of procedure. A robot has to answer the second question, but only the first one decides whether the answer is right.` },
        { slide: 10, cap: "Entailment vs. inference" },
        { p: `That gap is closed by two quality checks. <b>Soundness</b>: no false conclusions — if <code>KB ⊢ α</code> then <code>KB ⊨ α</code>. <b>Completeness</b>: no missing valid conclusions — if <code>KB ⊨ α</code> then <code>KB ⊢ α</code>. The summary to write in an exam is: <i>do not invent; do not miss too much</i>.` },
        { slide: 11, cap: "Soundness and completeness" },
        { p: `<b>Inference rules</b> do it locally. <b>Modus ponens</b>: from P and P ⇒ Q, conclude Q. Its program view is the whole of forward chaining — <i>if P is in facts and P ⇒ Q is in rules, add Q to facts</i>.` },
        { slide: 13, cap: "Method 2: inference rules (modus ponens)" },
        { p: `<b>Resolution</b> is the general machine rule: convert to CNF, then <code>A ∨ B</code> together with <code>¬B ∨ C</code> gives <code>A ∨ C</code>, because B and ¬B cancel. Resolution is the general rule a machine applies; modus ponens is the one-line step that forward chaining repeats.` },
        { slide: 14, cap: "Resolution and CNF" },
      ],
      keypoints: [
        `<b>⊨ is about truth in all models; ⊢ is about what an algorithm can derive.</b> Never write one for the other.`,
        `<b>Sound = no false conclusions; complete = no missed conclusions.</b> Two separate promises.`,
        `<b>Resolution needs CNF,</b> and its one move is cancelling B against ¬B.`,
      ],
      questions: [
        {
          id: "w4.q4",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `Which sentence is a statement about <b>inference</b> (⊢) rather than about <b>entailment</b> (⊨)?`,
          options: [
            {
              text: `“My forward-chaining loop, starting from these facts, can add Wet to the fact set.”`,
              correct: true,
              why: `Correct. This names a procedure and its output — the ⊢ side, at the level of “procedure / program”.`,
            },
            {
              text: `“In every world where the KB is true, Wet is true.”`,
              correct: false,
              why: `That is the definition of entailment: a claim about all models, with no algorithm mentioned.`,
            },
            {
              text: `“Wet must be true whenever Rain ⇒ Wet and Rain both hold.”`,
              correct: false,
              why: `“Must be” is entailment. Nothing here depends on a program existing.`,
            },
            {
              text: `“The KB has no model in which Rain is true and Wet is false.”`,
              correct: false,
              why: `Still semantics — a statement about models, i.e. ⊨.`,
            },
          ],
          explain: `Entailment KB ⊨ α asks whether α must be true (meaning); inference KB ⊢ α asks whether an algorithm can derive α (procedure). Only one of the options names an algorithm doing the deriving.`,
        },
        {
          id: "w4.q5",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“An inference procedure is <b>sound</b> if it derives every sentence that is entailed by the KB.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `That is completeness, not soundness — the two promises are swapped in the sentence.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. Soundness is “if KB ⊢ α then KB ⊨ α” — no false conclusions. Deriving everything entailed is completeness.`,
            },
          ],
          explain: `Soundness guards against inventing; completeness guards against missing. A procedure can be sound and incomplete (cautious), or complete and unsound (reckless). The exam sentence usually swaps the two words.`,
        },
      ],
    },

    {
      id: "s5",
      num: "05",
      title: "Horn rules and forward chaining",
      goal: "Write a Horn rule and run forward chaining from the facts until the goal appears.",
      exam: "Paper C I.7 — forward chaining · I.6 — rule preconditions",
      slides: [
        { n: 15, cap: "Horn rules" },
        { n: 16, cap: "Forward chaining" },
        { n: 17, cap: "Forward reasoning example" },
        { n: 25, cap: "Python code 2: forward chaining" },
        { n: 26, cap: "Python code 3: campus robot rules" },
      ],
      flow: [
        { p: `A <b>Horn rule</b> has many premises and one conclusion: <code>P1 ∧ P2 ∧ ... ∧ Pn ⇒ Q</code>. That restriction looks like a loss of generality, and it is — but it buys three things: a clear structure, a natural fit with loops and sets, and suitability for forward chaining. A rule engine never has to ask “which half of this disjunction should I use?”.` },
        { slide: 15, cap: "Horn rules" },
        { p: `The campus version of that shape is <code>At(r, a) ∧ Connected(a, b) ∧ Clear(a, b) ⇒ CanMove(r, b)</code>. In plain words: if robot r is at a, and the path from a to b is both connected and clear, then r can move to b. Three conditions, one conclusion, and every condition is a fact you can look up.` },
        { p: `<b>Forward chaining</b> is the data-driven direction. Start with the known facts, scan the rules, and whenever <i>all</i> premises of a rule are already known, add its conclusion; repeat until nothing new appears or the goal is reached. Use it when you have many facts and want to discover everything they imply — “facts push conclusions forward”.` },
        { slide: 16, cap: "Forward chaining" },
        { p: `The worked example is the one to be able to reproduce. Facts: <code>Rain(Campus)</code>, <code>HaveUmbrella(Robot)</code>, <code>IndoorPath(Route1)</code>, <code>PackageOnRobot(Robot)</code>. Rules: <code>Rain ∧ Umbrella ⇒ Protected</code>, <code>Protected ∧ IndoorPath ⇒ SafeRoute</code>, <code>SafeRoute ∧ Package ⇒ CanDeliver</code>. The derivation is the chain <b>Protected → SafeRoute → CanDeliver</b>, and because each step is recorded the result is explainable — that sentence is the whole reason logic is in this course at all.` },
        { slide: 17, cap: "Forward reasoning example" },
        { p: `The smallest instance of the loop is four facts and a single rule about the Dorm–Library path. Your project file is the same loop with a longer chain — nine facts, five rules, Dorm → Library → Cafe → Lab. It prints one line per derived fact with the premises that justified it, and it stops the moment the goal <code>CanDeliver(Robot, Lab)</code> appears.` },
        { slide: 25, cap: "Python code 2: forward chaining" },
        { p: `One detail worth reading closely: the short version writes the premise test as <code>premises <= facts</code>, which is Python's set-subset operator, while the project writes <code>premises.issubset(facts)</code>. Same test, different spelling. And the second half of the condition, <code>conclusion not in facts</code>, is not decoration: it is what lets <code>changed</code> eventually stay False. Without it the loop re-fires a satisfied rule forever.` },
        { slide: 26, cap: "Python code 3: campus robot rules" },
      ],
      keypoints: [
        `<b>Horn rule shape:</b> conjunction of premises ⇒ one conclusion. That is why a set and a loop are enough to implement it.`,
        `<b>Forward chaining is data-driven:</b> facts → conclusions, run to closure.`,
        `<b>Two guards in the loop:</b> all premises present, and conclusion not already known.`,
        `<b>The printed “because” line is the explanation</b> the campus robot owes its user.`,
      ],
      pointer: {
        step: 8,
        tag: "Homework",
        title: "Chapter 4, bullets 2 to 4 edit this fact and rule list",
        text: "Blocked paths, a missing Clear fact, and a new Dorm → Cafe → Lab route — all in lines 43 to 60.",
      },
      code: {
        file: "ai_week4_logic_reasoning_project.py",
        lines: "lines 24–38",
        lang: "python",
        src: `def forward_chain(facts, rules, goal=None, verbose=True):
    """Rules are pairs: (premises_set, conclusion)."""
    facts = set(facts)
    changed = True
    while changed:
        changed = False
        for premises, conclusion in rules:
            if premises.issubset(facts) and conclusion not in facts:
                facts.add(conclusion)
                changed = True
                if verbose:
                    print(f"derived: {conclusion}   because {sorted(premises)}")
                if goal is not None and conclusion == goal:
                    return True, facts
    return (goal in facts if goal is not None else False), facts`,
        note: `A shorter version of the same loop exists; this one adds three things: the <code>verbose</code> flag that prints the justification line, the early <code>return True</code> when the goal appears, and the fact that <code>goal=None</code> still runs to full closure but returns <code>False</code> as its flag.`,
      },
      questions: [
        {
          id: "w4.q7",
          tag: "Code reading",
          type: "mcq",
          marks: 3,
          prompt: `Inside the loop, why is <code>conclusion not in facts</code> part of the test rather than just adding the conclusion again?`,
          options: [
            {
              text: `Because without it a satisfied rule re-fires on every pass, <code>changed</code> is set True forever, and the while loop never terminates.`,
              correct: true,
              why: `Correct. Adding an element that is already in a set changes nothing, but <code>changed = True</code> still executes, so the loop never notices that nothing new appeared.`,
            },
            {
              text: `Because sets raise an error when you add a duplicate element.`,
              correct: false,
              why: `Sets silently ignore duplicates — which is exactly why the bug is invisible in the fact set and only shows up as a hang.`,
            },
            {
              text: `Because it keeps the printed order of facts alphabetical.`,
              correct: false,
              why: `Ordering comes from <code>sorted(premises)</code> on the print line; it has nothing to do with the membership test.`,
            },
            {
              text: `Because it prevents the goal from being returned too early.`,
              correct: false,
              why: `The early return on the next lines is the opposite mechanism — it leaves the loop sooner, not later.`,
            },
          ],
          explain: `<code>changed</code> is the loop's only termination signal, and it must become False in a pass where no rule fires. The membership test is what allows that pass to exist. Removing it turns a two-second demo into a hung terminal.`,
        },
        {
          id: "w4.q8",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `The project gives forward chaining 9 initial facts and 5 Horn rules, and returns as soon as the goal is derived. How many facts are in the returned fact set?`,
          answer: 14,
          tol: 0,
          unit: "facts",
          steps: [
            "Initial facts: At(Robot, Dorm), Connected(Dorm, Library), Connected(Library, Cafe), Connected(Cafe, Lab), Clear(Dorm, Library), Clear(Library, Cafe), Clear(Cafe, Lab), BatteryOK(Robot), PackageOnRobot(Robot) → 9.",
            "Derived, in this order: CanMove(Robot, Library), Reachable(Library), Reachable(Cafe), Reachable(Lab), CanDeliver(Robot, Lab) → 5.",
            "9 + 5 = 14. No rule can fire a second time once all conclusions are present.",
          ],
          explain: `The chain is one fact per link, not one per rule: each rule needs the previous conclusion, so the derivations come out strictly in sequence — CanMove, then Reachable(Library), then Reachable(Cafe), then Reachable(Lab), then CanDeliver.`,
        },
        {
          id: "w4.q9",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“Forward chaining cannot run unless it is given a goal to stop at.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `Forward chaining has a second stopping condition: no rule fires in a whole pass.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. Step 4 of the procedure is “repeat until nothing new appears <b>or</b> the goal is reached”, and the project's <code>goal=None</code> path computes the full closure.`,
            },
          ],
          explain: `A goal just lets forward chaining stop early. Without one it runs until nothing new appears — more work, more conclusions, which is exactly when it is the better choice (“many facts, discover all new conclusions”).`,
        },
      ],
    },

    {
      id: "s6",
      num: "06",
      title: "Backward chaining from a goal",
      goal: "Prove one goal by turning a rule's premises into subgoals until every branch reaches a fact.",
      slides: [
        { n: 18, cap: "Backward chaining" },
        { n: 19, cap: "Backward reasoning example" },
        { n: 27, cap: "Python code 4: backward reasoning" },
        { n: 29, cap: "Forward vs. backward reasoning" },
      ],
      flow: [
        { p: `<b>Backward chaining</b> runs the same rules in the opposite direction. Ask the goal — <code>CanDeliver?</code> — find the rules that can derive it, turn their premises into subgoals, and stop when every subgoal is a fact. It is <b>goal-driven</b>: trace the conclusion back to conditions. Use it when you only need to prove one target, which is most of the time in a robot that has already picked a route.` },
        { slide: 18, cap: "Backward chaining" },
        { p: `The proof tree for <code>SafeRoute</code> has two branches. It needs <code>Protected</code> and <code>IndoorPath</code>. <code>IndoorPath</code> is a fact, so that branch closes immediately. <code>Protected</code> follows from <code>Rain</code> and <code>Umbrella</code>, both facts. The rule to copy: a goal is accepted only when <i>all</i> its subgoals are satisfied.` },
        { slide: 19, cap: "Backward reasoning example" },
        { p: `The code is a recursive function of six lines: if the goal is already a fact, return True; otherwise find a rule whose conclusion is the goal and prove every premise by calling itself. The recursion is the proof tree itself, written top-down.` },
        { slide: 27, cap: "Python code 4: backward reasoning" },
        { p: `Your project file adds tracing. Each call prints <code>try prove:</code>, and each success prints <code>fact found:</code> or <code>proved:</code>, so the terminal shows the proof tree rather than just a boolean. Running it on the same knowledge base returns <b>SafeRoute? True</b>, with the indentation showing that <code>Protected</code> had to be established before <code>SafeRoute</code> could be.` },
        { p: `The two directions side by side are the cleanest thing to memorise: forward starts from known facts and derives many new ones (robot example: mark <i>all</i> safe paths); backward starts from the target conclusion and proves <i>one</i> goal (robot example: check that <i>Route1</i> is safe). The closing point matters too — real systems combine the two, because after proving one goal you often want to cache the subgoals as new facts.` },
        { slide: 29, cap: "Forward vs. backward reasoning" },
      ],
      keypoints: [
        `<b>Backward = goal → subgoals → facts.</b> Forward = facts → conclusions.`,
        `<b>Recursion mirrors the proof tree.</b> A rule succeeds only if every premise succeeds.`,
        `<b>Choose by the question,</b> not by taste: “is Route1 safe?” is backward; “which routes are safe?” is forward.`,
      ],
      pointer: {
        step: 8,
        tag: "Homework",
        title: "Chapter 4, bullet 5 asks for a backward proof",
        text: "Prove SafeRoute and print the steps — the indentation of the output is the proof tree.",
      },
      code: {
        file: "ai_week4_logic_reasoning_project.py",
        lines: "lines 66–79",
        lang: "python",
        src: `def backward_chain(goal, facts, rules, depth=0):
    indent = "  " * depth
    print(f"{indent}try prove: {goal}")
    if goal in facts:
        print(f"{indent}fact found: {goal}")
        return True
    for premises, conclusion in rules:
        if conclusion == goal:
            print(f"{indent}use rule: {sorted(premises)} -> {goal}")
            if all(backward_chain(p, facts, rules, depth + 1) for p in premises):
                print(f"{indent}proved: {goal}")
                return True
    print(f"{indent}failed: {goal}")
    return False`,
        note: `The logic is the short worked function's; the additions are <code>depth</code>, <code>indent</code> and the three print calls. Note that <code>for p in premises</code> iterates a <b>set</b>, so the order in which the two subgoals are printed is not guaranteed — the <code>sorted()</code> on the rule line affects the display only.`,
      },
      questions: [
        {
          id: "w4.q10",
          tag: "Code reading",
          type: "mcq",
          marks: 3,
          prompt: `In the backward prover, what does the <code>all(...)</code> expression decide?`,
          options: [
            {
              text: `Whether <b>every</b> premise of the rule can itself be proved; if one fails, that rule is abandoned and the loop moves on to the next rule with the same conclusion.`,
              correct: true,
              why: `Correct. <code>all</code> is a conjunction over the recursive calls, so one False sends control past the <code>return True</code>.`,
            },
            {
              text: `Whether <b>any one</b> premise can be proved, since a rule needs only one condition.`,
              correct: false,
              why: `That would be <code>any(...)</code>. A Horn rule needs all its premises.`,
            },
            {
              text: `Whether the premises are already present in the fact set, without any recursion.`,
              correct: false,
              why: `The premises are passed back into <code>backward_chain</code>, which may itself match a rule. That recursion is the proof tree.`,
            },
            {
              text: `Whether the goal appears in the list of rules at all.`,
              correct: false,
              why: `The <code>for</code> loop above already filters rules by <code>conclusion == goal</code>.`,
            },
          ],
          explain: `Read it as “prove every premise”. The <code>for</code> loop supplies alternative rules for the same goal, and <code>all</code> supplies the conjunction inside one rule — two different kinds of search in eight lines.`,
        },
        {
          id: "w4.q11",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `The robot must answer: “is Route1 safe?” Which direction fits, and why?`,
          options: [
            {
              text: `Backward chaining — there is one target conclusion, so the work is confined to its subgoals.`,
              correct: true,
              why: `Correct. Backward starts from the target conclusion, best for proving one goal (“check Route1 is safe”).`,
            },
            {
              text: `Forward chaining — it always derives more facts, which can only help.`,
              correct: false,
              why: `Deriving everything is wasted work when one sentence is all that was asked for. That is the “mark all safe paths” case.`,
            },
            {
              text: `Either, because the two directions are logically different and give different answers.`,
              correct: false,
              why: `Both are sound procedures over the same KB; they do not disagree. Only the cost and the order of work differ.`,
            },
            {
              text: `Neither — a safety question needs first-order logic, not propositional reasoning.`,
              correct: false,
              why: `First-order logic changes the <i>language</i>, not the direction of inference. You can chain forward or backward in either language.`,
            },
          ],
          explain: `The question is singular, so prove one sentence. The two-column comparison is the fastest way to answer this in an exam: start from target + best for prove one goal = backward.`,
        },
      ],
    },

    {
      id: "s7",
      num: "07",
      title: "First-order logic and unification",
      goal: "Write one first-order rule that covers every path, and unify its variables with concrete objects.",
      slides: [
        { n: 20, cap: "Why first-order logic?" },
        { n: 21, cap: "Minimal vocabulary for first-order logic" },
        { n: 22, cap: "First-order rules for robot actions" },
        { n: 23, cap: "Unification" },
        { n: 28, cap: "Python code 5: a minimal unifier" },
      ],
      flow: [
        { p: `The problem starts with a list: for many paths you need many names — <code>Clear_Dorm_Library</code>, <code>Clear_Cafe_Lab</code>, <code>Clear_Lab_Gym</code>, and so on. The knowledge is identical each time, only the labels change, and the KB grows linearly with the campus. That is the smell of a language that is too weak.` },
        { slide: 20, cap: "Why first-order logic?" },
        { p: `First-order logic fixes it with four ingredients: <b>objects, variables, predicates and quantifiers</b>. One rule then covers every path — <code>∀x, y  Clear(x, y) ⇒ Safe(x, y)</code>. The vocabulary is the one to know cold: a <b>constant</b> names a fixed object (Dorm, Robot1); a <b>variable</b> is a placeholder (x, y, r); a <b>predicate</b> is a relation or property (<code>At(r, x)</code>); a <b>function</b> returns an object (<code>Next(x)</code>); a <b>quantifier</b> is ∀ (for all) or ∃ (exists); a <b>term</b> is an object expression (x, Dorm, <code>Next(x)</code>).` },
        { slide: 21, cap: "Minimal vocabulary for first-order logic" },
        { p: `The payoff: the general rule <code>At(r, a) ∧ Connected(a, b) ∧ Clear(a, b) ⇒ CanMove(r, b)</code> plus three ground facts gives <code>CanMove(Robot1, Library)</code>, with no new rule written for that path. One rule, many situations — which is exactly what was needed.` },
        { slide: 22, cap: "First-order rules for robot actions" },
        { p: `But a rule with variables cannot be compared to a fact with constants until the variables are given values. That is <b>unification</b>: matching <code>Clear(x, y)</code> against <code>Clear(Dorm, Library)</code> produces the substitution x = Dorm, y = Library. The exam trap is the warning: <b>unification is not proof</b>. It only finds “who equals whom”; whether the matched sentence is true is a separate question.` },
        { slide: 23, cap: "Unification" },
        { p: `The minimal unifier is fifteen lines and reads like a parser: check the predicate symbols agree, then walk the arguments in parallel, binding lowercase names to values. Your project file versions it with two guards the minimal one omits — a length check on line 95 and a consistency check on lines 100–101 — so binding the same variable to two different objects returns <code>None</code> instead of quietly overwriting. Running it on the basic example prints <code>{'x': 'Dorm', 'y': 'Library'}</code>.` },
        { slide: 28, cap: "Python code 5: a minimal unifier" },
      ],
      keypoints: [
        `<b>Propositional logic repeats itself;</b> first-order logic quantifies over objects and writes one rule.`,
        `<b>constant / variable / predicate / function / quantifier / term</b> — the six rows of the minimal first-order vocabulary.`,
        `<b>Unification produces a substitution,</b> nothing more. It is not a proof and it is not a truth test.`,
        `<b>A unifier must be consistent:</b> one variable cannot take two different objects in the same match.`,
      ],
      code: {
        file: "ai_week4_logic_reasoning_project.py",
        lines: "lines 93–105",
        lang: "python",
        src: `def unify(pattern, fact):
    """Very small unifier for tuple terms, e.g. ('Clear','x','y'). Variables are lowercase strings."""
    if len(pattern) != len(fact) or pattern[0] != fact[0]:
        return None
    subst = {}
    for p, f in zip(pattern[1:], fact[1:]):
        if isinstance(p, str) and p.islower():
            if p in subst and subst[p] != f:
                return None
            subst[p] = f
        elif p != f:
            return None
    return subst`,
        note: `A shorter version omits the length check and the “already bound to something else” check. Those two lines are what make the unifier correct rather than merely illustrative — and they are what the next question tests.`,
      },
      questions: [
        {
          id: "w4.q12",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“If a unifier returns a substitution for a pattern and a fact, the pattern has been proved true.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `A successful match says the two expressions can be made identical. It says nothing about truth.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. “Unification is not proof; it only finds who equals whom.”`,
            },
          ],
          explain: `Unification is a syntactic operation on symbols. <code>Clear(x, y)</code> matching <code>Clear(Dorm, Library)</code> only tells you what x and y would have to be; whether <code>Clear(Dorm, Library)</code> is in the KB is a separate lookup, and whether the world really is clear is a separate observation.`,
        },
        {
          id: "w4.q13",
          tag: "Code reading",
          type: "mcq",
          marks: 3,
          prompt: `Lines 97–105 of the project's unifier are below. What is returned by <code>unify(("Clear", "x", "x"), ("Clear", "Dorm", "Library"))</code>?`,
          code: `    subst = {}
    for p, f in zip(pattern[1:], fact[1:]):
        if isinstance(p, str) and p.islower():
            if p in subst and subst[p] != f:
                return None
            subst[p] = f
        elif p != f:
            return None
    return subst`,
          options: [
            {
              text: `None, because x is bound to Dorm on the first argument and then required to equal Library on the second.`,
              correct: true,
              why: `Correct. The consistency check fires: <code>subst["x"]</code> is already "Dorm", which is not "Library".`,
            },
            {
              text: `{'x': 'Library'}, because the later binding overwrites the earlier one.`,
              correct: false,
              why: `That is precisely what the minimal version would do. The project adds the check on lines 100–101 to prevent it.`,
            },
            {
              text: `{'x': 'Dorm'}, because the first binding wins and the second is skipped.`,
              correct: false,
              why: `The second binding is not skipped — it is tested, and the test fails.`,
            },
            {
              text: `An error, because a variable may not appear twice in one pattern.`,
              correct: false,
              why: `A repeated variable is legal; it means “the same object in both positions”, which is a much stronger constraint.`,
            },
          ],
          explain: `A repeated variable is the cheapest way to express equality inside a term. The unifier must then reject any fact where the two positions differ — that is a failed match, expressed as None, not a substitution.`,
        },
      ],
    },

    {
      id: "s8",
      num: "08",
      title: "Limits, in-class practice, and what the exam asks",
      goal: "State the strengths and limits of logical reasoning, and redo the manual derivation and in-class quiz.",
      exam: "Paper C IV.1 — choose(state), both outputs (5 marks)",
      slides: [
        { n: 30, cap: "Strengths and limits of logical reasoning" },
        { n: 31, cap: "In-class exercise" },
        { n: 32, cap: "In-class quiz" },
        { n: 33, cap: "After-class Python exercise" },
        { n: 34, cap: "Week summary" },
        { n: 35, cap: "Next week: reasoning under uncertainty" },
      ],
      flow: [
        { p: `The honest balance sheet looks like this. <b>Strengths:</b> a clear representation, explainable reasoning, good fit for explicit rules, decisions you can inspect. <b>Limits:</b> uncertain sensor data, a complete KB is hard to write, too many rules can be slow, and continuous signals are hard to express directly. It ends with the bridge to next week: probability and uncertain reasoning.` },
        { slide: 30, cap: "Strengths and limits of logical reasoning" },
        { p: `The manual exercise is the one to be able to do on paper. Facts: Rain, Umbrella, IndoorPath. Rules: <code>Rain ∧ Umbrella ⇒ Protected</code>, <code>Protected ∧ IndoorPath ⇒ SafeRoute</code>. The answer is the two-step chain — Rain + Umbrella gives Protected; Protected + IndoorPath gives SafeRoute — and writing those two lines <i>is</i> the marks.` },
        { slide: 31, cap: "In-class exercise" },
        { p: `The in-class quiz asks four one-liners: when is P ⇒ Q false (P true, Q false); forward chaining starts from (known facts); first-order logic adds (variables and quantifiers); unification means (matching variables to objects). Four questions, four one-line answers, and they map exactly onto steps 02, 05 and 07 of this page.` },
        { slide: 32, cap: "In-class quiz" },
        { p: `The after-class exercise runs on your own file, and one part deserves a warning. Adding <code>Blocked(Dorm, Library)</code> alone changes <b>nothing</b> — no rule in the project mentions Blocked, so the derivation is untouched and the goal is still reached. It is removing <code>Clear(Dorm, Library)</code> that matters: the first rule can no longer fire, so CanMove is never derived, Reachable(Library) never appears, and the whole chain collapses to the original eight facts. That is exactly what the exercise asks you to observe.` },
        { slide: 33, cap: "After-class Python exercise" },
        { p: `The week compresses into six sentences (representation writes the world as sentences; a KB is facts plus rules; propositional logic is true/false statements; first-order logic adds objects, variables, predicates and quantifiers; forward starts from facts and backward from goals; logic is explainable but uncertainty needs probability).` },
        { slide: 34, cap: "Week summary" },
        { p: `Next week exists because sensors make mistakes, forecasts are inaccurate and congestion changes — so the robot needs “uncertain but inferable”, which is probability.` },
        { slide: 35, cap: "Next week: reasoning under uncertainty" },
        { p: `In the exam, Week 4 appears as an implication row, a truth-table count, a short derivation chain, and a line of code to read.` },
      ],
      keypoints: [
        `<b>Two-line derivation:</b> Rain + Umbrella → Protected, then Protected + IndoorPath → SafeRoute.`,
        `<b>Blocked alone proves nothing;</b> it is the missing <code>Clear</code> fact that breaks the chain.`,
        `<b>Logic is explainable but certain.</b> Uncertainty is Week 5's job — probability, Bayes, Bayesian networks.`,
        `<b>Exam shapes:</b> implication row, truth-table count, derivation chain, code-reading line.`,
      ],
      code: {
        file: "expected output, ai_week4_logic_reasoning_project.py",
        lines: "run with python",
        lang: "text",
        src: `2) Forward chaining for campus delivery
derived: CanMove(Robot, Library)   because ['At(Robot, Dorm)', 'Clear(Dorm, Library)', 'Connected(Dorm, Library)']
derived: Reachable(Library)   because ['BatteryOK(Robot)', 'CanMove(Robot, Library)']
derived: Reachable(Cafe)   because ['Clear(Library, Cafe)', 'Connected(Library, Cafe)', 'Reachable(Library)']
derived: Reachable(Lab)   because ['Clear(Cafe, Lab)', 'Connected(Cafe, Lab)', 'Reachable(Cafe)']
derived: CanDeliver(Robot, Lab)   because ['PackageOnRobot(Robot)', 'Reachable(Lab)']
goal reached? True

3) Backward chaining: prove a goal
try prove: SafeRoute
use rule: ['IndoorPath', 'Protected'] -> SafeRoute
  try prove: IndoorPath
  fact found: IndoorPath
  try prove: Protected
  use rule: ['Rain', 'Umbrella'] -> Protected
    try prove: Umbrella
    fact found: Umbrella
    try prove: Rain
    fact found: Rain
  proved: Protected
proved: SafeRoute
SafeRoute? True`,
        note: `This is the real output of the file in your folder. Five derived facts, the goal reached, then the backward proof tree for SafeRoute — and the indentation under <code>Protected</code> is the subgoal search made visible.`,
      },
      questions: [
        {
          id: "w4.q14",
          tag: "Exam skill",
          type: "mcq",
          marks: 2,
          prompt: `In-class quiz, question 1: when is P ⇒ Q false?`,
          options: [
            {
              text: `P true, Q false.`,
              correct: true,
              why: `Correct. The rule promised Q after P, and it failed — “true before, false after”.`,
            },
            {
              text: `P true, Q true.`,
              correct: false,
              why: `The promise was kept. Row 1 of the table is T.`,
            },
            {
              text: `P false, Q true.`,
              correct: false,
              why: `The antecedent never happened, so the rule is not violated and the row is true.`,
            },
            {
              text: `P false, Q false.`,
              correct: false,
              why: `Same reason: nothing was promised to have happened, so nothing failed.`,
            },
          ],
          explain: `Answer B. The fastest way to keep it straight: an implication is a one-way promise, so only the case “promise triggered, promise broken” can falsify it.`,
        },
      ],
    },

    {
      id: "s9",
      num: "09",
      title: "Chapter 4 homework — run, modify, and explain the code",
      goal:
        "Do the Chapter 4 sheet the way it asks: run the file, then change the knowledge base four times — a blocked path, a missing clearance fact, a new route, a backward proof — and explain what each change proves about the reasoning engine.",
      exam: "Lab report · the same four shapes come back in Paper C's logic questions",
      slides: [],
      flow: [
        { p: `Chapter 4's sheet has one heading and five bullets: <b>run the code, add <code>Blocked(Dorm, Library)</code> with a rule for unsafe paths, remove <code>Clear(Dorm, Library)</code> and observe <code>CanMove</code>, add a new route Dorm → Cafe → Lab, and use backward reasoning to prove <code>SafeRoute</code> with the proof steps printed</b>. Four of the five are edits to the same two blocks — the fact set on lines 43 to 53 and the rule list on lines 54 to 60 — so the sheet is really asking whether you can predict what a change to a knowledge base does to a derivation.` },
        { p: `The baseline run prints five derivations and stops: <code>CanMove(Robot, Library)</code>, <code>Reachable(Library)</code>, <code>Reachable(Cafe)</code>, <code>Reachable(Lab)</code>, <code>CanDeliver(Robot, Lab)</code>, then <code>goal reached? True</code>. Write those five lines down first; every later bullet is a comparison against them.` },
        { p: `Bullet 2 is the one that separates “logic” from “programming”. A rule for unsafe paths is a pair such as <code>({"Blocked(Dorm, Library)"}, "Unsafe(Dorm, Library)")</code>, and with it the run derives <code>Unsafe(Dorm, Library)</code> — but <code>CanDeliver(Robot, Lab)</code> is <b>still derived</b>, and <code>goal reached?</code> is still <code>True</code>. Forward chaining only adds facts; it has no way to retract <code>CanMove(Robot, Library)</code> once the old rule has produced it. To actually stop the robot you have to remove a premise (bullet 3) or rewrite the movement rule, which this representation cannot express as “unless”.` },
        { p: `One further detail worth writing in the report: <b>where</b> you put the new rule decides whether its line is printed at all. Put the unsafe rule first and the run prints six derivations; put it last and the run prints the original five, because <code>forward_chain</code> returns the moment the goal is derived (line 36) and never reaches the rule after it. The knowledge base is the same; the trace is not.` },
        { p: `Bullet 3 removes <code>Clear(Dorm, Library)</code> and the run collapses to a single line: <code>goal reached? False</code>. Not one derivation is attempted, because the first rule is the only one whose premises could ever fire from the initial facts, and one of its three premises is now missing. This is what “the KB entails nothing new” looks like in practice — the failure is at the root of the chain, not in the search.` },
        { p: `Bullet 4 adds the other direction. The route Dorm → Cafe → Lab needs two new facts (<code>Connected(Dorm, Cafe)</code>, <code>Clear(Dorm, Cafe)</code>) and two new rules — one that moves the robot to the cafe, one that makes the cafe reachable. With those, the run derives <code>CanMove(Robot, Cafe)</code>, <code>Reachable(Cafe)</code>, then reuses the existing <code>Reachable(Cafe) → Reachable(Lab)</code> rule and delivers: <code>goal reached? True</code>. Note it prints the Cafe route <i>and</i> the old Library route, because adding a route does not delete one.` },
        { p: `Bullet 5 is the backward half, and the output is the answer: <code>try prove: SafeRoute</code>, then the rule it uses, then two indented sub-goals <code>IndoorPath</code> and <code>Protected</code>, each resolved in turn, then <code>proved: SafeRoute</code> and <code>SafeRoute? True</code>. The indentation has a meaning — every two spaces are one level of the proof tree — and removing one leaf fact (<code>Umbrella</code>) turns the three lines above it into <code>failed</code>. The same function proves the campus goal <code>CanDeliver(Robot, Lab)</code> in five levels, which is the best way to see that forward and backward chaining are two directions over one knowledge base.` },
      ],
      keypoints: [
        `<b>Baseline:</b> five derivations, <code>goal reached? True</code>; backward proof of <code>SafeRoute</code> succeeds in two rules.`,
        `<b>Deriving <code>Unsafe</code> does not undo <code>CanMove</code>.</b> Forward chaining is monotonic — it adds, never retracts.`,
        `<b>Rule order changes the trace:</b> an unsafe rule placed after the goal's rule never fires, because of the early return on line 36.`,
        `<b>Removing one premise kills the chain at the root:</b> without <code>Clear(Dorm, Library)</code> nothing at all is derived.`,
        `<b>A new route costs two facts and two rules</b>, and leaves the old route in place.`,
        `<b>The indentation of the backward output is the proof tree</b>; one missing fact marks every ancestor <code>failed</code>.`,
      ],
      questions: [
        {
          id: "w4.h1",
          tag: "Bullet 1",
          type: "numeric",
          marks: 2,
          prompt: `Bullet 1: run <code>ai_week4_logic_reasoning_project.py</code>. How many <code>derived:</code> lines does section 2 print before it reports the goal?`,
          answer: 5,
          tol: 0,
          unit: "lines",
          steps: [
            "CanMove(Robot, Library) — from At, Connected, Clear.",
            "Reachable(Library) — from CanMove and BatteryOK.",
            "Reachable(Cafe), Reachable(Lab) — one hop at a time.",
            "CanDeliver(Robot, Lab) — the fifth, and the run stops there.",
          ],
          explain: `Five, in the order Dorm → Library → Cafe → Lab. The count is not incidental: it is the length of the premise chain, and it is what every later edit in the sheet is measured against.`,
        },
        {
          id: "w4.h2",
          tag: "Bullet 2",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 2: add the fact <code>Blocked(Dorm, Library)</code> and a rule <code>{Blocked(Dorm, Library)} → Unsafe(Dorm, Library)</code>. What does the run print?`,
          code: `({"Blocked(Dorm, Library)"}, "Unsafe(Dorm, Library)")`,
          options: [
            {
              text: `It derives <code>Unsafe(Dorm, Library)</code> and still derives all five original facts — <code>goal reached? True</code>.`,
              correct: true,
              why: `Correct. Nothing removes <code>Clear(Dorm, Library)</code>, so the movement rule still fires. The new fact is added alongside the old ones.`,
            },
            {
              text: `It derives <code>Unsafe(Dorm, Library)</code> and then <code>goal reached? False</code>, because the path is blocked.`,
              correct: false,
              why: `A blocked path only stops the robot if <code>CanMove</code> stops being derivable. Deriving <code>Unsafe</code> does not touch it — there is no negation in this engine.`,
            },
            {
              text: `The rule never fires, because <code>Blocked</code> is not in the goal.`,
              correct: false,
              why: `Forward chaining fires every rule whose premises are satisfied; the goal only decides when to stop, not what may be derived.`,
            },
            {
              text: `It raises an error: two rules now mention the same pair of cells.`,
              correct: false,
              why: `Rules are independent; several may mention the same terms. Nothing in <code>forward_chain</code> checks for overlap.`,
            },
          ],
          explain: `This is the sheet's “explain the code” moment: a Horn-rule engine has no way to say “CanMove unless Blocked”. Blocking has to be built into the rule's premises, which is exactly what bullet 3 does from the other side.`,
        },
        {
          id: "w4.h3",
          tag: "Bullet 2",
          type: "tf",
          marks: 2,
          prompt: `“If the unsafe rule is placed <b>last</b> in the rule list, the run still prints the <code>Unsafe(Dorm, Library)</code> line.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `The line is only printed if the rule is reached. Placed last, it is never reached.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. <code>forward_chain</code> returns as soon as the goal is derived (line 36), so a rule after the goal's rule never fires. The printed trace changes with rule order while the knowledge base stays the same.`,
            },
          ],
          explain: `Worth stating in the report as a property of the implementation rather than of logic: rule order does not change what is entailed, but it changes what gets printed before the early return. Remove the <code>goal</code> argument and every rule runs to closure.`,
        },
        {
          id: "w4.h4",
          tag: "Bullet 3",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 3: delete <code>Clear(Dorm, Library)</code> from the facts and observe <code>CanMove</code>. What happens?`,
          options: [
            {
              text: `No <code>derived:</code> line is printed at all and the run reports <code>goal reached? False</code> — <code>CanMove(Robot, Library)</code> is never derivable.`,
              correct: true,
              why: `Correct. The first rule needs three premises and one is gone, so nothing fires; every later rule depends on that first conclusion, so the whole chain dies at the root.`,
            },
            {
              text: `<code>CanMove(Robot, Library)</code> is still derived, because <code>Connected</code> and <code>At</code> are enough.`,
              correct: false,
              why: `A rule fires only when <b>all</b> its premises are present — that is <code>premises.issubset(facts)</code> on line 31. Two of three is not enough.`,
            },
            {
              text: `The program raises a KeyError on the missing fact.`,
              correct: false,
              why: `Facts live in a set and are tested with <code>issubset</code>; a missing fact is simply false, not an error.`,
            },
            {
              text: `The chain still reaches the goal, but by the Cafe route.`,
              correct: false,
              why: `The Cafe route also needs <code>Reachable(Library)</code> first, which needs <code>CanMove(Robot, Library)</code>. This KB has no route that avoids Dorm → Library.`,
            },
          ],
          explain: `Predict the number of printed lines before you run it: zero. A single missing premise near the root is more destructive than a missing fact at the leaves, and that asymmetry is the practical content of “the KB entails nothing new”.`,
        },
        {
          id: "w4.h5",
          tag: "Bullet 4",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 4: add the route Dorm → Cafe → Lab. Which change is the smallest one that makes the goal reachable through the cafe?`,
          options: [
            {
              text: `Two facts — <code>Connected(Dorm, Cafe)</code>, <code>Clear(Dorm, Cafe)</code> — plus two rules: one deriving <code>CanMove(Robot, Cafe)</code>, one deriving <code>Reachable(Cafe)</code> from it.`,
              correct: true,
              why: `Correct. The run then prints <code>CanMove(Robot, Cafe)</code>, <code>Reachable(Cafe)</code>, and reaches <code>Reachable(Lab)</code> through the existing <code>Reachable(Cafe) → Reachable(Lab)</code> rule, so no third rule is needed.`,
            },
            {
              text: `Two facts only; the existing rules already cover it.`,
              correct: false,
              why: `No rule mentions <code>Dorm, Cafe</code>, so the new facts would sit unused and the goal would still be reached — but through the old Library route, unchanged.`,
            },
            {
              text: `One fact and one rule, because <code>Connected(Cafe, Lab)</code> is already there.`,
              correct: false,
              why: `The link Cafe → Lab exists, but something must first make <code>CanMove(Robot, Cafe)</code> <i>and</i> <code>Reachable(Cafe)</code> true. That is two rules, not one.`,
            },
            {
              text: `Nothing: the old route already satisfies the goal, so a new route can never matter.`,
              correct: false,
              why: `Both routes end at <code>CanDeliver(Robot, Lab)</code>, and with both present the run derives both chains — the old one is not deleted by the new one.`,
            },
          ],
          explain: `Five derivations became six because one extra hop had to be closed with two rules. Count the rules, not the roads: a route is only usable when a rule turns the road into <code>CanMove</code> and then into <code>Reachable</code>.`,
        },
        {
          id: "w4.h6",
          tag: "Bullet 4",
          type: "numeric",
          marks: 2,
          prompt: `With the new route added, the run prints one more <code>derived:</code> line than before. How many <code>derived:</code> lines does section 2 print now?`,
          answer: 6,
          tol: 0,
          unit: "lines",
          steps: [
            "The new rules add CanMove(Robot, Cafe) and Reachable(Cafe).",
            "Reachable(Lab) still comes from Reachable(Cafe) + Connected(Cafe, Lab) + Clear(Cafe, Lab).",
            "The old route's CanMove(Robot, Library) and Reachable(Library) still fire too.",
            "Six in total: four new-route and old-route hops plus the delivery.",
          ],
          explain: `The exact number depends on where you put the new rules, because of the early return: with the new rules first you see <code>CanMove(Robot, Cafe)</code>, <code>Reachable(Cafe)</code>, then the old pair, then <code>Reachable(Lab)</code> and <code>CanDeliver</code>. What matters in the report is the <i>shape</i>: the new route adds exactly the two hops it needs.`,
        },
        {
          id: "w4.h7",
          tag: "Bullet 5",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 5: prove <code>SafeRoute</code> by backward reasoning. In what order does the program resolve the proof?`,
          options: [
            {
              text: `<code>SafeRoute</code> ← rule needing <code>Protected</code> and <code>IndoorPath</code>; <code>IndoorPath</code> is found as a fact, then <code>Protected</code> is proved from <code>Rain</code> and <code>Umbrella</code>, and finally <code>SafeRoute</code> is proved.`,
              correct: true,
              why: `Correct, and the printout shows it: two spaces of indentation per level, <code>fact found</code> at the leaves, <code>proved</code> on the way back up.`,
            },
            {
              text: `All facts are derived first, then the goal is matched against them.`,
              correct: false,
              why: `That is forward chaining. <code>backward_chain</code> never derives anything; it asks for evidence only where the goal demands it.`,
            },
            {
              text: `<code>Rain</code> is proved first, because it is the first fact in the set.`,
              correct: false,
              why: `Facts are not iterated. The search starts at the goal and walks <i>up</i> the rule, so <code>Rain</code> appears only when <code>Protected</code> needs it.`,
            },
            {
              text: `It prints <code>SafeRoute? True</code> without listing any steps, since the answer is a single boolean.`,
              correct: false,
              why: `Line 68 prints a <code>try prove</code> line for every goal it attempts and line 76 prints <code>proved</code> on success. The trace is the proof.`,
            },
          ],
          explain: `Read the output bottom-up to see why it is a proof: <code>Rain</code> and <code>Umbrella</code> are facts, so <code>Protected</code> holds; <code>Protected</code> and <code>IndoorPath</code> hold, so <code>SafeRoute</code> holds. The same function proves the campus goal in five levels — the strongest evidence that forward and backward chaining share one knowledge base.`,
        },
        {
          id: "w4.h8",
          tag: "Bullet 5",
          type: "mcq",
          marks: 2,
          prompt: `You delete <code>Umbrella</code> from the backward-chaining facts and run it again. What does the trace show?`,
          options: [
            {
              text: `<code>failed: Umbrella</code>, then <code>failed: Protected</code>, then <code>failed: SafeRoute</code>, and the final result is <code>False</code>.`,
              correct: true,
              why: `Correct. The failure propagates up: <code>all(...)</code> on line 75 fails for one premise, so the rule that needs it fails, so the goal above it fails.`,
            },
            {
              text: `Only <code>failed: Umbrella</code>, and then the program stops.`,
              correct: false,
              why: `Each unfinished recursion level prints its own <code>failed</code> line as it unwinds, so three lines appear.`,
            },
            {
              text: `It still proves <code>SafeRoute</code>, because <code>Rain</code> and <code>IndoorPath</code> remain.`,
              correct: false,
              why: `<code>Protected</code> needs both <code>Rain</code> and <code>Umbrella</code>. A rule with an unsatisfied premise cannot be used.`,
            },
            {
              text: `It raises a KeyError for the missing fact.`,
              correct: false,
              why: `Membership in a set is a test, not an index; a missing fact simply fails the base case on line 69.`,
            },
          ],
          explain: `Compare the two traces and the indentation tells the story: the deepest <code>failed</code> line is the cause, and every line to its left at a shallower indent is a consequence. That is why the sheet asks for the steps and not just for the boolean.`,
        },
      ],
    },
  ],
};
