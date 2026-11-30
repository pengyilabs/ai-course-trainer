/* Teaching content, part B: modules 6 to 10. */
window.MODULES = window.MODULES || [];
window.MODULES.push(
{
  id: "institutional",
  num: 6,
  title: "Institutional theory",
  subtitle: "Legitimacy, isomorphism, decoupling, and optimal distinctiveness",
  short: "Institutional theory",
  weight: "High",
  idea: "Legitimacy is a survival condition, not a decoration. Organisations adopt structures that are legitimate in their field, even when those structures do not improve efficiency.",
  sections: [
    {
      h: "Legitimacy is a survival condition",
      p: [
        "Institutional theory starts from a different motive than efficiency. Organisations adopt structures, practices and procedures because the institutional environment treats them as proper, and propriety buys survival.",
        "His example is the university, and he uses his own setting deliberately. Why does a university have degree requirements, credit hours, a course catalogue, attendance rules, examinations and a graduation ceremony? Some of these plausibly improve learning. Most exist because any organisation that wants to be recognised as a university must look like one.",
        "This is not an accusation of hypocrisy. Think about what a degree is worth. It is worth something because an employer, a licensing body or another university accepts it. That acceptance is produced by the school being recognisable as the kind of organisation that grants degrees. A hospital that loses its accreditation does not become a worse hospital overnight, but it loses the right to be paid."
      ]
    },
    {
      h: "Formal structure as myth and ceremony",
      p: [
        "Meyer and Rowan (1977) argue that formal structure is often adopted as myth and ceremony. The structure signals to external audiences that the organisation is a proper member of its category. It need not be the structure that actually produces the work.",
        "That is why organisations in a field come to resemble each other even when the resemblance has no demonstrable efficiency payoff. The market is not the only audience. Regulators, accreditors, donors and customers who need to recognise what you are all reward conformity, and a firm that is efficient but unrecognisable can still fail."
      ]
    },
    {
      h: "Three isomorphisms",
      p: [
        "Isomorphism is the process by which organisations in a field become alike. DiMaggio and Powell (1983) give three sources, and each has a different trigger.",
        "Coercive isomorphism comes from organisations on which the focal organisation depends: regulators, funders, parent bodies. A ministry requires a safety office, so every factory in the sector acquires one. Mimetic isomorphism comes from uncertainty: when it is unclear what works, organisations copy the most successful or most prestigious peer, which is why management fashions move through a field like a rumour. Normative isomorphism comes from professionalisation: managers and professionals are trained in shared programmes and carry the same standards of what a proper organisation looks like."
      ]
    },
    {
      h: "Decoupling and loose coupling",
      p: [
        "Decoupling is the separation of formal structure from actual practice. The formal structure is adopted for legitimacy, and the technical core where the work happens can run as before. A university can publish learning outcomes and still lecture to two hundred students. A factory can install a quality-management system, pass the audit, and run production the way it always did.",
        "The professor calls this a survival strategy, not hypocrisy. An organisation facing two demands that cannot both be met, be legitimate and be efficient, can satisfy both by keeping them in different compartments. The certificate goes to the auditor, the work goes to the customer.",
        "Loose coupling is the softer version. The parts are connected, but not tightly enough for a change in one to propagate deterministically to the others. A new strategy announced at headquarters may reach the sales office as a slogan and the factory as nothing at all. That looks like failed implementation, and it also acts as a buffer. If every fashion reached the technical core, the organisation would shake itself apart every two years."
      ]
    },
    {
      h: "Optimal distinctiveness",
      p: [
        "If legitimacy were all that mattered, every organisation in a field would be identical, which is plainly not the case. Optimal distinctiveness addresses the tension. Audiences reward a balance: an organisation that is too similar gives the audience no reason to choose it, and one that is too different is not recognised as a legitimate member of the category at all.",
        "The everyday version is the coffee shop. A shop that looks exactly like every other coffee shop has no reason to exist. A shop that does not look like a coffee shop at all, with no counter, no menu, no cups, is not recognised as one, and customers walk past. What works is a recognisable coffee shop with one thing that is clearly its own.",
        "The 2017 Strategic Management Journal paper he cited makes the point for research as much as strategy: the interesting cases are rarely the most conformist or the most deviant. They are the ones managing the balance."
      ]
    },
    {
      h: "Limits and the comparison",
      p: [
        "The theory is weaker on who has the power to define legitimacy, and it can underplay material interests. Decoupling is also unstable when audiences audit, because the gap between certificate and work becomes visible.",
        "In the three-theory comparison, institutional theory is the macro, field-level, legitimacy-seeking lens. RDT is dyadic and power-based. TCE is micro and efficiency-based. The one-line summary: institutional theory explains why organisations look alike, resource dependence explains why they behave strategically toward each other, and transaction cost economics explains where the boundary of the firm falls."
      ]
    }
  ],
  terms: [
    ["Legitimacy", "The assumption that an organisation's actions are desirable and appropriate within a field."],
    ["Isomorphism", "The process by which organisations in a field become alike."],
    ["Coercive isomorphism", "Conformity from regulation or dependence on a powerful actor."],
    ["Mimetic isomorphism", "Copying prestigious peers under uncertainty."],
    ["Normative isomorphism", "Conformity from professional training and shared standards."],
    ["Decoupling", "Separating formal structure from actual practice."],
    ["Loose coupling", "Parts connected, but not tightly enough for changes to propagate deterministically."],
    ["Optimal distinctiveness", "Balancing conformity and differentiation so audiences accept you and still choose you."]
  ],
  hook: "'In which theory do we talk about coupling?' Institutional theory, Meyer and Rowan (1977). Define decoupling and say why formal structure separates from practice. That exact question was read out in class.",
  quiz: [
    {
      type: "mcq",
      q: "Decoupling means...",
      opts: ["separating formal structure from actual practice", "breaking a firm into divisions", "reducing dependence on suppliers", "choosing a market niche"],
      a: 0,
      why: "The certificate and the work are allowed to live apart. The organisation adopts a legitimate structure while daily work continues unchanged."
    },
    {
      type: "mcq",
      q: "Which isomorphism comes mainly from uncertainty?",
      opts: ["Coercive", "Mimetic", "Normative", "Competitive"],
      a: 1,
      why: "When it is unclear what works, organisations copy the most successful or prestigious peer."
    },
    {
      type: "mcq",
      q: "Institutional theory's central outcome variable is...",
      opts: ["efficiency", "legitimacy and survival", "autonomy", "profit"],
      a: 1,
      why: "Legitimacy is a survival condition. Efficiency is the TCE outcome; autonomy is RDT's."
    },
    {
      type: "short",
      q: "Define isomorphism and name its three mechanisms with their source.",
      model: "Isomorphism is the process by which organisations in a field become alike. Coercive isomorphism comes from regulation or dependence on a powerful actor, so a ministry requires a safety office and every factory acquires one. Mimetic isomorphism comes from uncertainty, so firms copy prestigious peers and management fashions spread. Normative isomorphism comes from professionalisation, shared training and associations, which is why an MBA manager installs the dashboard a proper manager is expected to have."
    }
  ]
},
{
  id: "behavioral",
  num: 7,
  title: "Behavioral theory and escalation",
  subtitle: "Coalitions, satisficing, problemistic search, and why firms persist with failure",
  short: "Behavioral theory",
  weight: "High",
  idea: "The firm is a coalition of subunits with conflicting goals, so it cannot maximise one objective. It satisfies, sequences attention, avoids uncertainty, searches locally, and sometimes escalates its commitment to a failing course.",
  sections: [
    {
      h: "The firm is a coalition",
      p: [
        "Cyert and March challenge the economic picture of the firm as a unitary actor maximising profit. An organisation is a coalition of participants: departments, managers, employees, shareholders, suppliers, customers, sometimes regulators or the media. Each has its own goals, and the goals are only partly compatible.",
        "There is therefore no single maximand. Goals are the outcome of a political process, and they change when participants enter or leave. His example: a manager whose goal was market share is replaced by one whose goal is profit, and the objective function changes without anything changing in the environment.",
        "The football case makes it concrete. A star player wants to play every match. The coach wants to choose on form and tactics. The club can sell the player, let the coach go, or accommodate both. The third option is what happened. None of the three maximises anything. Conflict inside a coalition is not resolved, it is contained."
      ]
    },
    {
      h: "Quasi-resolution of conflict",
      p: [
        "The first relational concept has three mechanisms working together. Local rationality: each department reasons rationally about its own goal, so production optimises cost, sales optimises revenue, finance optimises cash. Their goals are not wrong, they are local.",
        "Acceptable-level decision rules: because the goals cannot all be maximised, the organisation looks for an outcome that clears each subunit's minimum rather than an optimum for any one of them.",
        "Sequential attention: the organisation attends to one goal at a time, in order, and the order shifts as problems arise. This is why a firm can spend a year cutting costs and then, after a quality crisis, spend the next year on quality. It did not change its mind about the trade-off. Attention moved."
      ]
    },
    {
      h: "Uncertainty avoidance",
      p: [
        "Risk describes a situation where you know the probability distribution of outcomes even if you do not know the outcome. His attendance gamble: eleven sessions, roll taken twice at random, so skipping one gives a 2 in 11 chance of being caught, about 18 per cent. You know the distribution, so the decision is about how much risk to accept.",
        "Uncertainty is different: the distribution itself is unknown. A new virus whose transmission route is not understood, or a digital transformation whose success depends on which executives remain. You cannot assign probabilities because you do not know the state space.",
        "Organisations will usually take risk, because without risk there is no business. They are less willing to operate under high uncertainty, because the probability of eventual failure cannot be bounded. So they convert uncertainty into risk or avoid it.",
        "Cyert and March give mechanisms. Shorten the feedback cycle: monthly reporting, quarterly targets, staged investment, two-week releases. Negotiate the environment: long-term contracts, alliances, lobbying. Buffer: inventory, reserve capacity, slack. The cost is short-termism. If a professor is evaluated every year on papers published, the rational response is one or two papers a year, which selects against the five-year project. His line: one hundred bad papers do not sum up to one good paper."
      ]
    },
    {
      h: "Problemistic search and learning",
      p: [
        "Problemistic search has three properties. It is motivated: triggered by a problem, normally performance below the aspiration level. A comfortable firm does not search. It is simple-minded: it begins near the current solution rather than scanning the whole space. It is biased: what managers look for depends on their training and experience.",
        "His running example was a rejected paper. The first response is not to rethink the research programme but to submit the same paper, or a slightly modified one, to another journal. Only after repeated failure does search move further away. The sequence predicts escalation: local search keeps the organisation in a failing neighbourhood until accumulated failure forces distant search.",
        "Learning is three rules. Goals adapt after performance. Attention rules adapt, so the organisation attends to goals it can see itself reaching. Search rules adapt, so a search that worked is repeated and one that failed is eventually abandoned. The aspiration level is a blend of the industry average and the organisation's own past performance, weighted toward recent experience."
      ]
    },
    {
      h: "Escalation of commitment",
      p: [
        "Escalation is the tendency to persist in, and even increase commitment to, a failing course of action after negative feedback. The three psychological drivers are self-justification, biased information processing, and the pressure for consistency.",
        "Self-justification: admitting failure threatens one's competence and self-image, so the decision-maker justifies the earlier decision by investing more. Biased information processing: negative feedback is discounted or reinterpreted. Consistency: personal, social and organisational norms favour staying the course.",
        "Staw's model adds routes to commitment. Responsibility for negative consequences plus demands for competence create a motivation to justify previous decisions. That motivation feeds retrospective rationality (reinterpreting past decisions as correct), norms for consistency, and prospective rationality (the perceived probability and value of future outcomes). When the causes of the setback look temporary and resources still look efficacious, staying in feels genuinely rational.",
        "Expo 86 is the canonical case. When British Columbia proposed the fair in 1978, the projected cost was 78 million dollars with a worst-case deficit of 6 million. It grew into a 1.5 billion dollar project with a projected deficit of 311 million, and there was no backing down. Ross and Staw (1986) show why: determinants change over time. Phase one is project economics. Phase two is psychological and social forces. Phase three adds organizational and political entrenchment, so the project survives even when everyone can see the economics are hopeless."
      ]
    },
    {
      h: "Escalation versus BTOF",
      p: [
        "The two theories make contrasting predictions after poor performance. BTOF says performance below the aspiration level triggers problemistic search, so the firm looks for alternatives and adjusts strategy. Escalation theory says negative feedback can increase commitment to the existing course, because decision-makers justify previous investments and avoid admitting failure.",
        "The reconciliation is conditional, and this is the exam-style move. Ask whether the decision-maker is personally responsible for the failure, because self-justification needs responsibility. Ask whether the decision is reversible. Ask whether the shortfall is far below or only near the aspiration level. Ask which level dominates at that point in time: individual psychology early, organisational and political entrenchment later, as the temporal model shows."
      ]
    }
  ],
  terms: [
    ["Coalition", "The subunits and stakeholders that make up the firm, with partly conflicting goals."],
    ["Quasi-resolution of conflict", "Local rationality, acceptable-level decision rules, and sequential attention."],
    ["Sequential attention", "Attending to one goal at a time, with the order shifting as problems arise."],
    ["Uncertainty avoidance", "Shortening feedback, negotiating the environment, or buffering so prediction matters less."],
    ["Problemistic search", "Search triggered by underperformance, local to the current solution and biased by experience."],
    ["Aspiration level", "A blend of industry average and own past performance that defines success."],
    ["Escalation of commitment", "Persisting with, or increasing, investment in a failing course of action."],
    ["Self-justification", "Defending earlier decisions by committing further, to protect competence and self-image."]
  ],
  hook: "The exam may ask you to reconcile two theories with opposite predictions, in the style of BTOF versus escalation. Learn the conditions that decide which one wins, not just the two definitions.",
  quiz: [
    {
      type: "mcq",
      q: "According to BTOF, performance below the aspiration level triggers...",
      opts: ["problemistic search", "higher dividends", "automatic exit", "mimetic isomorphism"],
      a: 0,
      why: "Underperformance motivates search, which starts near the current solution and is biased by experience."
    },
    {
      type: "mcq",
      q: "Which is the first psychological driver of escalation of commitment?",
      opts: ["Self-justification", "Market power", "Asset specificity", "Legitimacy"],
      a: 0,
      why: "Admitting failure threatens competence and self-image, so the decision-maker justifies the earlier decision by investing more."
    },
    {
      type: "mcq",
      q: "Risk differs from uncertainty because risk...",
      opts: ["has a known probability distribution", "cannot be measured", "only exists in markets", "always leads to escalation"],
      a: 0,
      why: "With risk you know the distribution. With uncertainty the distribution itself is unknown, so you cannot assign probabilities."
    },
    {
      type: "short",
      q: "Contrast BTOF and escalation of commitment on what firms do after poor performance, and reconcile them.",
      model: "BTOF predicts problemistic search: performance below the aspiration level triggers a search for alternatives, starting locally and biased by experience. Escalation theory predicts the opposite: negative feedback can increase commitment, because self-justification, biased information processing and consistency norms push the decision-maker to persist. They can be reconciled by conditions. Escalation is more likely when the decision-maker is personally responsible, the decision is hard to reverse, the shortfall is severe, and psychological or political entrenchment dominates. Problemistic search is more likely when responsibility is diffuse, the decision is reversible, and the shortfall is near the aspiration level."
    }
  ]
},
{
  id: "echelons",
  num: 8,
  title: "Upper echelons theory",
  subtitle: "The top team's backgrounds as a filter on what the firm notices",
  short: "Upper echelons",
  weight: "High",
  idea: "Organisational outcomes are partially predicted by the backgrounds of top managers, because those backgrounds filter what executives notice, interpret and choose.",
  sections: [
    {
      h: "The claim, and the word partially",
      p: [
        "Hambrick and Mason (1984) reacted against views that treat organisations as swept along by environment-level forces with managers having little room to matter. Their claim: organisational outcomes, strategic choices and performance, are partially predicted by the background characteristics of top managers.",
        "The word partially carries the weight. The claim is not that leaders alone determine outcomes. It is that when you hold the environment constant, who sits at the top shifts what the firm notices and chooses.",
        "The idea began with an observation. Hambrick, then a first-year PhD student, read a Fortune feature that profiled CEOs alongside their firms' performance, and asked why a business magazine would think CEO backgrounds were worth reporting. That question became the paper."
      ]
    },
    {
      h: "The filter pipeline",
      p: [
        "The mechanism is what makes this a theory rather than a correlation. Observable characteristics stand in for unobservable cognitive base and values. Those filters shape how executives see the environment, the filtered view drives strategic choice, and strategic choice drives performance.",
        "The pipeline has four stages. Limited field of vision: of all the stimuli reaching an executive, only some are visible. His example: a Chinese CEO with no foreign-language background faces 100 pieces of information, 30 of them in French, so those 30 are simply not in the field of vision, leaving 70. Selective perception: among the visible items, attention goes to some and not others. Interpretation: the same item means different things to different people, so a US-China technology conflict is bad news for a Chinese firm and an opportunity for a firm in Singapore. Then the interpreted information reaches strategic choice, where it can still be rejected.",
        "This is bounded rationality all the way down. Filtering is not a bias to be corrected. It is the only way decisions get made."
      ]
    },
    {
      h: "The team, not the hero",
      p: [
        "The paper shifts the unit of analysis from the chief executive to the top management team. The CEO shares tasks and power with other executives, so a model containing only the CEO misses the composition effect. A CEO without a production background may still move the firm toward production if the team around him is production-oriented.",
        "The board is a separate layer. Ownership and management are distinct: shareholders, often represented by the board, appoint and can replace professional managers, while the TMT runs the firm. Jack Welch lasted about two decades at GE because removing a CEO with that much accumulated power and firm-specific knowledge is costly. Manchester United changes managers almost every year when performance falls, and the owner, not the manager, makes that call."
      ]
    },
    {
      h: "Proxies, and why they are noisy",
      p: [
        "Cognitive base and values are not directly observable, and no board runs a psychological test on a CEO candidate. So the theory uses observable proxies: age, functional track, other career experiences, education, socioeconomic roots, and group characteristics of the team. Each is a noisy indicator, and the authors acknowledge the noise.",
        "The defence is practical: these variables are available in archival data, can be coded consistently across firms, and correlate with the underlying dispositions. Younger CEOs tend to be more flexible and willing to take bets, older CEOs more conservative, but that is a tendency, not a law.",
        "The methodological consequence: do not treat one demographic variable as the construct itself. Ask which characteristic is theoretically linked to the specific decision, then interpret the coefficient as a proxy effect."
      ]
    },
    {
      h: "The moderators",
      p: [
        "The 1984 paper proposed the mechanism. The 2007 update adds the conditions under which it should be stronger or weaker, and these are the most useful part for designing a study.",
        "Managerial discretion: a CEO whose board requires justification for every decision, or who operates in a heavily regulated industry, has little discretion, so their characteristics matter less. Executive job demands: when a CEO must make many decisions under time pressure, filtering becomes more necessary. TMT power distribution: a powerful CEO's characteristics should dominate; a balanced team's composition should matter more. TMT behavioural integration: a cohesive team translates characteristics into action more determinately than a factional one. Environmental uncertainty is a fifth condition: the less stable the environment, the more the filter matters.",
        "These are moderators, not controls. A control absorbs variance. A moderator changes the slope you are trying to explain."
      ]
    },
    {
      h: "Is it really a theory?",
      p: [
        "Near the end he asked the question most classes avoid. His answer was candid. Most scholars treat upper echelons as a framework rather than a theory, because its constructs are fuzzy. There are countless X variables, age, gender, education, functional background, tenure, and countless Y variables, innovation, internationalisation, diversification, acquisitions.",
        "What saves it is that the mechanism is clear, information filtering under bounded rationality, and the boundary conditions are explicit. That combination is what a reviewer can evaluate. His lesson: an association is not a theory. Saying that CEO characteristics correlate with strategic action is not interesting. Explaining why, through a named mechanism, and when, through boundary conditions, is."
      ]
    }
  ],
  terms: [
    ["Upper echelons", "The top team's characteristics as filters on organisational choice and performance."],
    ["Top management team", "The small group of senior executives who share strategic decision rights with the CEO."],
    ["Cognitive base and values", "The unobservable dispositions that proxies such as age and education stand in for."],
    ["Limited field of vision", "The subset of stimuli an executive can even see."],
    ["Selective perception", "Attending to some visible signals and not others."],
    ["Managerial discretion", "How much freedom an executive actually has to act on their preferences."],
    ["Executive job demands", "The number and pressure of decisions a top manager must handle."],
    ["Behavioural integration", "How cohesive and cooperative the top team is."]
  ],
  hook: "The comparison he read out: ABV versus upper echelons. Prepare the shared question, the two answers, and the difference that matters. Upper echelons puts the filter in the team's backgrounds.",
  quiz: [
    {
      type: "mcq",
      q: "The mechanism in upper echelons theory is...",
      opts: ["information filtering under bounded rationality", "resource dependence", "asset specificity", "mimetic isomorphism"],
      a: 0,
      why: "Backgrounds proxy for cognitive base and values, which filter what executives see, how they interpret it, and what they choose."
    },
    {
      type: "mcq",
      q: "The word 'partially' in the claim means...",
      opts: ["the effect is small and unimportant", "environment and other factors also matter", "only CEOs matter", "the theory cannot be tested"],
      a: 1,
      why: "Outcomes are partially predicted by top managers. The theory does not claim leaders alone determine outcomes."
    },
    {
      type: "mcq",
      q: "Which of these is a moderator in the 2007 update?",
      opts: ["Managerial discretion", "Firm age", "Industry sales", "Number of employees"],
      a: 0,
      why: "Discretion, job demands, power distribution, behavioural integration and environmental uncertainty change the strength of the filter effect."
    },
    {
      type: "short",
      q: "Compare the attention-based view and upper echelons theory on how top managers cope with limited information-processing capacity, and on what each assumes about rationality.",
      model: "Both begin from limited information-processing capacity and both explain why firms in the same market differ. Upper echelons puts the filter in the top team's backgrounds: age, tenure, functional track and education proxy for cognitive base and values, so who executives are shapes what they see and choose, and the effect is partial. The attention-based view puts the filter in structure: attention is noticing, encoding, interpreting and focusing, and attention structures distribute issues across positions, so what reaches the top is an organisational product. On rationality, upper echelons assumes bounded rationality and uses demographics as a proxy. The attention-based view assumes situated attention, where rationality is local to the issues being attended to. The difference that matters: upper echelons is a theory of executive characteristics, the attention-based view is a theory of organisational attention."
    }
  ]
},
{
  id: "abv",
  num: 9,
  title: "Attention-based view",
  subtitle: "What a firm notices decides what it does",
  short: "Attention-based view",
  weight: "High",
  idea: "Attention is a scarce weighting budget. The firm's rules, players, positions and resources decide which issues and answers reach which decision-maker, so two firms facing the same market can see different things.",
  sections: [
    {
      h: "Information is abundant, attention is scarce",
      p: [
        "In a world of abundant information, the binding constraint is the capacity to process it. Attention is the name for that capacity. The class made the idea concrete with the technology everyone had heard of: modern AI.",
        "The reference is the 2017 paper Attention Is All You Need. Older sequence models read a sentence token by token and carried a hidden state forward, which makes long-range dependencies expensive. The Transformer compares every token with every other token and learns a set of weights saying how much each should attend to each other. The weights are computed from the content, which is how a model resolves which noun 'it' refers to.",
        "The management analogy is precise. A firm faces more issues and answers than it can process. So it builds structures that select: reports, meetings, committees, annual-report templates, hierarchy. Those structures do for the firm what attention weights do for the model. The trap is to read attention as effort or motivation. It is a limited weighting budget. Spending it on one set of issues is exactly what prevents spending it on another."
      ]
    },
    {
      h: "Ocasio's definition",
      p: [
        "Ocasio (1997) defines attention as the noticing, encoding, interpreting, and focusing of time and effort by organisational decision-makers on issues and answers.",
        "The four verbs each do work. Noticing means the issue has to enter the perceptual field at all. Encoding means it has to be categorised in a way the firm can use. Interpreting means it has to be given meaning. Focusing time and effort means the firm has to spend real resources on it. An issue that is noticed but never encoded is not attended to in Ocasio's sense. Neither is an issue that is discussed but never resourced.",
        "Issues are the categories for making sense of the environment: problems, opportunities and threats. Answers are the repertoire of possible actions: proposals, routines, projects, programs and procedures. This is why the theory can explain inertia. A firm may notice a change but have no answer category available, so nothing happens."
      ]
    },
    {
      h: "Three principles",
      p: [
        "Focus of attention: decision-makers' focus is a consequence of the firm's rules, resources and social relations. The firm does not scan the environment evenly. A firm with a customer-quality dashboard will see quality problems that a firm without one literally has no issue for.",
        "Situated attention: attention is situated in the activity and channel in which the decision-maker is embedded. The same executive attends to numbers in a budget meeting, to people and equipment on a plant tour, and to legitimacy and policy in a government meeting. The setting supplies the issue set.",
        "Structural distribution of attention: the firm's rules, resources and social relations generate and distribute issues and answers across positions. Some issues are available only locally; others are aggregated upward. Position therefore predicts what a person can notice, independently of individual ability."
      ]
    },
    {
      h: "The model as a loop",
      p: [
        "The causal chain runs from attention structures to procedural and communication channels, then to the issues and answers available to decision-makers, then to the focus of attention, then to organisational moves.",
        "Attention structures have four dimensions, best remembered as four questions. Rules of the game: what counts as a legitimate issue, and who must be consulted? Players: who can change the rules? Structural positions: where in the hierarchy and network does a person sit, and which channels feed them? Resources: how much time, money, staff and information can that position spend before it must drop an issue?",
        "Channels are the concrete carriers. A monthly business review, an annual report, a quality committee, a customer escalation call, an informal hallway conversation: each has a format, a participant list and a cadence. The format is the filter. An annual report that requires an ESG section makes environmental issues visible to the top. A report that asks only for sales and cost makes them invisible even if they are material.",
        "Read the arrows as a loop. A move is not only an output. A failed acquisition changes the rules, the players, the positions and the resources, and those changes alter what the firm notices next. That feedback is why attention structures are path-dependent: today's structure is yesterday's move."
      ]
    },
    {
      h: "What it explains, and the comparison",
      p: [
        "ABV is a theory of adaptation, heterogeneity and inertia. Firms adapt to the environment as represented in their issues and answers, not to the objective environment. Two firms with the same resources and market can behave differently because their attention structures distribute issues differently. Early attention choices become structural commitments, which explains both why firms learn and why they get stuck.",
        "The practical implication is uncomfortable but useful. If attention is structurally distributed, telling managers to pay more attention is weak advice. The leverage is in the structure: which issues get a template, which meetings exist, who sits on them, and what resources back them. Change the channel and attention follows.",
        "Against upper echelons, the difference is where the filter sits. Upper echelons puts it in the top team's backgrounds and assumes bounded rationality, using demographics as a proxy. ABV puts it in structure and assumes situated attention, where rationality is local to the issues a decision-maker is attending to. Upper echelons is a theory of executive characteristics. ABV is a theory of organisational attention."
      ]
    }
  ],
  terms: [
    ["Attention", "The noticing, encoding, interpreting, and focusing of time and effort on issues and answers (Ocasio 1997)."],
    ["Issues", "The categories a firm uses to make sense of the environment: problems, opportunities, threats."],
    ["Answers", "The repertoire of actions the firm can imagine: proposals, routines, projects, programs."],
    ["Attention structures", "Rules, players, positions and resources that distribute attention."],
    ["Procedural and communication channels", "Meetings, reports and committees that carry issues to positions."],
    ["Situated attention", "Attention shaped by the activity and channel a decision-maker is in."],
    ["Structural distribution", "Issues and answers distributed across positions by the organisation's structure."],
    ["Path dependence", "Early attention choices become structural commitments that constrain later attention."]
  ],
  hook: "Define attention with the four verbs, then explain structural distribution. That is most of the easy mark. The ABV versus upper echelons comparison is the one he actually read out.",
  quiz: [
    {
      type: "mcq",
      q: "Ocasio's four verbs for attention are noticing, encoding, interpreting, and...",
      opts: ["focusing time and effort", "maximising utility", "buffering uncertainty", "decoupling structure"],
      a: 0,
      why: "Attention is noticing, encoding, interpreting, and focusing time and effort on issues and answers."
    },
    {
      type: "mcq",
      q: "Which of these is an attention structure?",
      opts: ["Rules, players, positions and resources", "Price and quantity", "Asset specificity", "Legitimacy"],
      a: 0,
      why: "Attention structures are the rules of the game, the players, structural positions and resources that distribute attention."
    },
    {
      type: "mcq",
      q: "Compared with upper echelons, ABV locates the filter in...",
      opts: ["organisational structure", "executive demographics", "industry regulation", "resource slack"],
      a: 0,
      why: "Upper echelons uses top-team backgrounds as the filter. ABV uses attention structures and channels."
    },
    {
      type: "short",
      q: "Define attention with the four verbs and explain the structural distribution of attention.",
      model: "Attention is the noticing, encoding, interpreting, and focusing of time and effort by decision-makers on issues and answers. Noticing is whether an issue enters the perceptual field, encoding is categorising it, interpreting is giving it meaning, and focusing time and effort is resourcing it. Structural distribution means the firm's rules, players, positions and resources decide which issues and answers reach which decision-maker. Some issues stay local, others are aggregated upward, so position predicts what a person can notice independently of ability. That is why two firms in the same market can see different worlds."
    }
  ]
},
{
  id: "goals",
  num: 10,
  title: "Goal setting theory",
  subtitle: "Four mechanisms, three moderators, and the dark side",
  short: "Goal setting",
  weight: "High",
  idea: "Specific and difficult goals raise performance relative to vague or easy goals, through four mechanisms, under three moderators. On complex tasks the gain shifts to strategy and gets smaller, and goals can backfire.",
  sections: [
    {
      h: "The claim",
      p: [
        "Locke and Latham spent more than thirty years building this theory, and it has the strongest empirical record of any individual-level theory in the course. The claim is narrow and practical: specific and difficult goals produce higher performance than vague goals such as 'do your best', as long as the person is committed, receives feedback, and has the ability and strategies the task requires.",
        "A vague instruction leaves each person to set an implicit standard, and that standard is usually low. Their line in the paper: when people are asked to do their best, they do not do so, because a do-your-best goal has no external referent."
      ]
    },
    {
      h: "Specificity and difficulty are different",
      p: [
        "A specific goal states a clear target: a quantity, a deadline, a standard. Specificity removes ambiguity about what is to be attained. It does not by itself produce high performance, because specific goals vary in difficulty. What it does is reduce variation in performance.",
        "Difficulty is the level of performance required relative to ability. Within the range of attainable goals, higher difficulty produces higher performance because more effort, persistence and strategy search are mobilised. The relationship is not unlimited. Goals beyond a person's capacity stop functioning as motivators.",
        "The two must be matched. Difficulty without specificity produces effort without direction. Specificity without difficulty produces a clear target that is too easy."
      ]
    },
    {
      h: "The four mechanisms",
      p: [
        "Direction and choice: a goal tells you which activities matter and which to ignore. The driving-task study is the clean illustration. Learners who got feedback on one specific skill improved on that skill, while those who got only general feedback did not know which behaviour to change.",
        "Effort: people given a specific and challenging target invest more energy than people told to do their best, and the extra effort shows up in the outcome, not only in self-report.",
        "Persistence: with a clear target and a deadline, people keep working when the task becomes tedious or progress is slow. Without a target, effort is episodic. A report with a thirty-day deadline keeps moving because of the deadline, not because the work is interesting.",
        "Strategy: the most interesting mechanism, because it changes behaviour qualitatively. When the goal is to win against friends, players do not just try harder with the same routine. They look up builds, watch tutorials and invent tactics. The performance gain comes from the method, not from raw effort."
      ]
    },
    {
      h: "The three moderators",
      p: [
        "Goal commitment determines whether the goal is adopted at all. It has two sources. Goal importance: a goal that matters, or that is made public, is pursued more seriously. A manager who assigns a challenging task in front of the management team raises the cost of abandoning it. Self-efficacy: the belief that one can do it. A difficult goal given to someone who believes they lack the ability is demotivating.",
        "Feedback tells the person whether current effort is closing the gap. Without it, a difficult goal cannot be calibrated, because the person does not know whether to increase effort or change strategy. Goals plus feedback outperform goals alone.",
        "Task complexity changes the mechanism rather than merely its strength. On a simple task, more effort and persistence translate almost directly into performance. On a complex task, the constraint is the availability of an adequate strategy, so the gain from a difficult goal is smaller and slower. Complex is not the same as difficult: complexity is about the number of elements, their interdependence and unpredictability; difficulty is about the level of performance required.",
        "On complex tasks, a specific challenging learning goal, such as discovering a stated number of strategies, can work better than a performance goal. Earley, Connolly and Ekegren found that urging people to do their best sometimes generated better strategies than a specific difficult performance goal, because the performance goal made them scramble unsystematically."
      ]
    },
    {
      h: "The dark side",
      p: [
        "Too specific goals produce narrow goals, too many goals, and inappropriate time horizons. Too challenging goals produce excessive risk taking, unethical behaviour, and dissatisfaction with the psychological consequences of goal failure. Goal setting can also inhibit learning, create a culture of competition, damage collaboration, and crowd out intrinsic motivation.",
        "Ordóñez, Schweitzer, Galinsky and Bazerman (2009), 'Goals Gone Wild', is the standard reference. The mechanism is not that goals are bad. It is that a very specific and very challenging target makes unethical shortcuts rational for the person under pressure, and that what gets measured crowds out what does not.",
        "The counterpoint is Stanley and Lehman's Why Greatness Cannot Be Planned. Rigid pursuit of predefined ambitious objectives can blind us to unexpected discoveries. Breakthrough innovation is rarely linear. It unfolds through stepping stones that only look related in hindsight, and novelty and curiosity drive creativity more than fixation on a specific target."
      ]
    }
  ],
  terms: [
    ["Goal specificity", "A clear target: a quantity, a deadline, a standard."],
    ["Goal difficulty", "The level of performance required relative to the person's ability."],
    ["Goal commitment", "Whether the goal is adopted, driven by importance and self-efficacy."],
    ["Self-efficacy", "The belief that one can attain the goal."],
    ["Feedback", "Information that reveals progress against the goal."],
    ["Task complexity", "The number, interdependence and unpredictability of elements in the task."],
    ["Learning goal", "A goal to discover strategies rather than to hit a performance level."],
    ["Dark side", "Narrow goals, too many goals, short horizons, risk taking, unethical behaviour and lost intrinsic motivation."]
  ],
  hook: "'Why do specific and difficult goals improve performance?' Four mechanisms, three moderators, and one sentence on when it backfires. That is a full answer, and this question was read out in class.",
  quiz: [
    {
      type: "mcq",
      q: "Which of these is not one of the four goal-setting mechanisms?",
      opts: ["Direction and choice", "Effort", "Persistence", "Legitimacy"],
      a: 3,
      why: "The four mechanisms are direction, effort, persistence and strategy. Legitimacy belongs to institutional theory."
    },
    {
      type: "mcq",
      q: "Which of these is a moderator of the goal-performance relationship?",
      opts: ["Feedback", "Asset specificity", "Isomorphism", "Attention structure"],
      a: 0,
      why: "The moderators are goal commitment, feedback and task complexity."
    },
    {
      type: "mcq",
      q: "On a complex task, the performance gain from a difficult goal is...",
      opts: ["larger and faster", "smaller and comes mainly from strategy", "zero", "the same as on a simple task"],
      a: 1,
      why: "Complex tasks require strategy search rather than raw effort, so the gain is smaller and slower. A learning goal can help."
    },
    {
      type: "short",
      q: "Why do specific and difficult goals improve performance? Name the four mechanisms and the three moderators, and say when goals backfire.",
      model: "They work through four mechanisms. Direction and choice: attention goes to goal-relevant activities. Effort: more energy is invested. Persistence: effort is sustained over time. Strategy: the person searches for a better method. Three moderators decide whether the effect appears: goal commitment, which depends on importance and self-efficacy; feedback, which lets the person calibrate effort; and task complexity, which shifts the gain toward strategy and makes it smaller. Goals backfire when they are too specific or too challenging: narrow goals, too many goals, short horizons, risk taking, unethical behaviour, dissatisfaction and crowded-out intrinsic motivation, as Ordóñez et al. argue in Goals Gone Wild."
    }
  ]
}
);
