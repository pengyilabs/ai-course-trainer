/* Week 0 — Python refresher (optional).
   Only what Paper C tests: Section IV is code reading (3 x 5 = 15 marks).
   Installing, running and debugging are kept as a collapsed reference, because the exam never asks for them.
   All slide images come from the professor's own Week 0 deck (50 pages). */

window.WEEK0 = {
  id: "week0",
  n: 0,
  title: "Python refresher — optional",
  date: "Optional · before Module 1",
  tagline:
    "Optional. The Python you actually need: read the weekly projects and predict what they print. Nothing here is separately examined except Section IV's code reading.",
  chips: ["3 steps", "6 checks", "Section IV only", "Optional"],
  objectives: [
    "Name the robot's state with Python's types — bool, list, tuple, dict, set — and say what each container is for.",
    "Read if/for/while and a def, and work out which branch or which iteration produced a printed line.",
    "Read import math and import heapq, and say what sigmoid and heappop give the code that calls them.",
    "Read the course's AI listings line by line and predict their printed output — the skill Section IV marks.",
  ],
  reference: {
    summary: "Reference — installing Python, running a file, and the debugger (not examined)",
    body: [
      `Paper C never asks you to install anything, create an environment, select an interpreter or run a file. <b>Section IV is code reading only</b> — three listings, 5 marks each, write the output. This panel exists only in case you want to run the weekly projects yourself.`,
      `The setup has three parts: <b>Anaconda</b> supplies Python and the packages, <b>VS Code</b> is the editor, and one shared environment called <code>ai_course</code> holds the packages the course uses. The interpreter you select is the program that actually runs your file; the editor only sends it text.`,
      `<code>conda create -n ai_course python=3.11</code>, then <code>conda activate ai_course</code>. In VS Code, <i>Python: Select Interpreter</i> must point inside that environment; a correct run shows <code>(ai_course)</code> before the terminal prompt.`,
      `A breakpoint stops the program on a line. <code>F5</code> starts, <code>F10</code> steps over, <code>F11</code> steps into, and the variables panel shows each value as it changes — which is how you find out why a printed number is not the one you expected.`,
    ],
    slides: [
      { n: 1, cap: "Week 0 goal: install, run, edit" },
      { n: 3, cap: ".py file → interpreter → output" },
      { n: 16, cap: "check_env.py proves which interpreter ran" },
      { n: 21, cap: "Breakpoints, F5, F10, F11" },
    ],
  },
  sections: [
    {
      id: "s1",
      num: "01",
      title: "Names for state: variables, bits, lists, tables",
      goal: "Give the robot's state a name in Python — a bool as a bit, a list for a path, a tuple for an edge, a dict for lookup, a set for what has been visited.",
      exam: "Paper C · IV.1–IV.2 — dict literals and lookups, tuples, and the dict comprehension",
      slides: [
        { n: 24, cap: "Variables: place, cost, has_package" },
        { n: 25, cap: "bool as a bit: True = 1, False = 0" },
        { n: 26, cap: "list changes, tuple stays fixed" },
        { n: 27, cap: "dict looks up by name, set remembers what was seen" },
      ],
      flow: [
        { p: `Slide 24 gives a name to information: <code>place = "S"</code>, <code>cost = 0</code>, <code>has_package = False</code>. A string holds a place name, a number holds a cost, and a boolean holds a single yes/no fact. The slide asks you to read these three as the state of a delivery robot, not as abstract types.` },
        { slide: 24, cap: "Variables: place, cost, has_package" },
        { p: `Slide 25 turns the boolean into a bit: True is 1 and False is 0. Several state bits together describe the whole situation, and <code>if has_package and at_goal:</code> asks both at once. This is the first appearance of a state representation, which is what Week 1 builds on.` },
        { slide: 25, cap: "bool as a bit: True = 1, False = 0" },
        { p: `Slide 26 separates the two sequence types. A list can change, so it is the natural container for a path: <code>path = ["S", "B", "E"]</code>, then <code>path.append("D")</code>. A tuple usually stays fixed, so it fits an edge such as <code>("B", "E", 2)</code>.` },
        { slide: 26, cap: "list changes, tuple stays fixed" },
        { p: `Slide 27 adds the two container types that AI code leans on most. A dict is an information table — <code>state["place"]</code> finds a value by name. A set records nodes already seen: <code>visited.add("S")</code> and later <code>"S" in visited</code> answers instantly. The slide's summary is worth keeping: dict finds state, set prevents repetition.` },
        { slide: 27, cap: "dict looks up by name, set remembers what was seen" },
      ],
      keypoints: [
        `<b>String, number, bool</b> cover place, cost and state bit — three kinds of fact about one robot.`,
        `<b>True and False are 1 and 0,</b> so a state can be read as a group of bits.`,
        `<b>list changes, tuple does not.</b> Paths grow, edges are fixed.`,
        `<b>dict for lookup, set for membership.</b> The visited set is what stops a search from looping.`,
      ],
      code: {
        file: "lesson_bool.py",
        lines: "lines 5–11",
        lang: "python",
        src: `has_package = True
at_goal = False

if has_package and at_goal:
    print("Deliver now")
else:
    print("Keep moving")`,
        note: `Two bits, one decision. Change at_goal to True and the same file prints Deliver now — the smallest edit that slide 45 asks you to make.`,
      },
      questions: [
        {
          id: "w0.q9",
          tag: "Code reading",
          type: "mcq",
          marks: 1,
          prompt: `The listing above is run unchanged. What does it print?`,
          options: [
            {
              text: `Keep moving`,
              correct: true,
              why: `Correct. has_package and at_goal is True and False, which is False, so the else branch runs.`,
            },
            {
              text: `Deliver now`,
              correct: false,
              why: `That needs both bits True. at_goal is False on the second line.`,
            },
            {
              text: `Nothing, because neither branch matches.`,
              correct: false,
              why: `An if/else always runs exactly one branch. With the condition False, that branch is else.`,
            },
            {
              text: `True`,
              correct: false,
              why: `The program prints a string. The value of the condition is never printed.`,
            },
          ],
          explain: `This is slide 25 turned into a program: the state bits are read, the condition combines them, and the output is the action.`,
        },
        {
          id: "w0.q10",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `"A tuple can be changed after it is created, which is why the robot's path is stored as a tuple."`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `No. The tuple is the fixed one and the list is the changeable one (slide 26).`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. The path is a list precisely because append must work; the fixed object is an edge such as ("B", "E", 2).`,
            },
          ],
          explain: `Slide 26 pairs the two types: a list grows with append, a tuple holds an edge whose three parts should not move. In the UCS code later, paths are lists and graph edges are tuples.`,
        },
      ],
    },

    {
      id: "s2",
      num: "02",
      title: "if, for, while, def, import",
      goal: "Read if/for/while as conditions and repetition, wrap actions in a def, and import math and heapq the way the course code does.",
      exam: "Paper C · IV.1 — a def whose if-tests decide which value is printed",
      slides: [
        { n: 28, cap: "if / elif / else: condition → action" },
        { n: 29, cap: "for: evaluate candidate actions one by one" },
        { n: 30, cap: "while: keep searching while the queue is not empty" },
        { n: 31, cap: "Functions: input, output, reuse" },
        { n: 32, cap: "import math and heapq" },
      ],
      flow: [
        { p: `Slide 28 is the Python form of a rule system: condition, then action. <code>battery_low</code> first, <code>person_ahead</code> second, otherwise move forward. The order of the tests is part of the rule — charging outranks slowing down here.` },
        { slide: 28, cap: "if / elif / else: condition → action" },
        { p: `Slide 29 is the for loop, and the slide explains why AI needs it: AI often evaluates several candidate actions instead of only one. A for loop means process them one by one, so <code>for action in actions:</code> prints each route as it is evaluated.` },
        { slide: 29, cap: "for: evaluate candidate actions one by one" },
        { p: `Slide 30 is the while loop, and this is the shape of every search algorithm in the course: while the queue is not empty, keep going. <code>queue.pop(0)</code> takes the front node, and <code>break</code> stops the loop early, for example when the goal node is reached.` },
        { slide: 30, cap: "while: keep searching while the queue is not empty" },
        { p: `Slide 31 wraps a set of actions into a tool: <code>def score_path(cost): return -cost</code>. Input, output, and a name you can reuse.` },
        { slide: 31, cap: "Functions: input, output, reuse" },
        { p: `Slide 32 then imports what the course borrows from Python itself — <code>math</code> for exponentials and probability, <code>heapq</code> for the priority queue that UCS and A* run on.` },
        { slide: 32, cap: "import math and heapq" },
      ],
      keypoints: [
        `<b>if is a rule system:</b> the first condition that holds decides the action.`,
        `<b>for means one by one, while means until the condition fails.</b> Search code lives on the second shape.`,
        `<b>Functions are reusable tools:</b> evaluate a path, compute a probability, update a parameter.`,
        `<b>Imports are not extra work.</b> math and heapq already contain what the course needs.`,
      ],
      code: {
        file: "lesson_if.py",
        lines: "lines 4–14",
        lang: "python",
        src: `battery_low = False
person_ahead = True

if battery_low:
    action = "charge"
elif person_ahead:
    action = "slow_down"
else:
    action = "move_forward"

print(action)`,
        note: `Two facts in, one action out. The first test fails, the second succeeds, so the robot slows down — slide 28's rule system with the conditions spelled out.`,
      },
      questions: [
        {
          id: "w0.q11",
          tag: "Code reading",
          type: "mcq",
          marks: 1,
          prompt: `Trace the listing above line by line. What is printed?`,
          options: [
            {
              text: `slow_down`,
              correct: true,
              why: `Correct. battery_low is False, so the first branch is skipped; person_ahead is True, so slow_down is assigned and then printed.`,
            },
            {
              text: `charge`,
              correct: false,
              why: `charge requires battery_low to be True, and the first line sets it to False.`,
            },
            {
              text: `move_forward`,
              correct: false,
              why: `The else branch runs only when both tests fail, and person_ahead is True.`,
            },
            {
              text: `charge and then slow_down`,
              correct: false,
              why: `if/elif takes exactly one branch; tests after a match are not even evaluated.`,
            },
          ],
          explain: `Reading an if/elif/else is a matter of checking the tests in order and stopping at the first True. That habit is what makes the rule-system code in the rest of the course readable.`,
        },
        {
          id: "w0.q12",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `In slide 30, what does the condition <code>while queue:</code> mean?`,
          options: [
            {
              text: `Keep looping as long as the queue still holds at least one item.`,
              correct: true,
              why: `Correct, and that is the slide's own note: as long as there are still items in the queue. Once the queue is empty the test fails and the loop ends.`,
            },
            {
              text: `Run the body exactly once, then continue.`,
              correct: false,
              why: `That describes no Python loop. while repeats until its condition fails.`,
            },
            {
              text: `Loop until the variable queue is deleted.`,
              correct: false,
              why: `Nothing is deleted. Items leave through pop(0) and the test eventually fails.`,
            },
            {
              text: `Loop while the graph still has edges.`,
              correct: false,
              why: `The condition tests one variable, queue, not the graph structure.`,
            },
          ],
          explain: `while checks before each pass. Because the body removes one node per pass, the queue shrinks — and break at the goal is the second way out. Every search algorithm in the following weeks is this loop plus a queue.`,
        },
      ],
    },

    {
      id: "s3",
      num: "03",
      title: "Reading AI code with what you now have",
      goal: "Read the course's AI listings line by line — the delivery map, the heap pop and sigmoid — and name the variables worth watching while debugging.",
      exam: "Paper C · IV.2–IV.3 — reading a ranking over a dict and a one-step value update",
      slides: [
        { n: 33, cap: "The delivery map as a dict of lists of tuples" },
        { n: 34, cap: "heapq: why UCS always pops the lowest cost" },
        { n: 35, cap: "math: sigmoid gives a probability" },
        { n: 39, cap: "Which variables matter in search, probability, learning" },
      ],
      flow: [
        { p: `Slide 33 stores the whole map in one dict. Keys are places, values are lists of <code>(neighbour, cost)</code> tuples, so <code>graph["S"]</code> answers both questions at once: where can I go, and what does it cost. This is the data structure every search algorithm in the course reads.` },
        { slide: 33, cap: "The delivery map as a dict of lists of tuples" },
        { p: `Slide 34 uses the same heap ordering twice over: push three routes with costs 10, 9 and 11, then pop once. What comes out is the 9-cost route, because a heap keeps the smallest item on top. The slide's point is that UCS can always expand the lowest total cost without you implementing a priority queue.` },
        { slide: 34, cap: "heapq: why UCS always pops the lowest cost" },
        { p: `Slide 35 adds <code>math</code> to the toolkit: sigmoid turns any number into a value between 0 and 1, which is why the slide calls it a classification probability and says it prepares Week 8. You are not asked to derive it here, only to know that the output is a probability.` },
        { slide: 35, cap: "math: sigmoid gives a probability" },
        { p: `Slide 39 is the summary slide for debugging AI code: in search, watch <code>frontier / pq</code>, <code>visited</code> and <code>cost / path</code>; in probability, watch <code>p_rain</code>, <code>utility</code> and <code>EU(action)</code>; in learning, watch <code>w, b</code>, <code>y_hat / p</code> and <code>loss / gradient</code>. Debugging is not random clicking, it is checking whether those variables change as expected.` },
        { slide: 39, cap: "Which variables matter in search, probability, learning" },
      ],
      keypoints: [
        `<b>A map is a dict of lists of tuples.</b> Look up a node, get its neighbours with costs.`,
        `<b>heapq guarantees the cheapest entry comes out first,</b> and that guarantee is the core of UCS.`,
        `<b>sigmoid squeezes any number into the range 0 to 1,</b> so the output can be read as a probability.`,
        `<b>Each algorithm family has two or three variables worth watching,</b> and slide 39 names them.`,
      ],
      code: {
        file: "lesson_heapq.py",
        lines: "lines 4–12",
        lang: "python",
        src: `import heapq

pq = []

heapq.heappush(pq, (10, "S-A-C-G"))
heapq.heappush(pq, (9, "S-B-E-D-G"))
heapq.heappush(pq, (11, "S-B-C-G"))

print(heapq.heappop(pq))`,
        note: `Push 10, then 9, then 11, and the first pop returns (9, "S-B-E-D-G") — running the file confirms it. The heap sorts on the tuple's first element, the total cost, which is what UCS needs.`,
      },
      questions: [
        {
          id: "w0.q13",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `Using the map below, what does <code>graph["S"]</code> return?`,
          code: {
            file: "lesson_graph.py",
            lines: "lines 4–12",
            lang: "python",
            src: `graph = {
    "S": [("A", 2), ("B", 3)],
    "A": [("C", 2)],
    "B": [("C", 2), ("E", 2)],
    "C": [("D", 4), ("G", 6)],
    "E": [("D", 2)],
    "D": [("G", 2)],
    "G": []
}`,
          },
          options: [
            {
              text: `[("A", 2), ("B", 3)]`,
              correct: true,
              why: `Correct. The value stored under the key S is the list of its neighbours, each as a tuple of neighbour and edge cost.`,
            },
            {
              text: `("A", 2)`,
              correct: false,
              why: `That is only the first neighbour. The value is the whole list, and the tuple is one element inside it.`,
            },
            {
              text: `["A", "B"]`,
              correct: false,
              why: `That would discard the costs, and slide 33 keeps the cost in the same tuple as the neighbour.`,
            },
            {
              text: `A KeyError, because S is only a value and not a key.`,
              correct: false,
              why: `S is the first key of the dict, so the lookup succeeds and returns its list.`,
            },
          ],
          explain: `Keys are places, values are lists of (neighbour, cost) tuples, and the goal node G maps to an empty list because it has no outgoing edge. Reading a nested structure like this is the skill the rest of the course assumes.`,
        },
        {
          id: "w0.q14",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `The sigmoid code on slide 35 is run with <code>z = 1.0</code>. What does <code>round(p, 3)</code> print?`,
          answer: 0.731,
          tol: 0.001,
          unit: "probability",
          steps: [
            "sigmoid(1.0) = 1 / (1 + e^(-1.0))",
            "e^(-1) = 0.3678794",
            "1 / 1.3678794 = 0.7310586",
            "round(0.7310586, 3) = 0.731",
          ],
          explain: `The result lies between 0 and 1, which is why slide 35 calls it a classification probability. The course file lesson_sigmoid.py, built from the same slide, prints 0.731.`,
        },
      ],
    },
  ],
};
