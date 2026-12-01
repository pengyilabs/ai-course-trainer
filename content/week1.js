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
        { p: `Three constraints apply to actions. An action is not a thought: it must actually change the environment or the agent's own state, it must be executable by the system, and a large action space makes the problem harder. The available set is written <code>A(s)</code> — the actions available <i>in the current state</i> — and in this project it is exactly the four moves in <code>ACTIONS</code>: up, down, left, right.` },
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
        { p: `The file builds the week's vocabulary directly. Lines 9–12 define a frozen <code>State</code>; lines 15–20 the four <code>ACTIONS</code> deltas.` },
        { slide: 25, cap: "Python: states and actions as data" },
        { p: `Lines 23–29 define the <code>CampusEnvironment</code>, which owns the 5×5 size, <code>start = State(0, 0)</code>, <code>goal = State(4, 4)</code> and one obstacle set on line 29: <code>{State(1, 1), State(2, 1)}</code> — two cells, exactly as on slide 25. There are no commented-out alternatives in the file; what you see on line 29 is what the robot gets.` },
        { slide: 26, cap: "Python: the environment class" },
        { p: `<code>valid</code> (32–34) checks inside-the-grid and not-an-obstacle, <code>transition</code> (36–41) applies a delta and refuses illegal moves, and <code>percept</code> (43–48) returns position, goal and obstacles.` },
        { slide: 27, cap: "Python: percepts and transitions" },
        { p: `The agent is lines 55–68, and it is the minimal version from slide 27 word for word: <code>best_action = None</code> on line 59, <code>best_score = 10**9</code> on line 60, then four candidate moves scored by Manhattan distance. There is no special case anywhere — no <code>wait</code>, no tie-break, no memory. The sentinel <code>10**9</code> is what makes the first candidate always win, so the function never returns <code>None</code> on a 5×5 grid: by the time the loop ends, <code>best_action</code> is one of the four keys.` },
        { slide: 28, cap: "Python: a minimal goal-based agent" },
        { p: `With the shipped obstacles the run succeeds. It prints <code>step=00</code> to <code>step=07</code>, moving down four times from (0,0) to (4,0) and then right four times to the goal (4,4), and stops with “Goal reached!”. Eight moves, nine states in the path list. The order comes from the dictionary: <code>up, down, left, right</code>, and from the strict <code>score &lt; best_score</code> comparison, so ties go to the action that appears first and an equal-scoring move is never taken.` },
        { slide: 29, cap: "Python: run one task" },
        { p: `<b>The failure appears when the map forces a detour.</b> Move the goal to the top-right corner — <code>self.goal = State(0, 4)</code> on line 28 — and put a wall beside the start, <code>self.obstacles = {State(0, 1)}</code> on line 29. Now run it. From <code>(0,0)</code> the four candidates score like this: <code>up</code> is outside the grid, so <code>transition</code> returns the same cell (distance 4); <code>down</code> moves away (distance 5); <code>left</code> is outside the grid (4); <code>right</code> is blocked by the wall (4). <code>best_score</code> starts at 10⁹, so the first candidate — <code>up</code>, distance 4 — wins, and nothing later beats it. The agent chooses <code>up</code>, the robot does not move, and line 81 catches it: the program prints <code>step=00 … action=up, next=State(row=0, col=0)</code>, then “The agent is stuck. A smarter search algorithm is needed.” and stops after one step, with a one-state path. That is the lecture's claim, reproduced exactly.` },
        { p: `The vocabulary is then checked with four multiple-choice questions, on the agent concept, the P of PEAS, <code>Result(s,a)</code> and the reflex agent's weakness.` },
        { slide: 31, cap: "In-class QR quiz" },
        { p: `The after-class exercise is to run <code>ai_week1_agent_project.py</code>, watch each step's state, action and <code>next_state</code>, then change one small part.` },
        { slide: 32, cap: "After-class Python exercise" },
        { p: `The week summary lists six points to remember, ending with “clear representation gives algorithms a place to start”.` },
        { slide: 33, cap: "Week summary" },
        { p: `Read line 81 again, because it is doing real work here: <code>if next_state == state</code> catches the moment the chosen action leaves the robot where it was. On the shipped map that line never fires, because every chosen move changes the cell; on the detour map it fires on the very first step. What it cannot see is the deeper problem: the agent has no memory of where it has been and no look-ahead, so Manhattan distance alone cannot tell a useful detour from a dead end. A wall that forces the robot to move <i>away</i> from the goal before it can move toward it is not an obstacle the agent can negotiate — it is a fact the agent's rule cannot represent. That is why Week 2 expands the state space systematically (BFS, DFS, UCS, A*, CSP) instead of scoring one step at a time.` },
        { slide: 34, cap: "Next week: search and constraint solving" },
        { p: `The class closes with a rule: do not rush to memorize algorithms — first settle “who, where, what it can do, and what it wants to achieve”.` },
        { slide: 35, cap: "Final message" },
      ],
      keypoints: [
        `<b>The agent is the minimal version:</b> <code>best_action = None</code> (59), <code>best_score = 10**9</code> (60), four candidates, no special cases.`,
        `<b><code>10**9</code> is a sentinel, not a distance</b> — it guarantees the first candidate wins, so the function always returns one of the four action names.`,
        `<b>Shipped map:</b> two obstacles, <code>{(1,1), (2,1)}</code>, and the run reaches the goal in eight moves.`,
        `<b>The stuck message is reachable:</b> with goal (0,4) and a wall at (0,1), the agent picks <code>up</code>, does not move, and line 81 fires on step 00.`,
        `<b>Local minimum:</b> no neighbour is closer, because Manhattan distance counts cells, not walls.`,
        `<b>Week 2's answer</b>: expand the state space systematically instead of scoring one step.`,
      ],
      code: {
        file: "ai_week1_agent_project.py",
        lines: "lines 55–68",
        lang: "python",
        src: `def simple_goal_agent(percept, env):
    """Choose the action that seems to get closer to the goal."""
    state = percept["position"]
    goal = percept["goal"]
    best_action = None
    best_score = 10**9

    for action in ACTIONS:
        next_state = env.transition(state, action)
        score = manhattan(next_state, goal)
        if score < best_score:
            best_score = score
            best_action = action
    return best_action`,
        note: `Three lines carry the whole idea: <code>best_action = None</code> (59) is the "nothing found yet" marker, <code>best_score = 10**9</code> (60) is an impossible distance that any real score beats, and <code>if score &lt; best_score</code> (65) is the greedy condition. <code>manhattan</code> itself is lines 51–52.`,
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
          prompt: `In this function, what happens when <b>no</b> legal move is strictly closer to the goal than the current cell?`,
          code: `def simple_goal_agent(percept, env):
    """Choose the action that seems to get closer to the goal."""
    state = percept["position"]
    goal = percept["goal"]
    best_action = None
    best_score = 10**9

    for action in ACTIONS:
        next_state = env.transition(state, action)
        score = manhattan(next_state, goal)
        if score < best_score:
            best_score = score
            best_action = action
    return best_action`,
          options: [
            {
              text: `It still returns an action: the first candidate beats the sentinel 10⁹, even when that move does not reduce the distance — at the top edge <code>up</code> leaves the robot in place, and the loop then prints the stuck message.`,
              correct: true,
              why: `Correct. <code>best_score = 10**9</code> is an impossible distance, so the first scored candidate always replaces both variables. The function never returns <code>None</code>.`,
            },
            {
              text: `It returns <code>None</code>, so the loop treats it as “goal reached”.`,
              correct: false,
              why: `<code>best_action</code> is initialised to <code>None</code>, but the loop always overwrites it, because the first score is compared against 10⁹ rather than against the current distance.`,
            },
            {
              text: `It returns <code>"wait"</code>, because waiting is one of the actions.`,
              correct: false,
              why: `<code>ACTIONS</code> holds exactly four keys — up, down, left, right. There is no wait action in this project.`,
            },
            {
              text: `It raises <code>KeyError</code>, because no key matches the chosen action.`,
              correct: false,
              why: `The return value always comes from the loop, so it is always a real key of <code>ACTIONS</code>. Nothing in this function can raise.`,
            },
          ],
          explain: `The sentinel is what turns this into a <i>stuck</i> failure instead of a crash: a non-improving but legal move is still returned, so the robot can wander away from the goal, and an illegal move returns the same cell, which line 81 then reports. Reproduce it with <code>goal = State(0, 4)</code> (line 28) and <code>obstacles = {State(0, 1)}</code> (line 29).`,
        },
        {
          id: "w1.q12",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `On the shipped map this check never fires; on the detour map it fires on the very first step. Why?`,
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
              text: `Because an illegal move returns the same cell: <code>transition</code> refuses it, yet its score was still accepted against the sentinel, so <code>next_state == state</code> becomes true.`,
              correct: true,
              why: `Correct. <code>up</code> from (0,0) is rejected by <code>valid</code>, so <code>transition</code> hands back (0,0); its distance of 4 beats 10⁹, and the agent commits to a move it cannot make.`,
            },
            {
              text: `Because <code>next_state == state</code> compares two dataclasses with <code>==</code>, which is only true when the values match.`,
              correct: false,
              why: `The comparison is correct in both runs — that is why it can fire at all. The question is when the two values are equal.`,
            },
            {
              text: `Because <code>max_steps=20</code> is too small for the 5×5 grid.`,
              correct: false,
              why: `The shipped run finishes in 8 moves, well inside the budget; the detour run stops at step 00.`,
            },
            {
              text: `Because the loop checks the goal before it checks for being stuck.`,
              correct: false,
              why: `The stuck test on line 81 comes before the goal test on line 86, and on the detour map the robot never reaches the goal anyway.`,
            },
          ],
          explain: `This is the lecture's “it may get stuck by obstacles”, reachable with no special case: all it takes is a start cell where the best-scoring candidate is a move the environment refuses. The agent never learns that its action was rejected — the rejection is invisible to it, because it receives a new percept rather than a result.`,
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
              text: `P: on time, no collision, low battery use. E: roads, pedestrians, rain. A: move forward/backward, turn left/right, stop. S: camera, GPS, LiDAR.`,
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
