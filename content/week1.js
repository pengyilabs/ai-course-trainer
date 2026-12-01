/* Week 1 — AI and Agents.
   All slide images come from the professor's own Week 1 deck (35 pages).
   All code is quoted from ai_week1_agent_project.py, with line numbers. */

window.WEEK1 = {
  id: "week1",
  n: 1,
  title: "Agents and Problem Representation",
  date: "",
  tagline:
    "Week 1 does not start with an algorithm. It starts with four questions — who is acting, what does it see, what can it do, what is it trying to reach — and then writes the answers down as data.",
  chips: ["35 professor slides", "7 steps", "14 checks", "1 Python project"],
  objectives: [
    "Explain AI systems with the agent–environment framework.",
    "Describe an AI task with PEAS.",
    "Write the campus delivery task as states, actions, goals, and costs.",
    "Run a minimal Python agent program.",
    "Explain why a simple greedy agent gets stuck, so that search and planning are needed.",
  ],
  sections: [
    {
      id: "s1",
      num: "01",
      title: "What this course means by AI — and the one project",
      goal:
        "Explain what this course means by AI: an agent inside an environment, choosing actions from what it perceives, with one project carrying the idea through all eight weeks.",
      slides: [
        { n: 1, cap: "Deck title: AI and Agents" },
        { n: 2, cap: "The 32-hour course line" },
        { n: 3, cap: "What problems Week 1 addresses" },
        { n: 4, cap: "What is artificial intelligence?" },
        { n: 6, cap: "Course project: campus delivery robot" },
      ],
      flow: [
        { p: `The course opens with its own title, <i>AI and Agents</i> — the formal start of the 32-hour core version, taught through one campus delivery robot.` },
        { slide: 1, cap: "Deck title: AI and Agents" },
        { p: `The 32 hours are laid out in eight modules: agents and problem representation, search and constraint solving, games and planning, logic and knowledge reasoning, probability and uncertainty, decision making with MDPs and RL, machine learning and neural networks, then NLP, robotics, multi-agent systems and ethics.` },
        { slide: 2, cap: "The 32-hour course line" },
        { p: `The week opens with a warning, not a definition: <b>“Do not start by asking ‘Which algorithm?’”</b>. Before any method is chosen, four questions have to be answered — who is acting, what does it perceive, what can it do, what is its goal — and one line compresses them, a line the rest of the course keeps using: <b>AI problem = Agent + Environment + Goal + Actions</b>.` },
        { slide: 3, cap: "What problems Week 1 addresses" },
        { p: `Only then does the definition arrive: AI is <i>enabling agents to choose actions based on perceptions</i>. Two consequences follow. First, AI is not limited to chatbots: any system that perceives, reasons, learns and acts can be studied this way, and the campus robot is such a system. Second, AIMA unifies eight very different topics by describing all of them as one agent in one environment. The closing line is the course's definition of intelligence: <b>intelligence = choose actions that improve performance</b>.` },
        { slide: 4, cap: "What is artificial intelligence?" },
        { p: `One project runs through all eight blocks — the campus delivery robot, which must pick up a document at the dormitory, deliver it to the library or laboratory building, avoid obstacles and congestion, and be as punctual, energy-saving and safe as possible. “All later algorithms serve this project.”` },
        { slide: 6, cap: "Course project: campus delivery robot" },
        { p: `That is also why the course says AIMA “is not about memorizing terms; it is about how agents choose better actions”. In this course a definition on its own is worth little: you are expected to take a vague task, split it into agent, environment, goal and actions, and then write those parts down precisely enough that a program could use them.` },
      ],
      keypoints: [
        `<b>AI problem = Agent + Environment + Goal + Actions.</b> Four slots, and every later week fills at least one of them.`,
        `<b>Start with the agent, not the algorithm.</b> Algorithm choice is a consequence of how the task was represented.`,
        `<b>One project for eight weeks:</b> the campus delivery robot, so every method is measured against the same task.`,
        `<b>Week 1 promises four skills</b>: explain with the agent–environment framework, describe with PEAS, write states/actions/goals/costs, and run a minimal Python agent.`,
      ],
      questions: [
        {
          id: "w1.q1",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `The week opens by saying not to begin with “Which algorithm?”. What does it say to settle first?`,
          options: [
            {
              text: `Who is acting, what it perceives, what it can do, and what its goal is.`,
              correct: true,
              why: `Correct — those four answers are the agent, the percept, the action set and the goal, and together they are the AI problem.`,
            },
            {
              text: `Which programming language gives the fastest loops on a 5×5 grid.`,
              correct: false,
              why: `Language is an implementation detail. The course deliberately postpones all implementation choices until the task has been described.`,
            },
            {
              text: `How many hidden layers the neural network will need.`,
              correct: false,
              why: `Neural networks belong to the machine-learning block of the course, weeks later. Week 1 has no network at all.`,
            },
            {
              text: `Whether the robot should use LiDAR or a camera.`,
              correct: false,
              why: `Sensor choice is one letter of PEAS (the S). It comes after the task is understood, not before.`,
            },
          ],
          explain: `The order matters: representation first, algorithm second. The one-line summary is “AI problem = Agent + Environment + Goal + Actions”.`,
        },
      ],
    },

    {
      id: "s2",
      num: "02",
      title: "The agent–environment loop: percept, state, action",
      goal:
        "Distinguish a percept from a state and describe the closed loop in which an action changes the environment and the environment returns the next percept.",
      slides: [
        { n: 5, cap: "AIMA's core view: agents" },
        { n: 10, cap: "Percept and state" },
        { n: 11, cap: "Action: how an agent changes the world" },
        { n: 18, cap: "Agent program" },
      ],
      flow: [
        { p: `The core view fits in one sentence: <b>an agent is not an isolated program</b>. It only exists relative to an environment — it changes that environment through actions and receives feedback from it. The picture is a loop: agent program plus model, an action leaving the agent, percept feedback coming back. The pairing <code>percept → action</code> is the whole subject.` },
        { slide: 5, cap: "AIMA's core view: agents" },
        { p: `Two things students routinely merge have to be separated. A <b>percept</b> is the information the sensors see <i>at this moment</i>; it may be incomplete or noisy, and its example is the current location plus whether the front is blocked. A <b>state</b> is an <i>internal representation used for decision making</i>; it may include history and a model, and its example is (row, col, battery, carrying_package). The summary line is exact: <b>state = useful information for choosing action</b>. So the percept is what arrives; the state is what the agent decides to keep.` },
        { slide: 10, cap: "Percept and state" },
        { p: `Three constraints apply to actions. An action is not a thought: it must actually change the environment or the agent's own state, it must be executable by the system, and a large action space makes the problem harder. The available set is written <code>A(s)</code> — the actions available <i>in the current state</i> — and the robot's are up, down, left, right, wait, ask_help. Note that <code>wait</code> is a real action here, and it will matter again in section 07.` },
        { slide: 11, cap: "Action: how an agent changes the world" },
        { p: `The line between theory and code is exactly the notation. The <b>agent function</b> is <code>f : percept sequence → action</code>; in theory an action may depend on the entire history of percepts. The <b>agent program</b> is <code>program(percept) → action</code>: a concrete implementation that “compresses history into state variables”. This week's Python file is exactly that — a program that receives one percept dictionary and returns one action string.` },
        { slide: 18, cap: "Agent program" },
        { p: `One honest warning about the project code: the percept it builds is generous. <code>percept(state)</code> returns the position, the goal <i>and the complete obstacle set</i>. A real robot would have to discover those obstacles with its sensors. The code therefore sits in the easy corner of the environment space — which is why section 07 has to be careful about what the agent's failure really proves.` },
      ],
      keypoints: [
        `<b>Percept ≠ state.</b> Percepts arrive and are noisy; states are chosen and can be richer, because the agent adds memory and a model.`,
        `<b>A(s) is state-dependent.</b> The action set is not a global list of verbs; it is what is legal right now.`,
        `<b>Function vs program:</b> the function may look at the whole percept history, the program you write looks at what it stored.`,
        `<b>The loop is closed:</b> action changes the environment, the environment produces the next percept. No step of the loop is optional.`,
      ],
      questions: [
        {
          id: "w1.q2",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `Which pair states the percept–state distinction correctly?`,
          options: [
            {
              text: `<b>Percept</b>: what the sensors see right now. <b>State</b>: the internal representation the agent uses to choose an action.`,
              correct: true,
              why: `Correct. A percept is current, possibly incomplete sensor information, and a state is an internal representation that may include history and a model.`,
            },
            {
              text: `<b>Percept</b>: the internal model. <b>State</b>: the raw sensor reading.`,
              correct: false,
              why: `Exactly reversed. The model is part of the agent's internal state, not part of the percept.`,
            },
            {
              text: `They are two names for the same object.`,
              correct: false,
              why: `The two are kept apart precisely because one is given and the other is designed: (row, col, battery, carrying_package) contains things no single sensor reports.`,
            },
            {
              text: `<b>Percept</b>: the goal test. <b>State</b>: the performance measure.`,
              correct: false,
              why: `Those are the goal test and the performance measure, two different objects, not the percept/state pair.`,
            },
          ],
          explain: `A percept is momentary and may be incomplete; a state is the agent's own summary, and it is the agent's job to decide what goes in it.`,
        },
        {
          id: "w1.q3",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“The agent function maps a percept sequence to an action, while the agent program maps the current percept to an action.”`,
          answer: true,
          options: [
            {
              text: "True",
              correct: true,
              why: `Correct — the function is written <code>f : percept sequence → action</code> and the program <code>program(percept) → action</code>.`,
            },
            {
              text: "False",
              correct: false,
              why: `The statement is exactly that contrast: theory may use the whole history, the program uses what it has stored.`,
            },
          ],
          explain: `The two notations differ in what is on the left. A program can only see the percept it is given, so any history it needs must already have been compressed into state variables.`,
        },
      ],
    },

    {
      id: "s3",
      num: "03",
      title: "PEAS: turning a vague task into four columns",
      goal:
        "Describe an AI task with PEAS — performance measures, environment, actions or actuators, sensors — and fill all four letters for the campus delivery robot.",
      slides: [
        { n: 7, cap: "Describe an AI task with PEAS" },
        { n: 8, cap: "PEAS for the campus robot" },
        { n: 30, cap: "Class exercise: write the task as PEAS" },
      ],
      flow: [
        { p: `PEAS is the checklist for describing a task before any code exists: <b>P</b>erformance measure, <b>E</b>nvironment, <b>A</b>ctions (the letter is also read as actuators), <b>S</b>ensors. At first they are only headings — performance is goals, costs and safety; the environment is roads, people and weather; actuators are wheels, steering and voice; sensors are camera, GPS and LiDAR.` },
        { slide: 7, cap: "Describe an AI task with PEAS" },
        { p: `The same four letters, filled in for the robot, become concrete. Performance: arrive on time, short route, safe with no collision, low power use. Environment: roads, buildings, pedestrians, weather and obstacles. Actions: move forward/backward, turn left/right, wait, send notification. Sensors: camera, positioning/GPS, LiDAR, battery sensor. The conclusion is the same in both listings: PEAS “turns a vague AI task into a precise agent design … designable, evaluable, and implementable”.` },
        { slide: 8, cap: "PEAS for the campus robot" },
        { p: `Watch one detail, because it is the kind of thing an exam likes. The same letter appears as <b>Actuators</b> (wheels, steering, voice) in one listing and as <b>Actions</b> (move, turn, wait, notify) in the other. In AIMA the A of PEAS stands for actuators; the course leans towards the action set, which matches <code>A(s)</code>. Either wording is acceptable as long as you name the <i>physical</i> capability, not an algorithm. “Use A*” is not an action.` },
        { p: `The class exercise applies it: on a rainy day the robot delivers a document from the lab building to the library. Write the PEAS with at least three items per letter, individually first, then compare in groups. The “at least three” is doing the work — a single item per column is a slogan, not a design.` },
        { slide: 30, cap: "Class exercise: write the task as PEAS" },
      ],
      keypoints: [
        `<b>Four columns, four different jobs:</b> what counts as good (P), what the world contains (E), what the robot can do (A), what it can know (S).`,
        `<b>P is not one number.</b> Four measures count: time, distance, safety, energy.`,
        `<b>Actions are physical and executable</b> (move, turn, wait, notify), never “run search”.`,
        `<b>Three items per letter</b> is the minimum standard for the exercise.`,
      ],
      questions: [
        {
          id: "w1.q4",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Which row belongs to the <b>P</b> column of PEAS for the campus robot?`,
          options: [
            {
              text: `Arrive on time, short route, safe with no collision, low power use.`,
              correct: true,
              why: `Correct — that is the robot's Performance Measures block, and it matches “goals, costs, safety”.`,
            },
            {
              text: `Camera, positioning/GPS, LiDAR, battery sensor.`,
              correct: false,
              why: `Those are the S block, the sensors.`,
            },
            {
              text: `Move forward/backward, turn left/right, wait, send notification.`,
              correct: false,
              why: `Those are the A block — actuators/actions.`,
            },
            {
              text: `Roads, buildings, pedestrians, weather and obstacles.`,
              correct: false,
              why: `Those are the E block, the environment.`,
            },
          ],
          explain: `A quick way to check a PEAS answer is to ask of each item: is it measured (P), inhabited (E), performed (A), or sensed (S)? Time, distance, collisions and power are measured.`,
        },
      ],
    },

    {
      id: "s4",
      num: "04",
      title: "Environment properties decide the difficulty",
      goal:
        "Judge the robot's environment on the five properties and say which of them make the AI problem harder.",
      slides: [{ n: 9, cap: "Environment properties decide difficulty" }],
      flow: [
        { p: `Five yes/no questions describe the environment, and each one changes which algorithm is even usable. <b>Fully observable?</b> Can the robot know all road conditions? <b>Deterministic?</b> Does the same action always have the same result? <b>Static?</b> Does the environment change while the robot is thinking? <b>Discrete?</b> Can states and actions be listed? <b>Single-agent?</b> Are other robots or pedestrians involved?` },
        { slide: 9, cap: "Environment properties decide difficulty" },
        { p: `The conclusion is a ranking of difficulty: <b>“The more uncertain, dynamic, and multi-agent it is, the harder the AI problem becomes.”</b> That sentence is the bridge to the rest of the course. Week 2's search assumes the easy answers; week 5 relaxes observability and determinism with probability; week 6 adds sequential decisions under risk.` },
        { p: `It is worth applying the five questions to this week's code, because it shows what Week 1 deliberately avoids. The file's environment is fully observable (the percept hands over the whole obstacle set), deterministic (<code>transition</code> returns exactly one next state), static (nothing moves while the agent thinks), discrete (a 5×5 grid and five actions) and single-agent (there are no other robots). Week 1 therefore sits in the easiest possible corner — and it still produces a failure, which is exactly the point of section 07.` },
      ],
      keypoints: [
        `<b>Five properties, five questions:</b> fully observable, deterministic, static, discrete, single-agent.`,
        `<b>Each property you relax costs something later:</b> search needs determinism, probability handles the rest.`,
        `<b>Week 1's grid env is observable, deterministic, static, discrete, single-agent</b> — the easy corner, on purpose.`,
        `<b>Difficulty is a property of the environment,</b> not of the robot's cleverness.`,
      ],
      questions: [
        {
          id: "w1.q5",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `The robot cannot tell how crowded a corridor is until it drives there. Which environment property is being answered “no”?`,
          options: [
            {
              text: `Fully observable? — the robot does not know all road conditions from its percept.`,
              correct: true,
              why: `Correct. The property is stated as “Can the robot know all road conditions?”; hidden congestion is exactly missing information.`,
            },
            {
              text: `Deterministic? — the same action gives different results.`,
              correct: false,
              why: `The complaint is about <i>knowing</i>, not about the outcome varying. Moving forward still moves the robot forward.`,
            },
            {
              text: `Discrete? — states and actions cannot be listed.`,
              correct: false,
              why: `A 5×5 grid with five actions is as listable as it gets; nothing here suggests continuous states.`,
            },
            {
              text: `Single-agent? — pedestrians are involved.`,
              correct: false,
              why: `Pedestrians would indeed make it multi-agent, but the sentence is only about the robot's own knowledge of the corridor.`,
            },
          ],
          explain: `Observability is about information available at decision time. Congestion that is invisible until you arrive is the textbook partially-observable case, and it is one reason later weeks need probabilities.`,
        },
      ],
    },

    {
      id: "s5",
      num: "05",
      title: "Five agent types, from reflex to learning",
      goal:
        "Tell the five AIMA agent types apart — simple reflex, model-based, goal-based, utility-based, learning — and say what each one adds to an agent acting in an environment.",
      exam: "Paper C · I.1 + IV.1 — rule priority",
      slides: [
        { n: 19, cap: "Types of agents in AIMA" },
        { n: 20, cap: "Simple reflex agent" },
        { n: 21, cap: "Goal-based agent" },
        { n: 22, cap: "Utility-based agent" },
        { n: 23, cap: "Learning agent" },
        { n: 24, cap: "How AIMA unifies knowledge in one project" },
      ],
      flow: [
        { p: `Five types must be nameable and distinguishable. <b>Simple reflex agent</b>: acts directly by rules, using only the current percept. <b>Model-based agent</b>: maintains an internal world state. <b>Goal-based agent</b>: considers whether actions can reach the goal. <b>Utility-based agent</b>: chooses better outcomes among feasible goals. <b>Learning agent</b>: improves its behaviour through experience. The course adds that these types “will appear throughout the next 8 weeks” — they are not vocabulary, they are a ladder of capability.` },
        { slide: 19, cap: "Types of agents in AIMA" },
        { p: `The reflex agent is a rule table: <code>if condition then action</code>, for example <i>if the front is blocked, then stop</i>. Its advantage is that it is simple and fast; its stated disadvantage is that it <b>ignores long-term goals</b>. That single sentence is the source of everything that goes wrong in section 07.` },
        { slide: 20, cap: "Simple reflex agent" },
        { p: `The goal-based agent is stronger because it does not only look at immediate stimuli: it asks how it can reach the goal, and “this naturally leads to search and planning”.` },
        { slide: 21, cap: "Goal-based agent" },
        { p: `The utility-based agent exists because the same goal admits different plans — Route A fastest but crowded, Route B slower but safer, Route C energy-saving but longer — and judging arrival alone is not enough. Its instrument is <code>Utility(state)</code>: how good a state is.` },
        { slide: 22, cap: "Utility-based agent" },
        { p: `The learning agent exists because the campus changes and rules cannot be fully written in advance, so the robot must improve from historical data and interaction.` },
        { slide: 23, cap: "Learning agent" },
        { p: `The last step closes the loop with the project: search finds routes, CSP satisfies time windows, planning generates action sequences, logic explains judgments with rules, probability handles uncertain roads, decision/MDP trades off risks and benefits, learning improves models from data, and NLP/robotics/ethics receive tasks, act and consider impact. “One agent problem naturally leads to most core AIMA topics.”` },
        { slide: 24, cap: "How AIMA unifies knowledge in one project" },
      ],
      keypoints: [
        `<b>Reflex</b> uses the current percept only — fast, and blind to consequences.`,
        `<b>Model-based</b> keeps an internal world state; <b>goal-based</b> reasons about reaching a goal; <b>utility</b> ranks outcomes; <b>learning</b> improves over time.`,
        `<b>Utility answers a question the goal cannot:</b> among several plans that all reach the goal, which one is better?`,
        `<b>Learning is needed because rules cannot be written in advance</b> for a changing campus.`,
      ],
      questions: [
        {
          id: "w1.q6",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Which agent type keeps an internal world state because the current percept is not enough?`,
          options: [
            {
              text: `Model-based agent`,
              correct: true,
              why: `Correct — its one-line definition is exactly “maintains an internal world state”.`,
            },
            {
              text: `Simple reflex agent`,
              correct: false,
              why: `The reflex agent is defined by the opposite: it acts on the current percept alone, with no stored world state.`,
            },
            {
              text: `Utility-based agent`,
              correct: false,
              why: `A utility agent ranks outcomes; its line is “chooses better outcomes among feasible goals”, not “keeps a world model”.`,
            },
            {
              text: `Learning agent`,
              correct: false,
              why: `A learning agent improves its behaviour from experience; memory of the world is a different claim.`,
            },
          ],
          explain: `Keep the five definitions verbatim in your head: rules only, world state, goal test, utility comparison, experience. Most agent-type questions are a matching exercise.`,
        },
        {
          id: "w1.q7",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“A simple reflex agent is simple and fast, but it ignores long-term goals.”`,
          answer: true,
          options: [
            {
              text: "True",
              correct: true,
              why: `Correct — these are exactly its stated advantage and its disadvantage.`,
            },
            {
              text: "False",
              correct: false,
              why: `Nothing is misstated. The reflex rule looks only at the present condition, which is why consequences are invisible to it.`,
            },
          ],
          explain: `The reflex agent has no representation of where it is going, so a rule that stops when the front is blocked can also stop forever. That is the course's own criticism, and the code in section 07 shows it in Python.`,
        },
      ],
    },

    {
      id: "s6",
      num: "06",
      title: "A problem is a computable structure, not a story",
      goal:
        "Write the delivery task as a computable problem: initial state, action set, transition model, goal test and path cost, with position stored as (row, col).",
      slides: [
        { n: 12, cap: "Goals and performance measures" },
        { n: 13, cap: "Rational agent" },
        { n: 14, cap: "Represent a task as a problem" },
        { n: 15, cap: "Five components of a search problem" },
        { n: 16, cap: "State representation: location as data" },
        { n: 17, cap: "Transition model: how actions change states" },
      ],
      flow: [
        { p: `Two things that sound similar must be split. The <b>goal</b> is a test: <code>GoalTest(state) = True / False</code>, answering “is the task completed?” — for the robot, has it reached the library <i>and</i> delivered the document? The <b>performance measure</b> is a ranking: not only whether it arrives, but whether it arrives on time, safely, energy-saving and by a short route. A goal is a predicate; a performance measure defines what “better” means.` },
        { slide: 12, cap: "Goals and performance measures" },
        { p: `The standard of behaviour comes next: <b>rationality is not perfection</b>. A rational agent “chooses the action expected to perform best given its perceptions and knowledge”; it does not need to know the whole future, and it does not need to be right at every step. The two examples are worth remembering because they show trade-offs: if sensors show the main road congested, a detour may be more rational; if the battery is low, the nearest charging point may matter more than the shortest route.` },
        { slide: 13, cap: "Rational agent" },
        { p: `The central claim of the week is blunt: <b>“A problem is not a story. It is a computable structure.”</b>` },
        { slide: 14, cap: "Represent a task as a problem" },
        { p: `Five components make the structure: <b>initial state</b> (where the robot starts), <b>action set</b> (which directions it can move), <b>transition model</b> (where it goes after an action), <b>goal test</b> (whether the goal is reached), <b>path cost</b> (how much the route costs). The delivery task instantiates them: robot at Dorm, up/down/left/right, new position after the action, arrive at Library, cost = time + risk + energy.` },
        { slide: 15, cap: "Five components of a search problem" },
        { p: `The picture then turns into data: <code>state = (row, col)</code>, with <code>(0,0)</code> the upper-left start and <code>(4,4)</code> the lower-right goal, and obstacles as a set of blocked states — “the first step for AI algorithms to work”.` },
        { slide: 16, cap: "State representation: location as data" },
        { p: `The transition model is written <code>Result(s, a) = s′</code>, with the example state (2,2), action right, next state (2,3), plus the caveat that if the right side is blocked the robot may stay in place. The Python for it is the same <code>ACTIONS</code> dictionary you will meet in the project file.` },
        { slide: 17, cap: "Transition model: how actions change states" },
      ],
      keypoints: [
        `<b>Goal test is True/False; performance measure ranks.</b> Delivery either happened or not — quality is a separate question.`,
        `<b>Five components:</b> initial state, actions, transition model, goal test, path cost. If one is missing the task is still a story.`,
        `<b>State = (row, col)</b> is the smallest useful representation of position; obstacles are a set of blocked states.`,
        `<b>Result(s, a) = s′</b> may return s itself when the move is illegal — the definition says so, and the code does it on line 43.`,
      ],
      code: {
        file: "ai_week1_agent_project.py",
        lines: "lines 9–21",
        lang: "python",
        src: `@dataclass(frozen=True)
class State:
    row: int
    col: int


ACTIONS = {
    "up": (-1, 0),
    "down": (1, 0),
    "left": (0, -1),
    "wait": (0,0),
    "right": (0, 1),
}`,
        note: `The worked version shows the same two blocks with <b>four</b> actions. The file adds a fifth, <code>"wait": (0,0)</code>, on line 19 — and that fifth key belongs to the agent's failure in section 07. <code>frozen=True</code> matters too: a <code>State</code> can be put in a set, which is how the obstacle set on line 31 is written.`,
      },
      questions: [
        {
          id: "w1.q8",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `In <code>transition</code>, which line makes a blocked move leave the robot where it is?`,
          code: `    def transition(self, state, action):
        dr, dc = ACTIONS[action]
        next_state = State(state.row + dr, state.col + dc)
        if self.valid(next_state):
            return next_state
        return state`,
          options: [
            {
              text: `The final <code>return state</code>, reached when <code>self.valid(next_state)</code> is False.`,
              correct: true,
              why: `Correct. If the candidate cell is outside the grid or is an obstacle, the function returns the <i>old</i> state, so the action has no effect.`,
            },
            {
              text: `<code>return next_state</code>, because it returns the unchanged state.`,
              correct: false,
              why: `<code>next_state</code> is a new object built from <code>state.row + dr, state.col + dc</code>; it is only returned when the move is legal.`,
            },
            {
              text: `<code>dr, dc = ACTIONS[action]</code>, because it looks up where the robot is.`,
              correct: false,
              why: `That line only fetches the coordinate delta. It does not move anything and cannot block anything.`,
            },
            {
              text: `<code>State(state.row + dr, state.col + dc)</code>, because it silently clamps the position.`,
              correct: false,
              why: `There is no clamping. The candidate is built freely and then checked by <code>valid</code>.`,
            },
          ],
          explain: `This is that caveat in code: “if the right side is blocked, it may stay in place”. Because an illegal move returns the same state, the agent cannot fall off the grid or stand on an obstacle — but it can also waste a step.`,
        },
        {
          id: "w1.q9",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `What does <code>Result(s, a) = s′</code> describe, and what is it for the grid?`,
          options: [
            {
              text: `The transition model: executing action a in state s gives the next state — from (2,2), action right gives (2,3).`,
              correct: true,
              why: `Correct, and it is the worked example. The model is one of the five components of a search problem.`,
            },
            {
              text: `The goal test: it decides whether the task is finished.`,
              correct: false,
              why: `The goal test returns True or False for one state. Result returns a state.`,
            },
            {
              text: `The path cost: it adds up time, risk and energy.`,
              correct: false,
              why: `Path cost is a number attached to a route, not a next state.`,
            },
            {
              text: `The performance measure: it ranks two plans.`,
              correct: false,
              why: `That is the other object described earlier; Result says nothing about which plan is better.`,
            },
          ],
          explain: `Keep the five components as five different mathematical objects: a state, a set, a function to a state, a predicate, and a number. Result is the function.`,
        },
      ],
    },

    {
      id: "s7",
      num: "07",
      title: "The project's greedy agent — and why it gets stuck",
      goal:
        "Read the project's agent program and explain why a rule that only accepts a strictly closer cell gets stuck on a map that needs a detour.",
      exam: "Paper C · V.1(i) — what a rule uses, and where that fails",
      slides: [
        { n: 25, cap: "Python: states and actions as data" },
        { n: 26, cap: "Python: the environment class" },
        { n: 27, cap: "Python: percepts and transitions" },
        { n: 28, cap: "Python: a minimal goal-based agent" },
        { n: 29, cap: "Python: run one task" },
        { n: 31, cap: "In-class QR quiz" },
        { n: 32, cap: "After-class Python exercise" },
        { n: 33, cap: "Week summary" },
        { n: 34, cap: "Next week: search and constraint solving" },
        { n: 35, cap: "Final message" },
      ],
      flow: [
        { p: `The file builds the week's vocabulary directly. Lines 9–12 define a frozen <code>State</code>; lines 15–21 the <code>ACTIONS</code> deltas.` },
        { slide: 25, cap: "Python: states and actions as data" },
        { p: `Lines 24–31 define the <code>CampusEnvironment</code>, which owns the 5×5 size, <code>start = State(0, 0)</code>, <code>goal = State(4, 4)</code> and an obstacle set. Lines 30–31 hold two versions of that set — a three-obstacle one (<code>{(1,1), (2,1), (3,3)}</code>) and a seven-obstacle one (<code>{(0,1), (2,1), (2,2), (3,3), (2,4), (0,3), (1,3)}</code>) — with the <code>#</code> in front of whichever one you are not using. Swapping that <code>#</code> is the first experiment the class asks for, and it changes how much of the 5×5 grid stays passable.` },
        { slide: 26, cap: "Python: the environment class" },
        { p: `<code>valid</code> (34–36) checks inside-the-grid and not-an-obstacle, <code>transition</code> (38–43) applies a delta and refuses illegal moves, and <code>percept</code> (45–50) returns position, goal and obstacles.` },
        { slide: 27, cap: "Python: percepts and transitions" },
        { p: `The agent itself is lines 57–74, and it deliberately differs from the minimal version in three places. The minimal version seeds <code>best_action = None</code> and <code>best_score = 10**9</code>; the file seeds <code>best_action = "Wait"</code> (line 62) and <code>best_score = manhattan(state, goal)</code> (line 64), with the other two lines left commented out above them (61, 63). The file also skips the wait action inside the loop (lines 67–68). Two consequences: because <code>best_score</code> starts at the robot's <i>current</i> distance, only a strictly improving move is ever accepted; and because the fallback is the string <code>"Wait"</code> with a capital W, while <code>ACTIONS</code> holds the key <code>"wait"</code> in lower case, the fallback is not an action at all.` },
        { slide: 28, cap: "Python: a minimal goal-based agent" },
        { p: `With the shipped obstacle layout the run succeeds. It prints <code>step=00</code> to <code>step=07</code>, moving down four times from (0,0) to (4,0) and then right four times to the goal (4,4), and stops with “Goal reached!”. Eight moves, nine states in the path list. The order comes from the dictionary: <code>up, down, left, wait, right</code>, and from the strict <code>score &lt; best_score</code> comparison, so ties go to the action that appears first and an equal-scoring move is never taken.` },
        { slide: 29, cap: "Python: run one task" },
        { p: `<b>The failure does not happen on the shipped map.</b> Running <code>python ai_week1_agent_project.py</code> unchanged prints eight <code>step=</code> lines and ends with “Goal reached!” — the robot walks down four cells and right four, exactly the Manhattan distance. So the lecture's claim about a crash has to be <i>reproduced</i>, not observed, and the after-class exercise is where you do it. Two edits are enough: set <code>self.goal = State(0, 4)</code> on line 29 and <code>self.obstacles = {State(0, 1), State(1, 1)}</code> on line 30. Now the goal sits in the top-right corner with walls to its left and below it, and from the start cell <code>(0,0)</code> every legal neighbour is at the same or greater distance: <code>up</code> is outside the grid, <code>right</code> is a wall, <code>down</code> increases the distance from 4 to 5, and <code>left</code> leaves the grid. <code>best_score</code> starts at 4, no candidate satisfies <code>score &lt; best_score</code>, so the initial value survives and the function returns the string <code>"Wait"</code>. The loop then calls <code>env.transition(state, "Wait")</code> on line 85, <code>ACTIONS["Wait"]</code> on line 39 finds no such key, and the program stops with <code>KeyError: 'Wait'</code> — before printing a single step, because the crash happens on the first iteration.` },
        { p: `The vocabulary is then checked with four multiple-choice questions, on the agent concept, the P of PEAS, <code>Result(s,a)</code> and the reflex agent's weakness.` },
        { slide: 31, cap: "In-class QR quiz" },
        { p: `The after-class exercise is to run <code>ai_week1_agent_project.py</code>, watch each step's state, action and <code>next_state</code>, then change one small part.` },
        { slide: 32, cap: "After-class Python exercise" },
        { p: `The week summary lists six points to remember, ending with “clear representation gives algorithms a place to start”.` },
        { slide: 33, cap: "Week summary" },
        { p: `Note what does <i>not</i> happen, because the narration is easy to misread. Line 87's check <code>if next_state == state</code> is meant to print “The agent is stuck. A smarter search algorithm is needed.”, but it can only fire when the chosen action leaves the robot in place — and a chosen action always has a strictly smaller score than the current cell, so it always changes cell. In practice the crash on line 39 comes first. And the cause is not missing information: the percept already contains the entire obstacle set. The agent has no memory of where it has been, no look-ahead, and no rule that lets it accept a temporary loss, so a cell where every neighbour is at least as far from the goal as itself is a <b>local minimum</b> it cannot leave. That is precisely why Week 2 takes on the job of expanding the state space systematically (BFS, DFS, UCS, A*, CSP), and why the exercise asks you to move the obstacles and watch the robot get stuck.` },
        { slide: 34, cap: "Next week: search and constraint solving" },
        { p: `The class closes with a rule: do not rush to memorize algorithms — first settle “who, where, what it can do, and what it wants to achieve”.` },
        { slide: 35, cap: "Final message" },
      ],
      keypoints: [
        `<b>Worked agent vs file:</b> the file seeds <code>best_action = "Wait"</code>, seeds the score with the current distance, and skips <code>wait</code> in the loop.`,
        `<b>The shipped map never fails</b> — it reaches the goal in eight moves, so the crash has to be reproduced with a map that has a local minimum.`,
        `<b>A chosen action always changes the cell</b> (strictly smaller Manhattan distance), so line 87's stuck message is effectively dead code; the real failure is <code>KeyError: 'Wait'</code> — raised on line 39, called from line 85.`,
        `<b>Local minimum:</b> no neighbour is strictly closer, because Manhattan distance counts cells, not walls.`,
        `<b>Greedy has no memory and no look-ahead</b> — the reflex-agent criticism, seen in code.`,
        `<b>Week 2's answer</b>: expand the state space systematically instead of scoring one step.`,
      ],
      code: {
        file: "ai_week1_agent_project.py",
        lines: "lines 57–74",
        lang: "python",
        src: `def simple_goal_agent(percept, env):
    """Choose the action that seems to get closer to the goal."""
    state = percept["position"]
    goal = percept["goal"]
    # best_action = None
    best_action = "Wait"
    # best_score = 10**9
    best_score = manhattan(state, goal)

    for action in ACTIONS:
        if action == "wait":
            continue
        next_state = env.transition(state, action)
        score = manhattan(next_state, goal)
        if score < best_score:
            best_score = score
            best_action = action
    return best_action`,
        note: `Two lines to read twice: <code>best_score = manhattan(state, goal)</code> (64) turns the search into a strict descent, and <code>best_action = "Wait"</code> (62) makes the "no improvement" case return a string that <code>ACTIONS</code> does not contain. <code>manhattan</code> itself is lines 53–54.`,
      },
      questions: [
        {
          id: "w1.q10",
          tag: "Calculation",
          type: "numeric",
          marks: 2,
          prompt: `At <code>step=04</code> the run has the robot at (4,0). What is its Manhattan distance to the goal (4,4), the score the agent compares against?`,
          answer: 4,
          tol: 0.01,
          unit: "cells",
          steps: [
            "manhattan((4,0), (4,4)) = |4 − 4| + |0 − 4|",
            "= 0 + 4",
            "= 4",
          ],
          explain: `Manhattan distance adds the row difference and the column difference. Four right moves remain, and each one lowers the score by exactly 1 — which is why the shipped layout is solved so smoothly.`,
        },
        {
          id: "w1.q11",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `In this function, what happens when no legal move is strictly closer to the goal than the current cell?`,
          code: `def simple_goal_agent(percept, env):
    """Choose the action that seems to get closer to the goal."""
    state = percept["position"]
    goal = percept["goal"]
    # best_action = None
    best_action = "Wait"
    # best_score = 10**9
    best_score = manhattan(state, goal)

    for action in ACTIONS:
        if action == "wait":
            continue
        next_state = env.transition(state, action)
        score = manhattan(next_state, goal)
        if score < best_score:
            best_score = score
            best_action = action
    return best_action`,
          options: [
            {
              text: `It returns the string <code>"Wait"</code>, and the next <code>env.transition(state, "Wait")</code> raises <code>KeyError: 'Wait'</code> because <code>ACTIONS</code> only has the key <code>"wait"</code>.`,
              correct: true,
              why: `Correct. The loop never overwrites <code>best_action</code>, so the initial value survives; and capital W is not a key of <code>ACTIONS</code>, so line 39 fails.`,
            },
            {
              text: `It returns <code>"Wait"</code>, the robot waits one step, and the next call finds a better move.`,
              correct: false,
              why: `Waiting would require the key <code>"wait"</code>. The loop even skips <code>"wait"</code> on lines 67–68, and no state change means no new information on the next call.`,
            },
            {
              text: `It returns <code>None</code>, and the main loop treats <code>None</code> as “goal reached”.`,
              correct: false,
              why: `<code>None</code> is the minimal version's value, commented out on line 61. The file's initial value is the string <code>"Wait"</code>.`,
            },
            {
              text: `It reverses direction, because the score becomes negative.`,
              correct: false,
              why: `Manhattan distance is never negative, and the function has no notion of direction or history. It only compares four scores.`,
            },
          ],
          explain: `This is the exact failure: greedy descent has no move that improves, so it falls back to a value that is not an action. The program stops with a <code>KeyError</code> rather than exploring. To see it, edit two lines first — <code>goal = State(0, 4)</code> and <code>obstacles = {State(0, 1), State(1, 1)}</code>; on the shipped map the agent always finds an improving move, so the bug stays hidden.`,
        },
        {
          id: "w1.q12",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `The main loop tries to detect being stuck. Why does that check not catch the greedy agent's real failure?`,
          code: `    for step in range(max_steps):
        percept = env.percept(state)
        action = simple_goal_agent(percept, env)
        next_state = env.transition(state, action)
        print(f"step={step:02d}, state={state}, action={action}, next={next_state}")
        if next_state == state:
            print("The agent is stuck. A smarter search algorithm is needed.")
            break`,
          options: [
            {
              text: `Because a chosen action always has a strictly smaller score, so it always lands in a different cell; the failure happens earlier, inside <code>transition</code>.`,
              correct: true,
              why: `Correct. <code>score &lt; best_score</code> with <code>best_score</code> starting at the current distance means the chosen move is strictly closer, hence a different cell.`,
            },
            {
              text: `Because <code>next_state == state</code> compares two dataclasses with <code>==</code>, which is never True.`,
              correct: false,
              why: `<code>State</code> is a dataclass, so <code>==</code> compares field values correctly. The comparison works; it is simply not reached.`,
            },
            {
              text: `Because <code>max_steps=20</code> is too small for the 5×5 grid.`,
              correct: false,
              why: `The shipped run finishes in 8 moves. Step budget is not the issue.`,
            },
            {
              text: `Because the loop checks the goal before it checks for being stuck.`,
              correct: false,
              why: `Order is not the problem: the stuck test sits on line 87, before the goal test on line 92, and both are after the crash point.`,
            },
          ],
          explain: `A blocked move scores exactly the current distance, so it is never selected. The “stuck” branch would only fire if a chosen action left the position unchanged — which the strict inequality prevents.`,
        },
        {
          id: "w1.q13",
          tag: "Calculation",
          type: "numeric",
          marks: 2,
          prompt: `In the shipped run, how many moves are printed before “Goal reached!”? (Count the <code>step=</code> lines.)`,
          answer: 8,
          tol: 0.01,
          unit: "moves",
          steps: [
            "steps printed: 00, 01, 02, 03, 04, 05, 06, 07",
            "that is 8 iterations of the loop",
            "and 9 states in the path list, because the start state is appended before the loop",
          ],
          explain: `Four downs take the robot from row 0 to row 4, then four rights take it from column 0 to column 4: 8 moves and a Manhattan distance of 8, which is the exact minimum. The greedy agent is perfectly efficient on this map — the trouble is only with maps that need a detour.`,
        },
        {
          id: "w1.q14",
          tag: "Exam skill",
          type: "mcq",
          marks: 3,
          prompt: `The class exercise asks for PEAS on a rainy lab-to-library delivery, with at least three items per letter. Which answer meets that standard?`,
          options: [
            {
              text: `P: on time, no collision, low battery use. E: roads, pedestrians, rain. A: move forward/backward, turn left/right, wait. S: camera, GPS, LiDAR.`,
              correct: true,
              why: `Correct — three measured items, three environmental factors, three executable actions and three sensors, all in the right columns.`,
            },
            {
              text: `P: camera, GPS, LiDAR. E: move forward, turn, wait. A: roads, pedestrians, rain. S: on time, safe, low power.`,
              correct: false,
              why: `Everything is shifted one column: sensors are filed as performance, actions as environment, and so on. The content is right, the structure is wrong — and the structure is what earns the marks.`,
            },
            {
              text: `P: deliver the document. E: the campus. A: drive. S: sensors.`,
              correct: false,
              why: `One vague item per letter fails the “at least 3” instruction and names no measurable quantity, no concrete factor, no executable action and no specific sensor.`,
            },
            {
              text: `P: use A* search. E: a 5×5 grid. A: run BFS. S: read the obstacle set.`,
              correct: false,
              why: `Algorithms are not actions or sensors, and the grid size is a representation choice, not the environment the robot lives in.`,
            },
          ],
          explain: `Grade yourself against the robot's own PEAS table, not against intuition: P must be measurable, E must be inhabited, A must be performable by hardware, S must be something you can buy. The in-class QR quiz checks the same ideas — agent as the unifying concept, P for performance measures, <code>Result(s,a)</code> as the new state, and the reflex agent's blindness to long-term goals.`,
        },
      ],
    },
  ],
};
