/* Teaching content, part A: modules 1 to 5. */
window.MODULES = window.MODULES || [];
window.MODULES.push(
{
  id: "theory",
  num: 1,
  title: "What counts as a theory",
  subtitle: "Bacharach, falsifiability, and the three routes to a contribution",
  short: "Theory and evidence",
  weight: "Medium",
  idea: "A theory is a statement of relations among concepts, with assumptions and boundary conditions that make it testable. If you cannot say when it would be false, you have vocabulary, not a theory.",
  sections: [
    {
      h: "The one-sentence definition",
      p: [
        "Bacharach (1989, p. 496) defines a theory as a statement of relations among concepts within a set of boundary assumptions and constraints. The course uses that sentence as a tool, not as a quotation to recite. It has four parts, and you should be able to point to each one in any theory you read.",
        "The four parts are the constructs, the relations and the mechanism that connects them, the assumptions the argument quietly relies on, and the boundary conditions that say where it should hold. A theory without a mechanism is only a correlation. A theory without boundary conditions is only an opinion."
      ],
      list: [
        "<b>Constructs:</b> the things the theory talks about, defined precisely enough to be observed (dependence, legitimacy, attention).",
        "<b>Relations and mechanism:</b> not just that X and Y move together, but why X produces Y.",
        "<b>Assumptions:</b> the premises underneath, such as bounded rationality or the desire to survive.",
        "<b>Boundary conditions:</b> the situations where the claim should hold and, just as importantly, where it should not."
      ]
    },
    {
      h: "The test he actually applies",
      p: [
        "The practical test is two questions. When would this be false? And what would you observe if it were true? If you cannot answer the first, you have a vocabulary. If you cannot answer the second, you have an opinion.",
        "His everyday example makes the difference concrete. 'People buy things they like' is not a theory. 'People buy the option they expect to regret least, which is why they prefer a guaranteed small loss to a probable large one' is closer: it names a mechanism, assumes people anticipate regret, and predicts something you can check, including the case where the prediction fails."
      ]
    },
    {
      h: "Proposition, hypothesis, construct, variable",
      p: [
        "Both a proposition and a hypothesis state a relation among concepts. The difference is what the relation is made of. A hypothesis relates variables that can be measured. A proposition relates constructs, which are abstract and cannot be observed directly.",
        "In an empirical paper you write hypotheses and test them. In a conceptual or review paper, especially in the Academy of Management Review tradition, you see propositions, because the purpose is to build or extend theory rather than to test it. The institutional theory papers in this course are full of propositions for exactly that reason.",
        "A construct is abstract. Uncertainty is the example he kept returning to: everybody uses the word, but it has no single measurement. A variable is the measurable, operationalised form. The step from construct to variable is operationalisation, and it is where a lot of research quality is decided."
      ]
    },
    {
      h: "Falsifiability, and what it forbids",
      p: [
        "A theory can be rejected, never confirmed. If you derive hypotheses from a theory and every hypothesis is supported, the most you can say is that the findings are consistent with the theory's predictions. You cannot say the theory is true, and you should not write that it is confirmed.",
        "His example was Newton. Newton's laws explained everything in their domain, and people treated them as proven. At high speeds they had to be revised, and relativity became the better approximation. The old theory was not worthless. It was a good theory that stopped being the best one.",
        "Falsifiability means the theory has to forbid something. If no observation could count against it, it is not making a scientific claim. He used Marx's theory of historical stages as the example: the predicted transition is hard to observe within any available timeframe, so the framework is hard to falsify. The point is about the criterion, not about politics."
      ]
    },
    {
      h: "Two criteria and three routes to a contribution",
      p: [
        "A good theory has to be falsifiable and useful. Utility matters because this is a business school: the constructs should speak to management, and the more areas the theory can be applied to, the more universal and the better it is.",
        "There are three routes to a theoretical contribution, and they sit on a continuum from incremental to radical. First, apply an existing theory to a new context. Second, complete the theory by adding a dimension, a mechanism, or a boundary condition. Third, challenge or relax an assumption.",
        "He illustrated each route with his own work. Applying resource dependence theory to disaster relief exposed a gap: some local organisations with fewer resources performed better than the large, well-funded ones. Splitting uncertainty into state and response uncertainty completed the theory. The one-person AI company, one person plus virtual workers, challenges assumptions about employees, hierarchy and coordination costs that most organisation theories were built on."
      ],
      list: [
        "<b>Apply:</b> borrow the mechanism in a new setting. The contribution is mainly to your research question.",
        "<b>Complete:</b> add a dimension, mechanism or boundary condition. Example: state versus response uncertainty.",
        "<b>Challenge:</b> attack an assumption. The richest but most demanding route, because you must defend both the original theory and why the assumption no longer holds."
      ]
    }
  ],
  terms: [
    ["Theory", "A statement of relations among constructs, with assumptions and boundary conditions that make it testable (Bacharach 1989)."],
    ["Construct", "An abstract concept that cannot be observed directly, such as uncertainty or legitimacy."],
    ["Variable", "The measurable, operationalised form of a construct."],
    ["Proposition", "A statement relating abstract constructs, typical of theory-building papers."],
    ["Hypothesis", "A testable statement relating measurable variables."],
    ["Falsifiability", "A theory can be rejected, never confirmed. It must forbid some observation."],
    ["Boundary conditions", "The situations in which the theory is claimed to hold, and where it stops predicting."]
  ],
  hook: "Easy-question territory. 'What is a theory, in Bacharach's sense?' Answer in one sentence, list the four elements, and stop. Do not write an essay for a recall mark.",
  quiz: [
    {
      type: "mcq",
      q: "Which of these is not one of Bacharach's four elements of a theory?",
      opts: ["Constructs", "Mechanisms", "Sample size", "Boundary conditions"],
      a: 2,
      why: "Sample size is an empirical design choice. Bacharach's four elements are constructs, relations and mechanisms, assumptions, and boundary conditions."
    },
    {
      type: "mcq",
      q: "A hypothesis differs from a proposition because a hypothesis...",
      opts: ["relates measurable variables", "is always true", "contains no assumptions", "cannot be tested"],
      a: 0,
      why: "A hypothesis relates measurable variables. A proposition relates abstract constructs, which is why theory-building papers use propositions."
    },
    {
      type: "mcq",
      q: "Which statement matches the course's view of falsifiability?",
      opts: ["Enough supporting studies can confirm a theory", "A theory can be rejected but never confirmed", "Falsifiability means the theory is false", "Only quantitative theories can be falsified"],
      a: 1,
      why: "Support means the findings are consistent with the theory. It does not prove the theory. The theory can only be rejected."
    },
    {
      type: "short",
      q: "State the two criteria of a good theory and give the professor's example for each.",
      model: "Falsifiability: the theory must forbid something. His example is Marx's theory of historical stages, where the predicted transition is hard to observe within any available timeframe, so the framework is hard to falsify. Utility: the theory should be useful. In a business school its constructs should speak to management, and wider applicability makes it better. A theory that is true but unusable fails the second test."
    },
    {
      type: "short",
      q: "Name the three routes to a theoretical contribution, from incremental to radical, with one example each.",
      model: "First, apply an existing theory to a new context: resource dependence theory applied to disaster relief. Second, complete the theory with a dimension, mechanism or boundary condition: splitting uncertainty into state and response uncertainty. Third, challenge or relax an assumption: the one-person AI company strains theories built for employees, hierarchy and coordination costs. He compared the three to arguing about facts, then logic, then the premise."
    }
  ]
},
{
  id: "weber",
  num: 2,
  title: "Weber: authority and bureaucracy",
  subtitle: "Why people obey, and why rules make action predictable",
  short: "Weber",
  weight: "High",
  idea: "Organisations are rational systems. Bureaucracy turns personal commands into rules attached to offices, and its advantage is predictability and accountability, not efficiency.",
  sections: [
    {
      h: "Why authority comes before efficiency",
      p: [
        "Weber does not begin with efficiency. He begins with a more basic question: when one person gives an order and another follows it, why does the second person comply? Force explains some compliance, but not the stable kind. An organisation that needed to threaten its members every day would collapse.",
        "Authority is compliance that the subordinate regards as legitimate. Legitimacy is what makes obedience cheap, because you do not have to watch everybody all the time. That is why Weber starts with the sources of legitimacy rather than with output per unit of input."
      ]
    },
    {
      h: "Three grounds of legitimate authority",
      p: [
        "Traditional authority rests on custom and inheritance. The lord rules because his family has always ruled. It is stable over long periods but cannot justify itself to someone who does not accept the custom.",
        "Charismatic authority rests on the exceptional person. Martin Luther King Jr. is the lecture's example. It is powerful exactly when the normal order has failed, which is why it appears in crises and reform movements, and it is unstable because it dies with the person or the moment.",
        "Rational-legal authority rests on rules, offices and procedures. A university administrator acts because a regulation gives them the office, not because of their family or their personality. Bureaucracy is the organisational form that this third type makes possible and requires."
      ]
    },
    {
      h: "Bureaucracy is a technology for making behaviour predictable",
      p: [
        "The familiar list of bureaucratic features is not a checklist of virtues. Each item is a mechanism that produces predictability: specialisation and division of labour, a hierarchy of office, impersonality, selection by technical qualification, and formal written rules.",
        "Underneath the list is a single shift, from personal authority to positional authority. In a traditional or charismatic order the right to decide belongs to the person. In a rational-legal order it belongs to the office, and the person occupies it temporarily. That is why a university can replace a dean without the decisions of the office collapsing.",
        "The everyday test is what happens when the rule conflicts with the person. A clerk who refuses an exception because the regulation does not allow it is behaving bureaucratically, and the refusal is legitimate even if the clerk personally thinks the exception is reasonable. A clerk who grants the exception because they like you has lost the property that made the organisation predictable."
      ]
    },
    {
      h: "Predictability and accountability, not efficiency",
      p: [
        "This is the point students get wrong. Weber is often read as arguing that bureaucracy survives because it produces more output per unit of input. That is not his argument. Rational-legal organisation makes action predictable and accountable. You can foresee what the organisation will do, and afterwards you can establish who did it and on what basis.",
        "Predictability is worth a great deal even when it costs efficiency. An investor can lend to a firm whose decisions follow published rules. A citizen can appeal a decision that cites a regulation. A hospital can audit a procedure that is written down. None of those benefits appear in a cost-per-unit calculation, and all of them are why rational-legal organisation spread.",
        "The claim is technical superiority under a condition, and the condition is a stable environment. Bureaucracy is fast and reliable where the rules can be written in advance and left alone. It becomes slow and rigid where the environment moves faster than the rules can be rewritten. That qualification is the door into the organisation-environment theories."
      ]
    },
    {
      h: "Formal versus substantive rationality, and the iron cage",
      p: [
        "Formal rationality means following the rule because it is the rule, irrespective of whether the outcome is the best available. His example was the class itself: we come here every Tuesday evening, everyone is tired, it is not very efficient, but we all follow the rule. The timetable, the room allocation and the assessment all follow rules. The university is not optimising that particular evening. It is making the semester predictable for thousands of people who have to coordinate.",
        "Substantive rationality judges action by values and outcomes: is the result good, just, worth wanting? Bureaucracy maximises the first. That is why it beats administration by personal favour, and it is also why it can violate the second.",
        "A hospital gives the clean version. A rule says patients are seen in order of arrival, which is formally rational: transparent, not buyable, same treatment for everyone. A patient arrives in visible distress and the rule still says he waits. The official who follows the rule is doing exactly what the system rewards, and the outcome is one nobody wants. Weber's image for this is the iron cage: rationalisation is irreversible, and it constrains the very values it was meant to serve."
      ]
    }
  ],
  terms: [
    ["Authority", "Legitimate power to command, accepted by the subordinate rather than imposed by force."],
    ["Traditional authority", "Legitimacy from custom and inheritance."],
    ["Charismatic authority", "Legitimacy from the exceptional person. Powerful in crises, unstable over time."],
    ["Rational-legal authority", "Legitimacy from rules and offices. The basis of bureaucracy."],
    ["Bureaucracy", "Rational-legal authority built into a structure of offices, rules and records."],
    ["Formal rationality", "Following the rule regardless of whether the outcome is best."],
    ["Substantive rationality", "Judging action by values and outcomes."],
    ["Iron cage", "The structure that no longer serves its original purpose, and that nobody inside can dismantle."]
  ],
  hook: "'What are the sources of authority according to Weber?' Traditional, charismatic, rational-legal. Bureaucracy is the organisational form of the third. Say that in one sentence before you elaborate.",
  quiz: [
    {
      type: "mcq",
      q: "Which type of authority is unstable because it depends on the person?",
      opts: ["Traditional", "Charismatic", "Rational-legal", "Bureaucratic"],
      a: 1,
      why: "Charismatic authority dies with the person or the moment. It is useful in crises, then tends to be replaced by more stable forms."
    },
    {
      type: "mcq",
      q: "What is the distinctive advantage of rational-legal authority?",
      opts: ["Lower cost per unit", "Predictability and accountability", "Faster innovation", "Stronger personal loyalty"],
      a: 1,
      why: "Weber's claim is predictability and accountability, not efficiency. Bureaucracy survives even when it is slower or more expensive."
    },
    {
      type: "mcq",
      q: "Formal rationality means...",
      opts: ["choosing the best outcome", "following the rule even when it is inefficient", "maximising shareholder value", "obeying the most senior person"],
      a: 1,
      why: "Formal rationality is rule-following. Substantive rationality judges the outcome against values."
    },
    {
      type: "short",
      q: "Why is bureaucracy technically superior yet pathological?",
      model: "It is technically superior because rules, offices and records make behaviour predictable and accountable, so hundreds of people can coordinate without knowing each other. It is pathological because the rules become self-justifying. Formal rationality keeps the rule even when the outcome is substantively worse, as when a patient in visible distress still waits his turn. That gap is the iron cage: the structure constrains the values it was built to serve."
    }
  ]
},
{
  id: "simon",
  num: 3,
  title: "Simon: bounded rationality",
  subtitle: "Satisficing, the aspiration level, and why organisations simplify decisions",
  short: "Simon",
  weight: "High",
  idea: "The economic man is a fiction. Real decision-makers face limits of information, cognition and time, so they satisfice against an aspiration level rather than optimise.",
  sections: [
    {
      h: "The economic man is a fiction",
      p: [
        "Classical economics assumes an actor who knows all relevant prices, quantities and alternatives, can process them without error, and chooses the optimum. Simon's objection is not that this is a poor approximation for some purposes. It is that it is the wrong model of an actual person.",
        "His question to the room was simple: do you think you can collect all the information to make a decision? Nobody can. Information is costly, attention is finite, and the decision has a deadline. The consequence is not that people are irrational. Simon's phrase is intendedly rational: the person is trying to be rational and would optimise if they could. They cannot search exhaustively, so they stop at a good enough option."
      ]
    },
    {
      h: "Satisficing and the aspiration level",
      p: [
        "The apartment example makes it concrete. You do not view every flat in the city and compute a utility index. You set a standard, maybe two bedrooms, under a certain rent, within thirty minutes of campus, and you take the first flat that meets it. The standard is the aspiration level, and the search stops when it is met.",
        "If nothing meets it, you lower the standard and search again. If the first flat is much better than expected, the standard may rise for the next search. The fishing example has the same structure: you do not find the optimal spot in the lake, you find a good one and stop.",
        "Two things follow that are easy to miss. Satisficing is not settling for the worst option, because the aspiration level can be high. And the aspiration level is endogenous: it moves with experience, with the performance of competitors, and with your own past. That is where the behavioral theory of the firm picks up."
      ]
    },
    {
      h: "Facts, values, and two kinds of decision",
      p: [
        "Simon separates the factual element of a decision, what is true and measurable, from the value element, what is desirable. The separation is analytical rather than absolute. Most decisions contain both, and higher levels of an organisation deal more with values and ambiguity while lower levels deal more with facts and quantities.",
        "He also separates decisions by how they are made. Programmed decisions are repetitive and routine, and can be handled by rules, procedures or software: reordering stock below a threshold, approving a travel claim that meets policy. Non-programmed decisions are novel and ill-structured: entering a new market, replacing a chief executive, responding to a technology that did not exist last year.",
        "The distinction is not about abstract difficulty. It is about whether the decision has been made often enough to be codified. A decision that is non-programmed today becomes programmed once someone writes the rule, which is exactly what an organisation does when it learns."
      ]
    },
    {
      h: "The organisation exists to simplify decisions",
      p: [
        "Simon's most consequential claim for management theory is that the organisation is a device for reducing the decision load on its members. Individuals cannot accomplish complex tasks alone, so the organisation supplies standard operating procedures, training, channels, and decision premises, the assumptions a person is expected to take as given when they decide.",
        "The mechanism that carries this is the means-ends chain. Top managers set broad goals. Middle managers translate them into targets. Lower levels carry out specific tasks. The ends of the lower level become the means of the higher level, which is why it is a chain and not a list.",
        "His UESTC example: 'a leading engineering university' is a value statement that cannot be executed directly. It becomes measurable criteria, the criteria become departmental targets, the targets become individual tasks. At each step the decision becomes more factual and more quantifiable, and something is lost at each step, because the original goal was richer than any of its indicators."
      ]
    },
    {
      h: "Where it goes wrong, and where AI fits",
      p: [
        "Escalation of commitment is the mirror image of satisficing. If a decision-maker compares outcomes with an aspiration level, past investment becomes evidence: we have already put so much into this that it must be worth continuing. The same stopping rule that makes search efficient makes it hard to abandon a failing course of action. Sunk costs are irrelevant to a rational choice and central to an actual one.",
        "The AI discussion follows from the programmed versus non-programmed distinction. Routine, rule-based, fact-based work is the easiest to automate: manufacturing, packaging, administration, first-round interview screening. Work where the criteria are values is harder, because there is no agreed metric.",
        "His interview example: a four-round hiring process can hand the first two rounds to a machine, because those rounds screen objective standards such as language, education and technical background. The last rounds stay human because the remaining question is fit, and fit has no agreed metric. He added a twist: value-based judgement can also be automated if the value is defined as measurable KPIs. And AI agents can be given sub-agents, so the middle translation role in the means-ends chain is exposed too."
      ]
    }
  ],
  terms: [
    ["Bounded rationality", "Limits on information, cognition and time that make full optimisation impossible."],
    ["Satisficing", "Choosing the first option that clears the aspiration level."],
    ["Aspiration level", "The threshold that defines good enough, adjusted by experience, peers and past performance."],
    ["Programmed decision", "Routine and repetitive, handled by rules or software."],
    ["Non-programmed decision", "Novel and ill-structured, with no settled criteria."],
    ["Decision premises", "The assumptions an organisation expects a member to take as given when deciding."],
    ["Means-ends chain", "Lower-level ends become the means of higher-level goals."]
  ],
  hook: "Define satisficing, distinguish it from optimising, and name the aspiration level. Two short paragraphs is enough for a recall question. The AI application is useful for the open question.",
  quiz: [
    {
      type: "mcq",
      q: "Satisficing means...",
      opts: ["choosing the first option that clears an acceptable standard", "always choosing the cheapest option", "maximising expected utility", "avoiding decisions under uncertainty"],
      a: 0,
      why: "Satisficing stops at the first option that meets the aspiration level. It is a theory of behaviour, not a failure of behaviour."
    },
    {
      type: "mcq",
      q: "Which decision is easiest to automate?",
      opts: ["The final fit interview", "Routine first-round screening against objective standards", "Choosing a new chief executive", "Entering a new market"],
      a: 1,
      why: "Codified, fact-based screening is programmed work. Fit, values and novel choices are non-programmed."
    },
    {
      type: "mcq",
      q: "The means-ends chain describes...",
      opts: ["how lower-level ends become the means of higher-level goals", "how prices signal demand", "how rules become legitimised", "how firms acquire resources"],
      a: 0,
      why: "Top goals are translated into middle targets and then into individual tasks, so each level's end is the next level's means."
    },
    {
      type: "short",
      q: "What is an aspiration level, and why does it move?",
      model: "The aspiration level is the threshold that defines good enough, so search stops at the first option that clears it. It moves because it is endogenous: it is revised by experience, by the performance of competitors and peers, and by the organisation's own past performance. That is why the same absolute result can feel like success for one firm and failure for another."
    }
  ]
},
{
  id: "rdt",
  num: 4,
  title: "Resource dependence theory",
  subtitle: "Power is the mirror image of dependence, and RBV is the inside-out contrast",
  short: "Resource dependence",
  weight: "High",
  idea: "Organisations are constrained from the outside by whoever controls the resources they need. Power appears when dependence is asymmetric.",
  sections: [
    {
      h: "The claim",
      p: [
        "Pfeffer and Salancik start from a simple fact: no organisation is self-sufficient. It needs inputs such as capital, components, labour, information, legitimacy and access to customers, and those inputs come from other actors with interests of their own.",
        "Dependence is the flip side of power. If A depends on B for something A cannot easily replace, B can affect A's behaviour without giving an order. The outcome at stake is survival and autonomy, not profit. That is a deliberate contrast with theories that put efficiency or legitimacy first."
      ]
    },
    {
      h: "Interdependence becomes power only when it is asymmetric",
      p: [
        "If both parties need each other equally, neither has leverage. Power appears when the needs are unequal. The professor wrote it as a difference: asymmetric dependence equals A's dependence on B minus B's dependence on A. That is why both directions have to be measured.",
        "His student and professor example made the arithmetic concrete. Students depend on the professor for a grade. The professor depends on students for the class to exist and on the university for his job. Both directions are non-zero, so the relationship is mutual, but the student side depends more, so the professor holds the power.",
        "The star footballer and the league is the antidote to reading the theory as 'the big firm exploits the small one'. The player needs the league's competitions and reputation. The league needs star players for popularity and revenue. When both directions are large, the difference can be small even though absolute dependence is enormous."
      ]
    },
    {
      h: "The three determinants of dependence",
      p: [
        "Resource importance has two dimensions that students collapse into one. Magnitude is the share of total inputs or outputs that runs through the exchange. Criticality is whether you can keep functioning without it at all. A resource can be a tiny line in the budget and still be the one that stops the line, such as the legal expertise that becomes essential the week a lawsuit arrives.",
        "Discretion over allocation and use is the second determinant, and it separates ownership from control. A government agency does not own a hospital, but it decides which treatments are reimbursed. The hospital depends on the discretion, not on the asset.",
        "Concentration of resource control is the third. The refinement that matters is substitutability, not the raw number of suppliers. Ten suppliers who all sell the same commodity give you little dependence. Two suppliers who between them hold the only qualified capacity give you a great deal."
      ]
    },
    {
      h: "What firms do about it",
      p: [
        "The responses are attempts to change the difference in the asymmetric-dependence equation rather than to improve operations. Buffering holds slack or inventory to absorb fluctuations. Bridging builds links to the resource holder through alliances, contracts or joint ventures. Co-optation brings the dependency inside the boundary, for example through a board seat. Merger or vertical integration absorbs the source. Political action tries to shape the rules.",
        "The delivery platform case makes the diagnosis concrete. A restaurant that wants customers depends on Meituan, Ele.me or JD. The platform is concentrated, sets commissions and ranking unilaterally, and for a delivery-only kitchen it is nearly all orders. The professor quoted a commission of roughly 25 per cent.",
        "What can the restaurant do? Multi-home across platforms to reduce concentration. Build a direct channel to customers to reduce criticality. Differentiate so the platform needs the restaurant too. Coordinate with other restaurants, which is countervailing power. What it cannot do is decide its commission by being efficient."
      ]
    },
    {
      h: "Boundaries, and the contrast with RBV",
      p: [
        "Dependence only becomes a problem under uncertainty, or in the absence of trust. If the environment does not change, a dependence is simply a supply relationship. If the parties trust each other, the same holds: doing business with your father is not a dependence problem, doing business with a stranger is. The theory assumes the organisation wants to survive, because one that does not care cannot be controlled by withholding resources.",
        "The contrast with the resource-based view is a likely comparison question. RBV looks inward: sustained advantage comes from resources that are valuable, rare, inimitable and organised, the VRIO test. RDT looks outward: the firm is a bundle of dependencies, and its survival depends on parties it does not control.",
        "The one-sentence answer: RBV is a theory of inside-out advantage, RDT is a theory of outside-in constraint. A firm can be strong and exposed at the same time, which is why the two theories are complementary rather than rivals."
      ]
    }
  ],
  terms: [
    ["Dependence", "The extent to which an organisation needs a resource controlled by another actor."],
    ["Asymmetric dependence", "A's dependence on B minus B's dependence on A. The gap, not the level, produces power."],
    ["Resource importance", "Magnitude (share of inputs or outputs) and criticality (whether you can function without it)."],
    ["Discretion", "Control over allocation and use, which can exist without ownership."],
    ["Concentration", "How few actors control supply. Substitutability matters more than the number of suppliers."],
    ["Countervailing power", "Concentration invites coordination among those who depend on it."],
    ["Buffering and bridging", "Holding slack to absorb shocks, or building links to the resource holder."],
    ["Co-optation", "Bringing a dependent party or its representative inside the boundary, for example onto the board."]
  ],
  hook: "RDT versus RBV: put 'outside-in constraint versus inside-out advantage' in your first sentence, then give the three determinants of dependence.",
  quiz: [
    {
      type: "mcq",
      q: "In resource dependence theory, concentration is best measured by...",
      opts: ["the number of suppliers", "substitutability of the resource", "the price of the resource", "the size of the buyer"],
      a: 1,
      why: "What matters is whether you can switch. Ten interchangeable suppliers give little dependence; two with the only qualified capacity give a lot."
    },
    {
      type: "mcq",
      q: "The outcome variable at the centre of RDT is...",
      opts: ["profit", "survival and autonomy", "legitimacy", "efficiency"],
      a: 1,
      why: "RDT is about survival and autonomy under external control. Legitimacy belongs to institutional theory; efficiency to TCE."
    },
    {
      type: "mcq",
      q: "The resource-based view (RBV) asks...",
      opts: ["why some firms outperform others from the inside", "who controls the firm's critical inputs", "where the boundary of the firm falls", "why organisations look alike"],
      a: 0,
      why: "RBV explains advantage from internal VRIO resources. RDT explains constraint from external dependence."
    },
    {
      type: "short",
      q: "Name the three determinants of dependence and give one example of each.",
      model: "Importance: magnitude plus criticality. A component that is 40 per cent of cost matters more than one at 2 per cent, and a small item can still stop the line. Discretion: control over allocation and use without ownership, such as a regulator deciding which treatments are reimbursed. Concentration: few actors controlling supply, where substitutability matters more than the count, as with three dominant delivery platforms."
    }
  ]
},
{
  id: "tce",
  num: 5,
  title: "Transaction cost economics",
  subtitle: "Asset specificity, the fundamental transformation, and where the firm's boundary falls",
  short: "Transaction costs",
  weight: "High",
  idea: "The boundary of the firm is set by production cost plus the cost of governing the transaction. Asset specificity is the pivot: as it rises, market governance becomes expensive and integration wins.",
  sections: [
    {
      h: "Make or buy, and why the invoice is only half the cost",
      p: [
        "The naive answer is buy if it is cheaper. The class spends two hours showing why that is incomplete. The price on the invoice is only half the cost. The other half is the cost of arranging, monitoring, enforcing and adapting the relationship with whoever supplies you.",
        "The opening argument pits Hayek against Barnard. The market view says specialisation produces cheap goods, so buy from the specialist. The hierarchy view says authority can allocate resources without the cost of reaching agreement. His Wuhan example: with masks, doctors and nurses scarce, a central authority simply directed resources. Nobody negotiated a price or wrote a contract.",
        "Which arrangement is right depends on the objective and on the transaction. If the objective is to minimise price, the market usually wins. If the objective is to coordinate under scarcity and time pressure, hierarchy usually wins."
      ]
    },
    {
      h: "Two behavioural assumptions, one incomplete contract",
      p: [
        "Bounded rationality, Simon's idea, means no contract can specify every future contingency, because the parties cannot foresee them and could not write them down if they could. Opportunism means self-interest seeking with guile, so the gaps in an incomplete contract may be exploited by whichever party is better placed when the contingency arrives.",
        "Put the two together and you get transaction costs: writing the contract, monitoring performance, enforcing it, and adapting it when the world changes. These are not a market failure to be eliminated. They are the reason governance matters.",
        "Hiring a caterer for a one-off party is easy, because you can specify the menu and check the invoice. Hiring a caterer to run the staff canteen for five years is not, because neither of you can specify what happens when food prices double, the chef leaves, or the building is renovated. The second contract is where transaction costs live."
      ]
    },
    {
      h: "Three attributes, one pivot",
      p: [
        "Williamson analyses a transaction along three dimensions. Uncertainty asks how hard it is to anticipate future conditions. Frequency asks how often the transaction recurs. Asset specificity asks how specialised the investments are to this particular relationship.",
        "Specificity is the pivot, and the class spent most of its time on it. He tested frequency with a small case: paying 9.9 RMB a day with a monthly coffee card creates a little specificity, because the card ties you to one shop and the daily repetition makes the relationship worth governing. Calling someone on the blockchain creates hardly any, because the counterparty is not specific and the transaction is rare.",
        "Specificity and frequency interact. A small specific investment repeated daily deserves a contract. A large one that happens once may not."
      ]
    },
    {
      h: "The fundamental transformation",
      p: [
        "Low specificity means the asset has many valuable alternative uses. A standard machine that can produce a component for any customer is the example. The supplier can switch buyers, the buyer can switch suppliers, and neither is trapped.",
        "High specificity means few valuable alternative uses. A machine tooled to produce the body panel for one car model is the example. Once installed, it can make that panel and little else, so the supplier depends on that buyer and the buyer depends on that supplier.",
        "The mechanism is a chain. As specificity rises, the investment becomes less useful to anyone else, so alternatives fall. Fewer alternatives mean higher switching costs. Higher switching costs mean mutual dependence. Mutual dependence means the relationship, not the product, becomes the thing being governed.",
        "Williamson calls this the fundamental transformation (the lecture sometimes says 'important transformation'). At low specificity the transaction is competitive before the investment is made. After the investment, the same two parties face each other without substitutes, and the transaction has become bilateral. Nothing about the product changed. The investment changed the market structure of the relationship.",
        "The Samsung and Apple case gives a real instance. A display panel made as a general product can go into any device, which is low specificity. A panel engineered specifically for the iPhone is transaction-specific, and the professor put the investment at roughly ten million dollars. Once the money is sunk, the price has to be renegotiated, and the party that did not sink it has the stronger position."
      ]
    },
    {
      h: "The two gaps and the switching point",
      p: [
        "ΔC is internal production cost minus market production cost. In Williamson's model it is always positive: the market is always the cheaper producer. A market supplier aggregates demand from several buyers, which gives it larger output, which spreads fixed costs, which lowers unit cost. As specificity rises, the supplier can no longer aggregate demand from many customers, so ΔC shrinks toward zero. It never crosses it.",
        "ΔG is internal governance cost minus market governance cost, and unlike ΔC it can turn negative. At low specificity the market governs a standard transaction cheaply. At high specificity, market contracting becomes expensive: long contracts, monitoring, renegotiation, and hold-up risk. Internal organisation then wins through three advantages: common ownership and authority, better information, and internal dispute resolution.",
        "Integrate when the governance saving exceeds the production premium, that is, when ΔC plus ΔG is below zero. On Figure 2, ΔC declines but stays positive, ΔG declines and crosses zero, and their sum crosses zero at the switching point Â.",
        "A worked example: the market sells a component for 100 while internal production costs 112, so ΔC is plus 12. At low specificity, market governance costs 5 and internal governance 12, so ΔG is plus 7 and the total is plus 19: buy. At high specificity, internal production still costs 112, but market governance rises to 30 through complexity, monitoring and hold-up risk, while internal governance stays at 12, so ΔG is minus 18 and the total is minus 6: make."
      ]
    },
    {
      h: "Hybrids, GM and Fisher Body, and the comparison",
      p: [
        "Between market and hierarchy sit hybrids: alliances, joint ventures and long-term contracts. They buy some of the control of ownership without paying for the whole asset. The GM and Fisher Body case maps onto the model step by step. Body production required assets designed specifically for GM's models, so specificity was high and the parties were bilaterally dependent. Bringing Fisher Body under common ownership replaced negotiation with direction. Forward integration into distribution is the same argument with a distributor-specific asset.",
        "Contract law is the third leg of the stool, alongside economics and organisation theory. Classic contract law governs discrete transactions. Neoclassical contract law governs longer relationships where terms cannot be complete, so the contract is a framework for renegotiation. Forbearance is the internal version: disputes are settled by authority rather than courts.",
        "The three-theory comparison is examinable. TCE is economics-based, explains efficiency, uses the transaction as its unit and is micro-level. RDT is sociology-based, explains survival and autonomy, uses the inter-organisational dyad and is dyadic. Institutional theory is sociology-based, explains legitimacy, uses the organisational field and is macro. In TCE the firm is the outcome of a series of make-or-buy decisions; in RDT it is a bundle of dependence relationships; in institutional theory it is one element embedded in an institutional environment."
      ]
    }
  ],
  terms: [
    ["Transaction cost", "The cost of writing, monitoring, enforcing and adapting a contract."],
    ["Asset specificity", "The value of an investment that is lost outside a particular relationship."],
    ["Fundamental transformation", "A competitive relationship becoming bilateral once a specific investment is sunk."],
    ["ΔC", "Internal production cost minus market production cost. Always positive, declining toward zero."],
    ["ΔG", "Internal governance cost minus market governance cost. Can turn negative."],
    ["Hybrid governance", "Alliances, joint ventures or long-term contracts between market and hierarchy."],
    ["Opportunism", "Self-interest seeking with guile."],
    ["Hold-up", "Exploiting the other party's sunk investment after the relationship is locked in."]
  ],
  hook: "Attributes of a transaction: uncertainty, frequency, asset specificity. Specificity is the pivot because it drives the fundamental transformation and moves ΔG. Say that, then unpack it.",
  quiz: [
    {
      type: "mcq",
      q: "Which attribute is the pivot of transaction cost economics?",
      opts: ["Uncertainty", "Frequency", "Asset specificity", "Price"],
      a: 2,
      why: "Specificity moves the model. Uncertainty and frequency shift the curves, but specificity drives the fundamental transformation."
    },
    {
      type: "mcq",
      q: "Why is ΔC always positive in Williamson's model?",
      opts: ["Internal production is always cheaper", "The market aggregates demand and spreads fixed costs", "Contracts are always incomplete", "Governance costs are negative"],
      a: 1,
      why: "The market supplier serves several buyers, gets larger output, and spreads fixed costs. Integration never wins on production cost alone."
    },
    {
      type: "mcq",
      q: "A firm should integrate when...",
      opts: ["ΔC is negative", "the governance saving exceeds the production premium", "uncertainty is zero", "frequency is low"],
      a: 1,
      why: "Integrate when ΔC plus ΔG is below zero. The market keeps a production advantage, so integration must win on governance."
    },
    {
      type: "short",
      q: "What are the important attributes of a transaction, and why does specificity decide the governance choice?",
      model: "Uncertainty, frequency and asset specificity. Specificity is the pivot because it triggers the fundamental transformation: once a specific investment is sunk, the number of alternative partners falls, switching costs rise, and a competitive transaction becomes bilateral. That raises the market's governance cost, so ΔG can turn negative, while ΔC stays positive but shrinks. Integration becomes efficient when the governance saving exceeds the production premium, that is, when ΔC plus ΔG is below zero."
    }
  ]
}
);
