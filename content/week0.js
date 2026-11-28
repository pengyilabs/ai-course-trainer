/* Week 0 — Python from Zero.
   All slide images come from the professor's own Week 0 deck (50 pages).
   All code is quoted from the small course scripts in the course folder, with line numbers. */

window.WEEK0 = {
  id: "week0",
  n: 0,
  title: "Python from Zero",
  date: "",
  tagline:
    "Before an AI algorithm can run, three programs have to agree about which Python is executing your file. Week 0 builds that agreement, then uses it to read the course code.",
  chips: ["50 professor slides", "6 steps", "14 checks", "Python setup"],
  objectives: [
    "Install the environment — Anaconda, then VS Code with the Python extension — and select the ai_course interpreter, so that the interpreter, not the editor, is what runs your file.",
    "Run a course file, read the output and the (ai_course) prompt, then change one or two values and run it again.",
    "Set a breakpoint, step through a program with F5 and F10, and inspect the variables as they change.",
    "Name the robot's state with Python's types: a bool as a bit, a list for a path, a tuple for an edge, a dict for lookup, a set for what has been visited.",
    "Read if/for/while, package actions in a def, and import math and heapq the way the course code does.",
    "Read the course's AI code line by line — the delivery map, heapq and sigmoid — and know which variables to watch.",
  ],
  sections: [
    {
      id: "s1",
      num: "01",
      title: "What actually runs your code — and how to set it up",
      goal: "Create the ai_course environment, make VS Code use it, and prove the choice with sys.executable, so you know the interpreter — not the editor — is running your file.",
      slides: [
        { n: 1, cap: "Week 0 goal: install, run, edit — not become a programmer" },
        { n: 2, cap: "Why Anaconda, and why one environment called ai_course" },
        { n: 3, cap: ".py file → interpreter → output" },
        { n: 4, cap: "Installation route and the order of the steps" },
        { n: 8, cap: "conda create, activate, verify" },
        { n: 15, cap: "Python: Select Interpreter" },
        { n: 16, cap: "check_env.py proves which interpreter ran" },
      ],
      body: [
        `Slide 1 states the target plainly: you do not need to become a programmer first. You need to install the environment, run the course code, understand the key statements, and make small edits. Every week after this one assumes those four steps already work.`,
        `Slide 3 answers the question of what is actually running. A <code>.py</code> file is only text on disk. The <b>Python interpreter</b> reads that text, executes the statements and prints the results. <b>VS Code</b> is the editor that writes, runs and debugs the file — it is not Python itself. The <b>conda environment</b> decides which Python and which packages are used behind the scenes.`,
        `Slide 2 gives the reason for Anaconda. Beginners get lost between where Python is installed, where packages are installed, and which interpreter VS Code picked. Anaconda brings Python, conda environments, the common scientific packages and the Navigator GUI together in one box. The course then uses exactly one environment, <code>ai_course</code>, so that every student runs the same code on the same stack. Anaconda is the toolbox; <code>ai_course</code> is the drawer reserved for this course.`,
        `Slide 4 fixes the order: download and install Anaconda, create <code>ai_course</code>, then download VS Code, install the Python extension, and only then select the interpreter. Doing it in that order means VS Code is hunting for an environment that already exists. The slide also asks for one folder with an English path, for example <code>D:\\AI_course</code>, holding every assignment file.`,
        `Slide 8 gives the four command-line steps. <code>conda create -n ai_course python=3.12</code> creates the environment, <code>conda activate ai_course</code> enters it, <code>python --version</code> confirms Python is available, and <code>conda info --envs</code> lists the environments with an asterisk on the current one. Slide 9 shows the Navigator route to the same result: Environments, Create, name it <code>ai_course</code>, pick the Python version.`,
        `Slide 15 is the step students skip, and the slide labels it the most common mistake. Click the Python version at the bottom right, or press Ctrl + Shift + P and type <code>Python: Select Interpreter</code>, then choose the entry containing <code>ai_course</code>. After that the bottom right shows <code>ai_course</code> or its full path.`,
        `Slide 16 turns the selection into something you can check: a two-line script that prints the Python version and <code>sys.executable</code>, the full path of the interpreter that actually ran the file.`,
      ],
      keypoints: [
        `<b>Three parts, three jobs.</b> The editor writes, the interpreter executes, the environment supplies the interpreter and the packages.`,
        `<b>VS Code is not Python.</b> Reinstalling the editor does not change which interpreter runs your file.`,
        `<b>One environment for everyone.</b> Running in <code>ai_course</code> is what makes your output comparable to the professor's.`,
        `<b>Order is load-bearing.</b> Create the environment before you point VS Code at it.`,
        `<b><code>-n</code> names the environment, <code>python=3.12</code> pins the interpreter.</b> <code>python --version</code> is the first proof that it works.`,
        `<b>A "package not found" error is usually the wrong interpreter,</b> not a missing package — slide 15 says to check the selection first.`,
        `<b><code>sys.executable</code> never lies.</b> If the path has no <code>ai_course</code> in it, the run did not happen in the course environment.`,
      ],
      code: {
        file: "check_env.py",
        lines: "lines 1–5",
        lang: "python",
        src: `import sys
import platform

print("Python version:", platform.python_version())
print("Interpreter path:", sys.executable)`,
        note: `Run it and read the second line. On the machine used to build this page it prints /Users/robmoya/anaconda3/bin/python3 — a plain anaconda3 path with no envs/ai_course in it, which is base. That is exactly the output slide 16 sends you back to interpreter selection for.`,
      },
      questions: [
        {
          id: "w0.q1",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `A student says: "VS Code is running my Python." Which sentence corrects this most precisely?`,
          options: [
            {
              text: `VS Code is only the editor; the Python interpreter executes the statements, and the conda environment decides which interpreter and packages are used.`,
              correct: true,
              why: `Correct. That is the three-part picture on slide 3: editor, interpreter, environment.`,
            },
            {
              text: `VS Code contains its own copy of Python, so the environment does not matter.`,
              correct: false,
              why: `No. VS Code has no Python inside it; it calls whichever interpreter you selected (slide 15).`,
            },
            {
              text: `The conda environment executes the code, and Python only stores the packages.`,
              correct: false,
              why: `Reversed. The environment provides an interpreter; the interpreter is the thing that executes.`,
            },
            {
              text: `Anaconda executes the .py file line by line while VS Code prints the output.`,
              correct: false,
              why: `Anaconda installs and manages environments. Execution belongs to the interpreter inside the active environment.`,
            },
          ],
          explain: `Slide 3 separates the three jobs. When something goes wrong, the question "which of the three is wrong?" solves it faster than reading the code again.`,
        },
        {
          id: "w0.q2",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `"This week expects students to become programmers before they can run any AI code."`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `Slide 1 says the opposite: students do not need to become programmers first.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. The four required skills are install, select the environment, run, and debug — plus small edits.`,
            },
          ],
          explain: `Slide 1 lists the goal as install, run, understand key statements, edit a little. Slide 50 closes the deck with the same five words: can install, can select environment, can run, can debug, can make small edits.`,
        },
        {
          id: "w0.q3",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `What does <code>conda create -n ai_course python=3.12</code> do?`,
          options: [
            {
              text: `It creates a conda environment named ai_course containing Python 3.12.`,
              correct: true,
              why: `Correct. <code>-n</code> names the environment and <code>python=3.12</code> pins the interpreter inside it (slide 8).`,
            },
            {
              text: `It creates a folder called ai_course where your .py files are saved.`,
              correct: false,
              why: `No. The environment lives in Anaconda's envs directory. Code lives in the course folder such as D:\\AI_course (slide 13).`,
            },
            {
              text: `It reinstalls Anaconda, replacing the previous installation.`,
              correct: false,
              why: `Anaconda is already installed at that point. This command only adds one environment to it.`,
            },
            {
              text: `It writes a Python script that must then be executed once.`,
              correct: false,
              why: `No file is produced. conda creates an environment and registers it so <code>conda activate</code> can find it.`,
            },
          ],
          explain: `The command-line method is the recommended one (slide 8) because it works identically on every machine, while the Navigator route on slide 9 is only an alternative for a first look.`,
        },
        {
          id: "w0.q4",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `The check from slide 16 is below. Which output line proves that VS Code used the course environment?`,
          code: {
            file: "check_env.py",
            lines: "lines 1–5",
            lang: "python",
            src: `import sys
import platform

print("Python version:", platform.python_version())
print("Interpreter path:", sys.executable)`,
          },
          options: [
            {
              text: `Interpreter path: /.../anaconda3/envs/ai_course/bin/python`,
              correct: true,
              why: `Correct. <code>sys.executable</code> is the interpreter that actually ran the file, and this path contains envs/ai_course.`,
            },
            {
              text: `Python version: 3.12.7`,
              correct: false,
              why: `Any 3.12 installation prints a version, base included. The version does not identify the environment.`,
            },
            {
              text: `Interpreter path: /.../anaconda3/bin/python`,
              correct: false,
              why: `That path has no envs/ai_course in it, so the run happened in base. Reselect the interpreter.`,
            },
            {
              text: `Nothing at all, because the script has no main function.`,
              correct: false,
              why: `Python does not need a main function. Both print calls run as soon as the file is executed.`,
            },
          ],
          explain: `Slide 16: the output path should contain ai_course or Anaconda/envs. Reading the second line is enough, and slide 16 asks you to keep one screenshot of this output, because it reveals environment problems in seconds.`,
        },
      ],
    },

    {
      id: "s2",
      num: "02",
      title: "Run it, and read the prompt",
      goal: "Run a course file three ways and read both the output and the terminal prompt, so you can tell a run in (ai_course) from a run in base.",
      exam: "Paper C · IV.1–IV.3 — running the code you must read, and writing its printed output",
      slides: [
        { n: 17, cap: "Three ways to run a Python file" },
        { n: 18, cap: "First program: hello_ai.py" },
        { n: 19, cap: "(base) versus (ai_course) before the prompt" },
      ],
      body: [
        `Slide 17 lists three ways to run a file: the Run button at the upper right, right-click then "Run Python File in Terminal", or typing <code>python week01_rule.py</code> in the terminal. The slide recommends the button for beginners and the terminal command once you are comfortable.`,
        `Slide 18 is the first program, two print calls, and the slide insists you do not skip it: absolute beginners need an early success. Two lines of output mean Python and VS Code basically work. No output means the file is probably unsaved, or the interpreter is wrong — in that order.`,
        `Slide 19 explains the text in front of the terminal prompt. <code>(base)</code> is Anaconda's default environment and is not an error; <code>(ai_course)</code> is the course environment, and assignment code should run there. <code>conda activate ai_course</code> switches, and the prefix changes.`,
      ],
      keypoints: [
        `<b>Three routes, one result.</b> Run button, right-click run, or the terminal command.`,
        `<b>Silence is information:</b> check that the file is saved, then check the interpreter.`,
        `<b><code>(base)</code> is normal, not a failure.</b> The prefix only tells you which environment the terminal is in.`,
      ],
      code: {
        file: "hello_ai.py",
        lines: "lines 1–2",
        lang: "python",
        src: `print("Hello, AI course!")
print("I can run Python programs now.")`,
        note: `Two print calls give two lines of output — the complete success test of slide 18. Nothing here depends on packages, so a failure can only be the save state, the file path, or the interpreter.`,
      },
      questions: [
        {
          id: "w0.q5",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `You press Run and the terminal shows no output at all. Following slide 18, what do you check first?`,
          options: [
            {
              text: `Whether the file is saved, then which interpreter is selected.`,
              correct: true,
              why: `Correct. That is the order slide 18 gives for a run with no output.`,
            },
            {
              text: `Reinstall Anaconda from the official site.`,
              correct: false,
              why: `A silent terminal is almost never a broken installation, and reinstalling throws away a working setup.`,
            },
            {
              text: `Install numpy, because a missing package may block the output.`,
              correct: false,
              why: `hello_ai.py imports nothing. A missing package raises ModuleNotFoundError instead of printing nothing.`,
            },
            {
              text: `Create a second environment with a different Python version.`,
              correct: false,
              why: `The version is fixed at 3.12 by the course; the two realistic causes here are an unsaved file or a wrong interpreter.`,
            },
          ],
          explain: `Slide 18: if there is no output, first check whether the file is saved, then check the interpreter. Slide 40 repeats the same order as a checklist before asking the teaching assistant.`,
        },
        {
          id: "w0.q6",
          tag: "Code reading",
          type: "mcq",
          marks: 1,
          prompt: `The <code>hello_ai.py</code> listing in this section is run unchanged. What appears in the terminal?`,
          options: [
            {
              text: `Two lines: Hello, AI course! and then I can run Python programs now.`,
              correct: true,
              why: `Correct. Two print calls, each ending with a newline, so two lines in that order.`,
            },
            {
              text: `One line, because the two print calls are joined together.`,
              correct: false,
              why: `print adds a line break after each call; there are two calls, so two lines.`,
            },
            {
              text: `Nothing, because the file defines no function.`,
              correct: false,
              why: `A script runs from the first line down. No function definition is required.`,
            },
            {
              text: `A SyntaxError on line 1, because the string is not assigned to a variable.`,
              correct: false,
              why: `A print call with a string argument is valid Python. SyntaxError means a missing bracket, colon or quote (slide 23).`,
            },
          ],
          explain: `This is the deck's deliberately trivial program: its purpose is a first success, not a lesson in syntax.`,
        },
      ],
    },

    {
      id: "s3",
      num: "03",
      title: "Debugging: slow the program down",
      goal: "Set a breakpoint, step through a short program with F5 and F10, and read the variables as they change.",
      exam: "Paper C · IV.1 — explaining why the second print differs, by watching the variable change",
      slides: [
        { n: 20, cap: "What debugging is: watch variables change" },
        { n: 21, cap: "Breakpoints, F5, F10, F11, Shift + F5" },
        { n: 22, cap: "The cost / path example with a breakpoint" },
        { n: 23, cap: "Four common errors, and the order to read them" },
      ],
      body: [
        `Slide 20 defines debugging as slowing the program down until you can see each step: set a breakpoint, start debugging, stop at the breakpoint, step through, inspect variables. The slide then makes the link to the rest of the course — AI algorithms are not about memorising code but about understanding how queues, costs, probabilities and parameters change.`,
        `Slide 21 lists the keys. Click left of a line number to place a red dot, press F5 to start, F10 to run the next line without entering a function, F11 to step into a function, Shift + F5 to stop. The Variables panel on the left shows current values and the Debug Console evaluates expressions while the program is paused.`,
        `Slide 22 makes it concrete with seven statements. Set a breakpoint at line 4 or line 7 and press F10: <code>cost</code> goes 0 → 3 → 5 while <code>path</code> grows from <code>["S"]</code> to <code>["S", "B", "E"]</code>. The slide says this directly prepares the understanding of UCS and planning.`,
        `Slide 23 names the four errors you will actually hit: SyntaxError (missing bracket, colon or quote), IndentationError (the body under if, for or def must be indented), NameError (misspelled or undefined variable), ModuleNotFoundError (package missing, or wrong interpreter). The troubleshooting order is: save the file, select the right interpreter, read the last line of the error, then look at the line it names.`,
      ],
      keypoints: [
        `<b>Debugging is slow motion, not guessing.</b> The point is to see values, not to stare at the code.`,
        `<b>F5 starts, F10 steps over, F11 steps into, Shift + F5 stops.</b> The course mainly uses F5 and F10.`,
        `<b>Read the last line of the traceback first.</b> It names the error type and the line that caused it.`,
        `<b>ModuleNotFoundError has two causes</b> — missing package or wrong environment — and the slide checks the environment first.`,
      ],
      code: {
        file: "lesson_debug.py",
        lines: "lines 4–13",
        lang: "python",
        src: `cost = 0
path = ["S"]

cost = cost + 3
path.append("B")

cost = cost + 2
path.append("E")

print(cost, path)`,
        note: `These are the seven statements of slide 22. Break at line 4 and press F10 four times: cost moves 0 → 3 → 5 and path grows to ["S", "B", "E"], which is exactly what the final print shows.`,
      },
      questions: [
        {
          id: "w0.q7",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `Break at line 4 of <code>lesson_debug.py</code> and step with F10, watching <code>cost</code>. What number does the last line print for <code>cost</code>?`,
          answer: 5,
          tol: 0,
          unit: "cost",
          steps: [
            "line 4: cost = 0",
            "line 7: cost = 0 + 3 = 3",
            "line 10: cost = 3 + 2 = 5",
            "line 13 prints 5 and ['S', 'B', 'E']",
          ],
          explain: `The two increments accumulate; changing path does not touch cost. Running the file confirms the output 5 ['S', 'B', 'E'], which is also the number you would read in the Variables panel.`,
        },
        {
          id: "w0.q8",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `In the VS Code debugger, what is the difference between F10 and F11?`,
          options: [
            {
              text: `F10 runs the next line and stays at the current level; F11 steps into the function called on that line.`,
              correct: true,
              why: `Correct. Slide 21: F10 is the next line without entering a function, F11 steps into it.`,
            },
            {
              text: `F10 starts debugging and F11 stops it.`,
              correct: false,
              why: `Starting is F5 and stopping is Shift + F5.`,
            },
            {
              text: `F10 places a breakpoint and F11 removes it.`,
              correct: false,
              why: `Breakpoints are placed by clicking left of the line number, not with a function key.`,
            },
            {
              text: `F10 restarts the program and F11 opens the Variables panel.`,
              correct: false,
              why: `Neither key does those things. The Variables panel is already open on the left while debugging.`,
            },
          ],
          explain: `F10 treats the called function as a single step; F11 enters it so you can inspect its local variables. Slide 21 tells you to explain F11 lightly, because F10 is what most of the course needs.`,
        },
      ],
    },

    {
      id: "s4",
      num: "04",
      title: "Names for state: variables, bits, lists, tables",
      goal: "Give the robot's state a name in Python — a bool as a bit, a list for a path, a tuple for an edge, a dict for lookup, a set for what has been visited.",
      exam: "Paper C · IV.1–IV.2 — dict literals and lookups, tuples, and the dict comprehension",
      slides: [
        { n: 24, cap: "Variables: place, cost, has_package" },
        { n: 25, cap: "bool as a bit: True = 1, False = 0" },
        { n: 26, cap: "list changes, tuple stays fixed" },
        { n: 27, cap: "dict looks up by name, set remembers what was seen" },
      ],
      body: [
        `Slide 24 gives a name to information: <code>place = "S"</code>, <code>cost = 0</code>, <code>has_package = False</code>. A string holds a place name, a number holds a cost, and a boolean holds a single yes/no fact. The slide asks you to read these three as the state of a delivery robot, not as abstract types.`,
        `Slide 25 turns the boolean into a bit: True is 1 and False is 0. Several state bits together describe the whole situation, and <code>if has_package and at_goal:</code> asks both at once. This is the first appearance of a state representation, which is what Week 1 builds on.`,
        `Slide 26 separates the two sequence types. A list can change, so it is the natural container for a path: <code>path = ["S", "B", "E"]</code>, then <code>path.append("D")</code>. A tuple usually stays fixed, so it fits an edge such as <code>("B", "E", 2)</code>.`,
        `Slide 27 adds the two container types that AI code leans on most. A dict is an information table — <code>state["place"]</code> finds a value by name. A set records nodes already seen: <code>visited.add("S")</code> and later <code>"S" in visited</code> answers instantly. The slide's summary is worth keeping: dict finds state, set prevents repetition.`,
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
      id: "s5",
      num: "05",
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
      body: [
        `Slide 28 is the Python form of a rule system: condition, then action. <code>battery_low</code> first, <code>person_ahead</code> second, otherwise move forward. The order of the tests is part of the rule — charging outranks slowing down here.`,
        `Slide 29 is the for loop, and the slide explains why AI needs it: AI often evaluates several candidate actions instead of only one. A for loop means process them one by one, so <code>for action in actions:</code> prints each route as it is evaluated.`,
        `Slide 30 is the while loop, and this is the shape of every search algorithm in the course: while the queue is not empty, keep going. <code>queue.pop(0)</code> takes the front node, and <code>break</code> stops the loop early, for example when the goal node is reached.`,
        `Slide 31 wraps a set of actions into a tool: <code>def score_path(cost): return -cost</code>. Input, output, and a name you can reuse. Slide 32 then imports what the course borrows from Python itself — <code>math</code> for exponentials and probability, <code>heapq</code> for the priority queue that UCS and A* run on.`,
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
      id: "s6",
      num: "06",
      title: "Reading AI code with what you now have",
      goal: "Read the course's AI listings line by line — the delivery map, the heap pop and sigmoid — and name the variables worth watching while debugging.",
      exam: "Paper C · IV.2–IV.3 — reading a ranking over a dict and a one-step value update",
      slides: [
        { n: 33, cap: "The delivery map as a dict of lists of tuples" },
        { n: 34, cap: "heapq: why UCS always pops the lowest cost" },
        { n: 35, cap: "math: sigmoid gives a probability" },
        { n: 39, cap: "Which variables matter in search, probability, learning" },
      ],
      body: [
        `Slide 33 stores the whole map in one dict. Keys are places, values are lists of <code>(neighbour, cost)</code> tuples, so <code>graph["S"]</code> answers both questions at once: where can I go, and what does it cost. This is the data structure every search algorithm in the course reads.`,
        `Slide 34 uses the same heap ordering twice over: push three routes with costs 10, 9 and 11, then pop once. What comes out is the 9-cost route, because a heap keeps the smallest item on top. The slide's point is that UCS can always expand the lowest total cost without you implementing a priority queue.`,
        `Slide 35 adds <code>math</code> to the toolkit: sigmoid turns any number into a value between 0 and 1, which is why the slide calls it a classification probability and says it prepares Week 8. You are not asked to derive it here, only to know that the output is a probability.`,
        `Slide 39 is the summary slide for debugging AI code: in search, watch <code>frontier / pq</code>, <code>visited</code> and <code>cost / path</code>; in probability, watch <code>p_rain</code>, <code>utility</code> and <code>EU(action)</code>; in learning, watch <code>w, b</code>, <code>y_hat / p</code> and <code>loss / gradient</code>. Debugging is not random clicking, it is checking whether those variables change as expected.`,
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
