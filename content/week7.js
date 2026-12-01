/* Week 7 — Machine Learning & Neural Networks.
   All slide images come from the professor's own Week 7 deck (36 pages).
   All code is quoted from ai_week7_neural_networks.py, with line numbers.
   All printed numbers below were produced by running that file (matplotlib Agg). */

window.WEEK7 = {
  id: "week7",
  n: 7,
  title: "Machine Learning & Neural Networks",
  date: "",
  tagline:
    "Weeks 1–6 wrote the rules by hand. This week the rules come out of the delivery records: predict, measure the loss, and let the gradient move the parameters.",
  chips: ["36 professor slides", "8 steps", "22 checks", "1 Python project"],
  objectives: [
    "Predict delivery time and risk from historical data.",
    "Understand parameter updates in supervised learning.",
    "Move from linear models to neural networks.",
    "Learn input-to-output mappings from labelled data, and let a loss function measure the prediction error.",
    "Update parameters with the loss gradients by gradient descent, and compute those gradients efficiently with backpropagation.",
  ],
  sections: [
    {
      id: "s1",
      num: "01",
      title: "Learning is a loop, not a rule",
      goal: "Describe the supervised-learning loop — predict, compare, update — separate features x and labels y from the parameters θ, and give the train, validation and test sets their three jobs.",
      exam: "Paper C · V.2(c) — prediction → loss → gradient → update, the four stages to outline (3 marks)",
      slides: [
        { n: 2, cap: "Where Week 7 fits" },
        { n: 3, cap: "Data, model, loss, update" },
        { n: 4, cap: "The seven-step learning process" },
        { n: 5, cap: "Features, labels and the model" },
        { n: 6, cap: "Train / validation / test" },
      ],
      flow: [
        { p: `Every earlier week produced its rules by hand. Search had a goal test and a successor function; logic had clauses; Week 6 had a reward table. Week 7 changes the source: the rules are <b>fitted to delivery records</b>, and everything else follows from one relationship — <code>Data + Model + Loss + Update = Learning</code>.` },
        { slide: 2, cap: "Where Week 7 fits" },
        { p: `The week's tasks take inputs such as distance, weather, crowd, battery and slope, with delivery time, route risk and nonlinear decisions as outputs.` },
        { slide: 3, cap: "Data, model, loss, update" },
        { p: `The learning loop has seven steps, but only three of them are the engine: <b>predict</b> (input x, produce <code>y_hat</code>), <b>compare</b> (score the prediction with a loss <code>L(y_hat, y)</code>), <b>update</b> (move each parameter a little in the direction that lowers the loss). Step 7 is “repeat until the error decreases” — nothing else in the week is new machinery, only variations on that loop.` },
        { slide: 4, cap: "The seven-step learning process" },
        { p: `The vocabulary rests on a distinction examiners check. <b>Features</b> x are what the robot measures: <code>x = [d, rain, crowd, slope]</code>. A <b>label</b> y is the answer in the historical record: 18.5 minutes, or high-risk, or not on time. <b>Parameters</b> θ are what training changes — never the features, never the labels. The model is the function <code>y_hat = f(x; θ)</code>, and “training” is nothing more than searching for good θ.` },
        { slide: 5, cap: "Features, labels and the model" },
        { p: `The data splits three ways, and each split has one job. The <b>training set</b> updates parameters. The <b>validation set</b> chooses between models and tunes settings. The <b>test set</b> is used once, for the final objective number. The practical consequence is a warning: if you keep tuning until the test score looks good, that score has stopped being an estimate of anything.` },
        { slide: 6, cap: "Train / validation / test" },
      ],
      keypoints: [
        `<b>Features are given, parameters are learned.</b> Confusing the two is the most common Week 7 error in writing.`,
        `<b>The loop is predict → compare → update,</b> and it is driven by the error, not by the label.`,
        `<b>Three sets, three jobs.</b> Tuning on the test set silently turns it into a second validation set.`,
        `The week's summary line: <b>learning means tuning parameters to improve predictions.</b>`,
      ],
      code: {
        file: "ai_week7_neural_networks.py",
        lines: "lines 10–19",
        lang: "python",
        src: `def make_route_data(n=220, seed=7):
    rng = np.random.default_rng(seed)
    x1 = rng.uniform(-2.5, 2.5, n)   # road difficulty
    x2 = rng.uniform(-2.5, 2.5, n)   # weather / crowd difficulty
    r = np.sqrt((x1 - 0.2) ** 2 + (x2 + 0.1) ** 2)
    y = ((r < 1.25) | ((x1 > 0.8) & (x2 > 0.6))).astype(float)
    flip = rng.choice(n, size=18, replace=False)
    y[flip] = 1 - y[flip]
    X = np.c_[x1, x2]
    return X, y.reshape(-1, 1)`,
        note: `Two features, 220 records, one binary label. The label is 1 inside a disc of radius 1.25 centred at (0.2, −0.1), <i>plus</i> the corner where both coordinates are large — then 18 labels are flipped at random. That shape matters later: a disc cannot be separated from its surroundings by a straight line.`,
      },
      questions: [
        {
          id: "w7.q1",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“It is fine to keep tuning the model against the test set, as long as you never train on it.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `Not training on it is necessary but not sufficient. The point is about tuning, not only about fitting.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. Repeated tuning on the test set makes the final result unreliable — that is the stated rule.`,
            },
          ],
          explain: `Every time you adjust something after looking at the test score, information from the test set leaks into the model. Use validation for choices, the test set once, at the end.`,
        },
        {
          id: "w7.q2",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `In the project, which of these is a <b>label</b> rather than a feature or a parameter?`,
          options: [
            {
              text: `The recorded delivery time of 18.5 minutes for one past trip.`,
              correct: true,
              why: `Correct. The label is the answer in the historical record, y. Training never changes it.`,
            },
            {
              text: `The distance from the depot to the library.`,
              correct: false,
              why: `That is an input the robot measures — a feature, part of x.`,
            },
            {
              text: `The weight w inside the linear model.`,
              correct: false,
              why: `That is a parameter θ, the thing training changes.`,
            },
            {
              text: `The learning rate of 0.08.`,
              correct: false,
              why: `That is a training setting (a hyperparameter), not an example in the data at all.`,
            },
          ],
          explain: `Three columns sort the vocabulary: features x (distance, rain, crowd, slope), label y (time, high-risk, on-time), model f with parameters θ. A label belongs to a record; a parameter belongs to the model.`,
        },
      ],
    },

    {
      id: "s2",
      num: "02",
      title: "Regression and mean squared error",
      goal: "Predict a delivery time as a continuous value with y_hat = wᵀx + b, and score how close that line is with mean squared error.",
      exam: "Paper C · I.9 + V.2(b) — predicting minutes is regression; comparing two predicted times (2 + 3 marks)",
      slides: [
        { n: 7, cap: "Regression: predict delivery time" },
        { n: 8, cap: "MSE: why square the error" },
      ],
      flow: [
        { p: `A <b>regression</b> outputs a continuous value — for example “predicted time = 18.3 min”. The model is a line (or a hyperplane in more dimensions): <code>y_hat = w^T x + b</code>. The weights w say how much each feature moves the prediction, and b is the value when every feature is zero.` },
        { slide: 7, cap: "Regression: predict delivery time" },
        { p: `To train it we need a number that says how bad the current line is. That is <b>mean squared error</b>:` },
        { p: `<p class="formula">L = (1/n) Σ (y_hat<sub>i</sub> − y<sub>i</sub>)<sup>2</sup></p>` },
        { slide: 8, cap: "MSE: why square the error" },
        { p: `There are three reasons for the square. Errors in either direction count (a −3 minute error is as bad as +3). Squaring penalises large errors more, so the fit chases the big misses. And the goal is stated in one phrase: minimise the average error.` },
        { p: `A small example is worth doing once by hand. True time 20, predicted 17, so error = −3 and squared error = 9. Note that a squared error is in <i>minutes squared</i>, which is why the printed loss is not “minutes” — MSE is a training signal, not a report you would show a dispatcher.` },
        { p: `The mean over n records is what turns a per-trip error into a loss for the whole dataset. In the project's first epoch the per-trip errors are tiny — the weights are still random — and the full-dataset MSE is 0.3760.` },
      ],
      keypoints: [
        `<b>Regression predicts a number,</b> so its loss compares numbers: (prediction − truth)².`,
        `<b>Squaring does two jobs:</b> it removes the sign, and it makes large errors dominate the average.`,
        `<b>MSE is an average over records,</b> hence the 1/n — the loss does not grow just because the dataset is bigger.`,
      ],
      questions: [
        {
          id: "w7.q3",
          tag: "Concept",
          type: "mcq",
          marks: 1,
          prompt: `Why does the loss square each error instead of simply averaging the errors?`,
          options: [
            {
              text: `Because positive and negative errors would cancel, and because squaring makes big misses count for more.`,
              correct: true,
              why: `Correct — those are the first two reasons for squaring the error.`,
            },
            {
              text: `Because squaring makes the loss a probability.`,
              correct: false,
              why: `MSE is not a probability and is not bounded by 1.`,
            },
            {
              text: `Because the errors are always positive.`,
              correct: false,
              why: `They are not: over-predicting gives a negative error, exactly as the −3 example shows.`,
            },
            {
              text: `Because it makes the loss independent of the number of records.`,
              correct: false,
              why: `That is the job of the 1/n factor, not of the square.`,
            },
          ],
          explain: `Unsquared errors of +3 and −3 add to 0, which would call a terrible model perfect. Squaring turns both into 9, and turns a 10-minute miss into 100 — four times the penalty of a 5-minute miss, not twice.`,
        },
        {
          id: "w7.q4",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `At epoch 0 the file's linear model predicts <code>y_hat = [−0.0599, 0.1548, 0.0429]</code> for the first three records, whose labels are <code>y = [0, 0, 1]</code>. Compute the MSE over these three records only. Give 4 decimals.`,
          answer: 0.3145,
          tol: 0.001,
          unit: "MSE",
          steps: [
            "(−0.0599 − 0)² = 0.0036",
            "(0.1548 − 0)² = 0.0240",
            "(0.0429 − 1)² = (−0.9571)² = 0.9160",
            "sum = 0.9436",
            "MSE = 0.9436 / 3 = 0.3145",
          ],
          explain: `The third record dominates: one large miss (0.9160) is twenty-five times the smallest square (0.0036). Over all 220 records the same epoch gives 0.3760, which is the number the program prints.`,
        },
      ],
      pointer: {
        step: 7,
        tag: "Homework",
        title: "Chapter 7, bullets 1 and 2 start here",
        text: "The file ships with model = \"linear\": loss 0.1888 of squared error, accuracy 0.682.",
      },
    },

    {
      id: "s3",
      num: "03",
      title: "Gradient descent and the learning rate",
      goal: "Move each parameter against the gradient with w ← w − η·dw, and read η as the size of the step training takes.",
      exam: "Paper C · III.5 — the w ← w − η·dw step with η = 0.1, worked by hand (8 marks)",
      slides: [
        { n: 9, cap: "How linear regression updates parameters" },
        { n: 10, cap: "Python: linear regression from scratch" },
      ],
      flow: [
        { p: `Knowing the loss is not enough — we need to know which way to move each parameter. For the linear model the gradients are:` },
        { p: `<p class="formula">dw = (2/n) X<sup>T</sup> error,&nbsp;&nbsp; db = (2/n) Σ error,&nbsp;&nbsp; w ← w − η·dw</p>` },
        { p: `The intuition is the whole of gradient descent: <b>the gradient points toward increasing loss</b>, so we step in the opposite direction. η (eta) is the learning rate — the size of the step. Nothing else changes: same formula, repeated.` },
        { slide: 9, cap: "How linear regression updates parameters" },
        { p: `The same four lines appear as code, and the mapping is one-to-one: predict with the current parameters, compute the error, compute the two gradients, subtract. That is “basic gradient descent”.` },
        { slide: 10, cap: "Python: linear regression from scratch" },
        { p: `In the project this loop runs 1500 times with <code>lr = 0.08</code>. The steps are not tiny. Starting from 0.3760, the loss after a single epoch is already 0.3210, and by epoch 300 it is pinned at 0.1888 — the same value it prints at epochs 600, 900 and 1200. That flatness is convergence: the gradient has become too small to move the loss at the precision being printed.` },
        { p: `The <b>learning rate</b> is the one number that changes the character of training. The practice instructions ask you to change <code>lr</code> and observe, and the file's default is 0.08 while the suggested value is 0.06 — small differences here are visible in the first few hundred epochs, which is exactly why changing one parameter at a time is the rule.` },
      ],
      keypoints: [
        `<b>Gradient = uphill.</b> The minus sign in <code>w ← w − η·dw</code> is the descent.`,
        `<b>The 2/n comes from differentiating the mean of squares.</b> It is a constant, not a tuning knob.`,
        `<b>η too large overshoots, η too small crawls.</b> The only claim is “step size”, and 0.08 is the file's choice.`,
        `<b>Converged looks flat,</b> not zero: 0.1888 is repeated every 300 epochs in the printout.`,
      ],
      code: {
        file: "ai_week7_neural_networks.py",
        lines: "lines 90–103",
        lang: "python",
        src: `    for epoch in range(epochs):
        # forward propagation
        y_hat = X @ w + b
        error = y_hat - y
        loss = np.mean(error ** 2)
        losses.append(loss)

        # backward propagation
        dw = (2 / n) * X.T @ error
        db = (2 / n) * np.sum(error)

        # gradient descent update
        w -= lr * dw
        b -= lr * db`,
        note: `The three comment banners are literally the three stages of the learning loop. <code>loss</code> is computed <i>before</i> the update, so the number printed for an epoch describes the parameters as they were on entry.`,
      },
      questions: [
        {
          id: "w7.q5",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `The file starts from seed 0, which gives <code>w = [0.0629, −0.0661]</code> and <code>b = 0</code> on the standardised data. After one epoch the gradients are <code>dw = [−0.2465, −0.3427]</code> and <code>db = −0.7545</code>, with <code>lr = 0.08</code>. What is the <b>first</b> weight after the update? Give 4 decimals.`,
          answer: 0.0826,
          tol: 0.001,
          unit: "w",
          steps: [
            "w ← w − lr·dw = 0.0629 − 0.08×(−0.2465)",
            "0.08 × (−0.2465) = −0.0197",
            "w = 0.0629 + 0.0197 = 0.0826",
            "b = 0 − 0.08×(−0.7545) = 0.0604",
          ],
          explain: `Both gradients are negative, so both parameters increase. This is the case students get wrong: the update is a <i>subtraction</i>, and subtracting a negative number adds. The second weight moves to −0.0386 on the same epoch.`,
        },
        {
          id: "w7.q6",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `The linear model also prints an accuracy, using the lines below. On epoch 0 it reports <code>acc = 0.623</code>. Why is that number almost meaningless?`,
          code: `y_hat = X @ w + b
error = y_hat - y
loss = np.mean(error ** 2)

if epoch % 300 == 0:
    pred = (y_hat >= 0.5).astype(float)
    acc = np.mean(pred == y)`,
          options: [
            {
              text: `With small random weights every y_hat is near 0, so the threshold at 0.5 labels all 220 records safe — and 137 of 220 really are safe, which is 0.6227, printed as 0.623.`,
              correct: true,
              why: `Correct. The epoch-0 predictions are all below 0.5 (the first three are −0.0599, 0.1548, 0.0429), so the model has learned nothing and is merely echoing the majority class.`,
            },
            {
              text: `Because accuracy is always a bad metric for any classifier.`,
              correct: false,
              why: `Accuracy is a normal metric. The problem here is a regression being scored with a 0.5 threshold, not accuracy itself.`,
            },
            {
              text: `Because the loss and the accuracy are computed on different datasets.`,
              correct: false,
              why: `Both use the same X and y in the same epoch.`,
            },
            {
              text: `Because 0.5 is not a valid threshold for binary labels.`,
              correct: false,
              why: `0.5 is the usual threshold; the issue is that a linear model's output is a raw value, not a probability.`,
            },
          ],
          explain: `137 of the 220 labels are 0, and 137/220 = 0.6227. A model that simply answers “safe” every time scores 0.623. A baseline like that is why precision and recall are introduced: a metric without a comparison is not evidence of learning.`,
        },
      ],
    },

    {
      id: "s4",
      num: "04",
      title: "Logistic regression: score → probability",
      goal: "Squash a linear score into P(high-risk | x) with the sigmoid, and update the parameters from the probability error p − y under cross-entropy.",
      exam: "Paper C · II.4 + V.2(a) — a classifier may output P(safe), and that probability screens routes (2 + 4 marks)",
      slides: [
        { n: 11, cap: "Classification: predict route risk" },
        { n: 12, cap: "The sigmoid" },
        { n: 13, cap: "Cross-entropy loss" },
        { n: 14, cap: "The logistic update rule" },
        { n: 15, cap: "Python: logistic regression from scratch" },
        { n: 16, cap: "Accuracy, precision, recall" },
      ],
      flow: [
        { p: `A <b>classification</b> outputs a class — for example low risk / high risk. The model is not asked for a label directly; it is asked for <code>P(high-risk | x)</code>, a class probability, and the class comes from thresholding that probability.` },
        { slide: 11, cap: "Classification: predict route risk" },
        { p: `To get from a linear score to a probability, a <b>sigmoid</b> sits between them:` },
        { p: `<p class="formula">z = w<sup>T</sup>x + b,&nbsp;&nbsp; p = sigmoid(z) = 1 / (1 + e<sup>−z</sup>)</p>` },
        { p: `The sigmoid maps any real score into the interval between 0 and 1. Large positive z gives p near 1 (“more likely high risk”); large negative z gives p near 0; z = 0 gives exactly 0.5. Notice what it does <i>not</i> do — it does not decide anything. The thresholding decision is yours, and 0.5 is only a convention.` },
        { slide: 12, cap: "The sigmoid" },
        { p: `The loss has to change too. With a probability, MSE is the wrong ruler, so <b>cross-entropy</b> is used: <code>L = −[y log(p) + (1−y) log(1−p)]</code>. When the true label is 1, only the first term survives: confident and right gives a small loss, confident and wrong gives a huge one. The point is that training raises the correct class's probability, and when y = 0 it lowers the high-risk probability.` },
        { slide: 13, cap: "Cross-entropy loss" },
        { p: `The free bonus is the gradient. Because the sigmoid and the cross-entropy are matched, the derivative collapses to something simple:` },
        { p: `<p class="formula">dz = (p − y)/n,&nbsp;&nbsp; dw = X<sup>T</sup>dz,&nbsp;&nbsp; db = Σ dz,&nbsp;&nbsp; w ← w − η·dw</p>` },
        { p: `The right question to ask is: why is the error signal <code>p − y</code>? If y = 1 but p is too small, p − y is negative; subtracting a negative gradient pushes z and p upward. If y = 0 but p is too large, p − y is positive and the update pushes z and p down. The sign of the error is the direction of the correction.` },
        { slide: 14, cap: "The logistic update rule" },
        { p: `The same loop appears as code: sigmoid, cross-entropy, the <code>p − y</code> error signal, then the update lines.` },
        { slide: 15, cap: "Python: logistic regression from scratch" },
        { p: `The metrics are the part that is easy to skip. <b>Accuracy</b> is the fraction of all predictions that are correct. <b>Precision</b> asks: among the cases we flagged high-risk, how many really were? <b>Recall</b> asks: among the truly high-risk cases, how many did we catch? A <b>confusion matrix</b> shows both kinds of mistake side by side. The closing line is the one to remember: in safety-related tasks, recall is often what matters.` },
        { slide: 16, cap: "Accuracy, precision, recall" },
      ],
      keypoints: [
        `<b>Sigmoid squashes, it does not classify.</b> p is a probability; the 0.5 threshold is a separate decision.`,
        `<b>Cross-entropy punishes confident mistakes</b> far more than MSE would, which is why classification uses it.`,
        `<b>The error signal is p − y</b> — the same “prediction minus truth” shape as the linear model, on the probability scale.`,
        `<b>Accuracy hides class imbalance.</b> Precision and recall separate the two failure modes.`,
      ],
      code: {
        file: "ai_week7_neural_networks.py",
        lines: "lines 123–137",
        lang: "python",
        src: `    for epoch in range(epochs):
        # forward propagation
        z = X @ w + b
        p = sigmoid(z)
        loss = binary_cross_entropy(y, p)
        losses.append(loss)

        # backward propagation
        dz = (p - y) / n
        dw = X.T @ dz
        db = np.sum(dz)

        # gradient descent update
        w -= lr * dw
        b -= lr * db`,
        note: `Compare with the linear loop on lines 90–103: the only differences are the sigmoid, the cross-entropy loss, and dropping the factor 2 (the log and the sigmoid cancel it). The update lines are identical — that is the point of the comparison.`,
      },
      questions: [
        {
          id: "w7.q7",
          tag: "Calculation",
          type: "numeric",
          marks: 3,
          prompt: `After training, the file's logistic model has <code>w = [0.9240, 0.5309]</code> and <code>b = −0.6126</code>. For the standardised record <code>x = [0.4084, 1.2956]</code>, compute <code>p = sigmoid(z)</code>. Give 3 decimals.`,
          answer: 0.611,
          tol: 0.003,
          unit: "p",
          steps: [
            "z = 0.9240×0.4084 + 0.5309×1.2956 − 0.6126",
            "= 0.3774 + 0.6878 − 0.6126 = 0.4526",
            "p = 1 / (1 + e^(−0.4526)) = 1 / (1 + 0.6360) = 0.6112",
          ],
          explain: `A positive score gives a probability above 0.5, so this record would be flagged high-risk. Its recorded label is 0, so this is one of the mistakes the model still makes at 68% accuracy.`,
        },
        {
          id: "w7.q8",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `A record is truly high-risk (y = 1) but the model gives p = 0.2. Using <code>dz = (p − y)/n</code>, what does the update do to the score z?`,
          options: [
            {
              text: `dz is negative, and the update subtracts it, so z increases and p moves up towards 1.`,
              correct: true,
              why: `Correct. p − y = −0.8; w ← w − η·dw with a negative dw increases the weights, which raises z.`,
            },
            {
              text: `dz is positive, so z increases.`,
              correct: false,
              why: `p − y = 0.2 − 1 = −0.8, not positive.`,
            },
            {
              text: `z does not change because the prediction was already below the threshold.`,
              correct: false,
              why: `The threshold plays no part in training — the update uses p and y, never the decision.`,
            },
            {
              text: `z decreases, because the model is being corrected downward.`,
              correct: false,
              why: `That is the y = 0, p too large case. Here the model under-predicted, so the correction is upward.`,
            },
          ],
          explain: `The update rule's four bullets are exactly this sign argument. The magnitude of the correction also scales with how wrong p is: at p = 0.2 the error is 0.8, at p = 0.9 the error would be only 0.1.`,
        },
        {
          id: "w7.q9",
          tag: "True / false",
          type: "tf",
          marks: 2,
          prompt: `“Because this is a safety tool, plain accuracy is the metric that matters most.”`,
          answer: false,
          options: [
            {
              text: "True",
              correct: false,
              why: `High accuracy can be earned by never flagging anything, which is the worst outcome for a safety tool.`,
            },
            {
              text: "False",
              correct: true,
              why: `Correct. The closing rule is “recall is often important in safety-related tasks” — you want the truly risky cases caught.`,
            },
          ],
          explain: `Recall counts the high-risk cases you actually detected. A model that labels every route safe is 100% accurate on a mostly-safe dataset and detects nothing, which is why precision, recall and the confusion matrix are introduced.`,
        },
      ],
      pointer: {
        step: 7,
        tag: "Homework",
        title: "Chapter 7, bullet 3 compares this model with the network",
        text: "Logistic regression prints acc=0.682 — the same ceiling as the linear model, and 17 points below the MLP.",
      },
    },

    {
      id: "s5",
      num: "05",
      title: "From one neuron to a multilayer network",
      goal: "Explain why a linear model can learn only a straight boundary, and build a multilayer network whose activations bend it.",
      exam: "Paper C · V.2(c) — 'model prediction': the forward pass that the first stage names (part of 3 marks)",
      slides: [
        { n: 17, cap: "Limits of linear models" },
        { n: 18, cap: "Neuron: a learnable unit" },
        { n: 19, cap: "Activation functions" },
        { n: 20, cap: "Multilayer perceptron" },
        { n: 21, cap: "Forward pass" },
        { n: 22, cap: "Neural networks use the same losses" },
        { n: 26, cap: "Deep learning and its architectures" },
      ],
      flow: [
        { p: `The reason the week continues is one sentence: <b>linear models can learn only linear boundaries.</b> Neural networks combine simple functions to form nonlinear boundaries.` },
        { slide: 17, cap: "Limits of linear models" },
        { p: `The project's data shows why this matters. The label is 1 inside a disc of radius 1.25, plus a far corner. No straight line can put a disc on one side and everything around it on the other, so both previous models stall at the same place: linear regression and logistic regression each reach <b>0.682</b> training accuracy on the 220 records. That is 150 of 220 — and it is the ceiling of a straight boundary on this dataset, not a bug.` },
        { p: `A <b>neuron</b> is the smallest learnable unit, and it has exactly two steps: compute a weighted sum, then apply an activation. <code>z = w^T x + b</code>, then <code>a = activation(z)</code>. Several neurons side by side form a layer, and a layer stacked on a layer forms a network: “a composition of many parameterized functions”.` },
        { slide: 18, cap: "Neuron: a learnable unit" },
        { p: `The reason activations exist is simple: <b>without nonlinear activations, many linear layers still equal one linear model.</b> Composing two linear maps gives a third linear map — the extra layer buys nothing. The activation is the bend. In the project it is ReLU, <code>relu(z) = max(0, z)</code>, which keeps positive scores and clips negative ones to zero, so each hidden unit switches on only for part of the input space.` },
        { slide: 19, cap: "Activation functions" },
        { p: `The <b>MLP</b> shape is: input layer receives features, hidden layers learn representations, output layer produces the prediction, and layers are connected by weights. Written as a formula: <code>a2 = f(W2 f(W1 x + b1) + b2)</code>.` },
        { slide: 20, cap: "Multilayer perceptron" },
        { p: `The <b>forward pass</b> for the two-layer network used in the project unfolds as: <code>z1 = XW1 + b1</code>, <code>a1 = ReLU(z1)</code>, <code>z2 = a1W2 + b2</code>, <code>p = sigmoid(z2)</code>. Each layer is a linear transform plus an activation; the last activation is the sigmoid, because the output is a probability. The practical closing line: <b>inference only needs the forward pass</b> — once the weights exist, no gradients are computed in production.` },
        { slide: 21, cap: "Forward pass" },
        { p: `Nothing has been thrown away. The losses are the same as before: mean squared error for the regression output (predict delivery time), cross-entropy for the classification output (predict whether a route is high risk). A neural network is a new <i>model</i>, not a new <i>loss</i>.` },
        { slide: 22, cap: "Neural networks use the same losses" },
        { p: `Deep learning widens the lens. “Deep” means many hidden layers, learning more complex features automatically — useful for images, speech, language and other complex data. The mapping to this project is explicit: route tables use an MLP, camera images a convolutional network, text instructions a language model, sensor sequences a recurrent/sequence model. Deep learning is an extension of neural networks, not a different subject.` },
        { slide: 26, cap: "Deep learning and its architectures" },
      ],
      keypoints: [
        `<b>Linear-in, linear-out is still linear.</b> Depth without activation adds parameters but not expressiveness.`,
        `<b>ReLU is the bend:</b> max(0, z) keeps positive scores, zeroes negative ones.`,
        `<b>Forward pass = alternating linear transform and activation,</b> ending in sigmoid for a probability.`,
        `<b>Same losses as before.</b> MSE for values, cross-entropy for classes, whichever model produces the output.`,
        `<b>The measured payoff:</b> 0.682 with a straight boundary, 0.850 with one hidden layer of 8 ReLU units.`,
      ],
      questions: [
        {
          id: "w7.q10",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `Suppose you stack three layers, all without any activation function. What have you built?`,
          options: [
            {
              text: `Still one linear model — the composition of linear maps is a linear map, so the extra layers add nothing but parameters.`,
              correct: true,
              why: `Correct. That is exactly the warning about stacked linear layers, and the reason ReLU sits between the layers.`,
            },
            {
              text: `A deep nonlinear network, because depth itself creates nonlinearity.`,
              correct: false,
              why: `Depth alone does not. W2(W1 x) equals (W2 W1)x, a single matrix.`,
            },
            {
              text: `A classifier, because there are three layers.`,
              correct: false,
              why: `The number of layers does not decide the task type; the output and loss do.`,
            },
            {
              text: `A model that cannot be trained at all.`,
              correct: false,
              why: `It trains fine — it just cannot represent a curved boundary, so it inherits the 0.682 ceiling.`,
            },
          ],
          explain: `Multiplying matrices gives a matrix. Without a nonlinearity between them, three layers collapse algebraically into one, which is why activation functions are said to “add nonlinearity”.`,
        },
        {
          id: "w7.q11",
          tag: "Code reading",
          type: "mcq",
          marks: 2,
          prompt: `The file builds the network with <code>W1 = rng.normal(0, 0.5, size=(d, hidden))</code> and <code>W2 = rng.normal(0, 0.5, size=(hidden, 1))</code>, where d = 2 and hidden = 8, and X has 220 rows. Reading the forward pass below, what are the shapes of <code>a1</code> and <code>y_hat</code>?`,
          code: `z1 = X @ W1 + b1
a1 = relu(z1)
z2 = a1 @ W2 + b2
y_hat = sigmoid(z2)`,
          options: [
            {
              text: `<code>a1</code> is 220 × 8 and <code>y_hat</code> is 220 × 1.`,
              correct: true,
              why: `Correct. X is 220 × 2, so X @ W1 is 220 × 8; a1 @ W2 is 220 × 1 — one probability per record.`,
            },
            {
              text: `<code>a1</code> is 8 × 8 and <code>y_hat</code> is 220 × 8.`,
              correct: false,
              why: `The hidden width is 8 but the row count is the number of records, 220.`,
            },
            {
              text: `<code>a1</code> is 220 × 2 and <code>y_hat</code> is 220 × 2.`,
              correct: false,
              why: `2 is the input width, not the hidden width; and the output layer has a single unit.`,
            },
            {
              text: `Both are 220 × 1, because a network ends with one output.`,
              correct: false,
              why: `Only the output is 220 × 1. The hidden layer keeps the 8 columns.`,
            },
          ],
          explain: `Matrix shapes flow left to right: (220×2)(2×8) = (220×8), then (220×8)(8×1) = (220×1). relu and sigmoid are element-wise, so they never change a shape.`,
        },
      ],
      pointer: {
        step: 7,
        tag: "Homework",
        title: "Chapter 7, bullet 4 changes hidden, lr and epochs",
        text: "hidden=8 is already the default; lr=0.06 and epochs=1200 change the curve and the last printed line.",
      },
    },

    {
      id: "s6",
      num: "06",
      title: "Backpropagation",
      goal: "Send the error signal backwards with the chain rule to get every layer's gradient, then apply the same gradient-descent update.",
      exam: "Paper C · V.2(c) — 'gradient calculation': the stage backpropagation fills in (part of 3 marks)",
      slides: [
        { n: 23, cap: "Backpropagation: the core idea" },
        { n: 24, cap: "Backprop for a two-layer network" },
        { n: 25, cap: "Python: neural-network training" },
      ],
      flow: [
        { p: `Backpropagation reduces to four bullets: forward computes the prediction and the loss; backward sends the error signal back; the chain rule turns that signal into gradients; gradient descent applies them. The summary is the definition to write in an exam: <b>backpropagation = efficient gradient computation</b>. It is not a new learning rule — the update is still <code>w ← w − η·dw</code>.` },
        { slide: 23, cap: "Backpropagation: the core idea" },
        { p: `The chain for two layers is:` },
        { p: `<p class="formula">dz2 = (p − y)/n,&nbsp; dW2 = a1<sup>T</sup>dz2,&nbsp; da1 = dz2 W2<sup>T</sup>,&nbsp; dz1 = da1 · ReLU'(z1)</p>` },
        { p: `Read it as a relay. The output layer's error is easy because it is the same <code>p − y</code> signal from logistic regression. The hidden layer's error must be manufactured: each hidden unit is told how much it contributed to the output error, which is why the signal is multiplied by the outgoing weights <code>W2<sup>T</sup></code>. Then <code>ReLU'(z1)</code> switches off the units that were inactive — a unit that output 0 cannot be blamed for anything, so its gradient is 0.` },
        { slide: 24, cap: "Backprop for a two-layer network" },
        { p: `The code and the formulas are the same object: the top lines are the forward pass, the middle block is backprop, the last lines are the updates. If you can point at a line and say which formula it is, you can read any training loop in the course.` },
        { slide: 25, cap: "Python: neural-network training" },
        { p: `In the project, the payoff is visible: the MLP starts at loss 0.6592 and reaches 0.3829, with accuracy climbing from 0.586 at epoch 0 to 0.855 at epoch 1200. The two linear models are stuck at 0.682 after the same 1500 epochs.` },
      ],
      keypoints: [
        `<b>Forward → loss → backward → update.</b> Backprop only changes how the gradients are obtained.`,
        `<b>Hidden error comes from the next layer:</b> that is the meaning of <code>da1 = dz2 W2.T</code>.`,
        `<b>ReLU' is a switch:</b> 1 where z was positive, 0 where it was not.`,
        `<b>Code matches formulas line for line</b> — reading a training loop means pointing at each line and naming its formula.`,
      ],
      code: {
        file: "ai_week7_neural_networks.py",
        lines: "lines 48–70",
        lang: "python",
        src: `    for epoch in range(epochs):
        # forward propagation
        z1 = X @ W1 + b1
        a1 = relu(z1)
        z2 = a1 @ W2 + b2
        y_hat = sigmoid(z2)
        loss = binary_cross_entropy(y, y_hat)
        losses.append(loss)

        # backward propagation
        dz2 = (y_hat - y) / n
        dW2 = a1.T @ dz2
        db2 = np.sum(dz2, axis=0, keepdims=True)
        da1 = dz2 @ W2.T
        dz1 = da1 * relu_grad(z1)
        dW1 = X.T @ dz1
        db1 = np.sum(dz1, axis=0, keepdims=True)

        # gradient descent update
        W1 -= lr * dW1
        b1 -= lr * db1
        W2 -= lr * dW2
        b2 -= lr * db2`,
        note: `Four parameters, four gradients, four update lines — this is the whole network: eight hidden ReLU units, one sigmoid output, cross-entropy loss, plain gradient descent.`,
      },
      questions: [
        {
          id: "w7.q12",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `Why does the hidden layer need <code>da1 = dz2 @ W2.T</code> before it can compute its own gradient?`,
          options: [
            {
              text: `Because the hidden units have no direct error of their own: each one's share of the output error is weighted by the connection that carries it to the output.`,
              correct: true,
              why: `Correct. It is the chain rule: dL/da1 = dL/dz2 × dz2/da1, and dz2/da1 is W2.`,
            },
            {
              text: `Because the transpose converts probabilities into logits.`,
              correct: false,
              why: `A transpose is not an inverse of the sigmoid, and no such conversion happens here.`,
            },
            {
              text: `Because the hidden layer's error is independent of the output layer.`,
              correct: false,
              why: `That is the opposite of the point: hidden error “comes from the next layer”.`,
            },
            {
              text: `Because ReLU requires a transposed input.`,
              correct: false,
              why: `ReLU is applied after this step, element-wise, and needs no transpose.`,
            },
          ],
          explain: `Four bullets say it in words: the output error is easiest, the hidden error is manufactured from the next layer, each layer then computes its own contribution. The transpose is bookkeeping for shapes and, at the same time, the weights that carry the blame.`,
        },
      ],
    },

    {
      id: "s7",
      num: "07",
      title: "Generalisation, overfitting and the exam",
      goal: "Judge a model by validation performance rather than training loss, and name the symptoms of overfitting with the five fixes.",
      exam: "Paper C · V.2(c) — why a predicted time is no guarantee that the route can be driven (part of 3 marks)",
      slides: [
        { n: 27, cap: "Watch loss and validation" },
        { n: 28, cap: "Overfitting" },
        { n: 29, cap: "Feature standardisation" },
        { n: 30, cap: "Complete project workflow" },
        { n: 31, cap: "Quick class quiz" },
        { n: 32, cap: "Exercise: regression or classification" },
        { n: 33, cap: "After-class practice" },
        { n: 34, cap: "Week 7 summary" },
        { n: 36, cap: "Final takeaway" },
      ],
      flow: [
        { p: `One warning frames this step: <b>lower training loss does not guarantee good generalisation</b>, and validation accuracy is what shows whether the model generalises. Every number printed in the project is a training number, on the same 220 records the model was fitted to — it is not evidence about a new route.` },
        { slide: 27, cap: "Watch loss and validation" },
        { p: `The failure has a name: <b>overfitting</b>, “memorising the training data”. The symptoms are a triplet — very good training performance, worse validation or test performance, and the model learning noise instead of general patterns. The 18 randomly flipped labels in the project's data are exactly that noise: a big enough network can fit them, and fitting them makes the model worse, not better.` },
        { p: `The five solutions are the examinable list: <b>more data</b>, <b>reduce model complexity</b>, <b>regularisation</b>, <b>early stopping</b>, <b>cross-validation</b>. Note that “train longer” is not on it.` },
        { slide: 28, cap: "Overfitting" },
        { p: `One practical prerequisite comes before any training. Distance, battery and crowd live on different scales, and different scales affect gradient descent, so features are standardised: <code>x_scaled = (x − mean)/std</code>. The project does this in one line at the top of <code>main()</code>. The standard formula adds <code>1e-8</code> to the standard deviation to avoid dividing by zero; the project's line does not, which is safe here only because no feature is constant.` },
        { slide: 29, cap: "Feature standardisation" },
        { p: `The full project workflow closes the loop: collect records, extract features, split, train the regression for time, the classifier for risk, use a network for the complex pattern, then evaluate and connect to route decisions. The last line is the course's recurring point — <b>data-driven models should support agent actions</b>, not replace them.` },
        { slide: 30, cap: "Complete project workflow" },
        { p: `Two quick self-tests follow. The quiz answers come directly from what you have read: regression outputs a continuous value, the sigmoid converts a score to a probability, gradient descent moves along the negative gradient, and activations add nonlinearity. The exercise asks you to classify five tasks — travel time (regression), high-risk decision (classification), battery percentage (regression), detour decision (classification), crowd size next hour (regression).` },
        { slide: 31, cap: "Quick class quiz" },
        { slide: 32, cap: "Exercise: regression or classification" },
        { p: `The practice instructions need one correction before you run anything. They say to run <code>ai_week7_ml_nn_project.py</code> with <code>hidden = 8, lr = 0.06, epochs = 1200</code>; the file in this course is <code>ai_week7_neural_networks.py</code>, and its defaults are <code>hidden=8, lr=0.08, epochs=1500</code>. Also, running it as it stands trains only the <b>linear</b> model, because line 182 says <code>model = "linear"</code> — you must edit that line to see the logistic model or the network. Change one setting at a time.` },
        { slide: 33, cap: "After-class practice" },
        { p: `The week compresses into six sentences: supervised learning learns input-to-output mappings from labelled data; regression predicts values and classification predicts classes or probabilities; a loss measures prediction error; gradient descent updates parameters using loss gradients; neural networks stack linear transform and activation layers; backpropagation computes those gradients efficiently.` },
        { slide: 34, cap: "Week 7 summary" },
        { p: `The one-line version of the whole course: <b>do not hard-code every rule; let the machine learn patterns from data.</b>` },
        { slide: 36, cap: "Final takeaway" },
      ],
      keypoints: [
        `<b>Training numbers are not evidence.</b> Validation is the split that tells you about new routes.`,
        `<b>Overfitting symptoms:</b> great train, worse validation, noise learned. <b>Fixes:</b> data, complexity, regularisation, early stopping, cross-validation.`,
        `<b>Standardise first,</b> because features on different scales distort gradient descent.`,
        `<b>Local code ≠ the written instructions:</b> file name, <code>lr = 0.08</code>, <code>epochs = 1500</code>, and <code>model = "linear"</code> on line 182.`,
      ],
      code: {
        file: "ai_week7_neural_networks.py",
        lines: "lines 178–188",
        lang: "python",
        src: `def main():
    X, y = make_route_data()
    X = (X - X.mean(axis=0)) / X.std(axis=0)

    model = "linear"  # "linear" (slide 10) | "logistic" (slide 14) | "mlp"
    if model == "linear":
        params, losses = train_linear(X, y)
    elif model == "logistic":
        params, losses = train_logistic(X, y)
    else:
        params, losses = train_mlp(X, y)`,
        note: `Line 180 is the standardisation without the <code>1e-8</code>. Line 182 selects the model — the file as shipped trains the linear one only, so the logistic and network numbers below require changing that string.`,
      },
      questions: [
        {
          id: "w7.q13",
          tag: "Concept",
          type: "mcq",
          marks: 2,
          prompt: `A student trains a large MLP on the 220 records: training loss falls to 0.01, training accuracy reaches 99%, but validation accuracy stays near 68%. What is happening, and what is the most direct fix?`,
          options: [
            {
              text: `Overfitting — the network is memorising the 18 flipped labels; reduce model complexity or add regularisation.`,
              correct: true,
              why: `Correct. Learning noise instead of the general pattern is the definition of overfitting, and both fixes are on the five-item list.`,
            },
            {
              text: `Underfitting — the model needs more capacity and more epochs.`,
              correct: false,
              why: `Training performance is excellent, so capacity is not the problem; more capacity would make it worse.`,
            },
            {
              text: `A learning-rate problem — the loss should not fall that low.`,
              correct: false,
              why: `A falling training loss is normal. The gap to validation is the diagnosis.`,
            },
            {
              text: `The sigmoid is broken, because accuracy cannot exceed 68%.`,
              correct: false,
              why: `Nothing caps accuracy at 68%; the linear models happened to plateau there.`,
            },
          ],
          explain: `The gap between training and validation is the whole signal. With 220 records and 18 deliberately flipped labels, a complex model can drive training error near zero while learning exactly the wrong thing.`,
        },
        {
          id: "w7.q14",
          tag: "Exam skill",
          type: "mcq",
          marks: 2,
          prompt: `Running the project with line 182 set to <code>"linear"</code>, <code>"logistic"</code> and <code>"mlp"</code> gives final training accuracy <b>0.682</b>, <b>0.682</b> and <b>0.850</b>. Which reading is correct?`,
          options: [
            {
              text: `The label is a disc plus a corner patch, so a straight boundary tops out at 0.682; one hidden layer of 8 ReLU units can bend the boundary and reaches 0.850.`,
              correct: true,
              why: `Correct — these are the linear-boundary limit in numbers, and the reason both linear models stop at the same value (150 of 220 records).`,
            },
            {
              text: `Linear regression is broken, because its loss is still 0.1888 at the end.`,
              correct: false,
              why: `It converged: 0.1888 is repeated at epochs 300, 600, 900 and 1200. That is the best a line can do on binary labels here.`,
            },
            {
              text: `The MLP wins because it trains for more epochs than the others.`,
              correct: false,
              why: `All three use the default 1500 epochs; only the model differs.`,
            },
            {
              text: `The accuracies cannot be compared because the models use different losses.`,
              correct: false,
              why: `The accuracy is computed identically for all three (threshold the output at 0.5) on the same 220 records.`,
            },
          ],
          explain: `The identical 0.682 is the tell. When two very different models land on the same number, the limit is the data geometry, not the optimiser — and the network's jump to 0.850 shows that the missing ingredient was nonlinearity, not training time.`,
        },
      ],
    },

    {
      id: "s8",
      num: "08",
      title: "Chapter 7 homework — three models, one parameter at a time",
      goal:
        "Do the Chapter 7 homework the way the sheets ask: run the file, switch it to the logistic and the network model, compare their losses honestly and their accuracies directly, then change hidden, lr and epochs one at a time.",
      exam: "Lab report · the same model-comparison and hyper-parameter questions come back in Paper C",
      slides: [],
      flow: [
        { p: `Chapter 7 is a single file with three models inside it, selected by one string: <code>model = "linear"  # "linear" | "logistic" | "mlp"</code> on line 182. <b>Sheet 1</b> asks you to run it, observe the loss for linear, logistic and neural-network models — which means editing that string twice — then compare logistic-regression accuracy with network accuracy, then change hidden, lr and epochs. <b>Sheet 2</b> is the rule for that last part: <i>change one parameter at a time</i>, trying <code>hidden = 8</code>, <code>lr = 0.06</code>, <code>epochs = 1200</code> and <code>seed = 7</code>.` },
        { p: `The first thing to notice is that a plain run trains <b>no network at all</b>. The file ships as <code>"linear"</code>, so it prints five epoch lines with <code>loss=0.1888, acc=0.682</code> and draws a straight decision boundary. The sheet's parenthetical is the actual instruction: you have to change the model to see the other two.` },
        { p: `The second thing is a trap worth writing down. The three printed losses are <b>not the same quantity</b>. The linear model reports mean squared error against a 0/1 target — 0.1888 — while logistic and the network report binary cross-entropy, 0.5576 and 0.3829. You cannot compare 0.1888 with 0.5576; the label on the y-axis switches on line 193 for exactly this reason. Only logistic-to-network is a fair loss comparison, and it is a 0.5576 → 0.3829 drop.` },
        { p: `Accuracy <i>is</i> comparable, and it is where the sheet's real question lives: linear <b>0.682</b>, logistic <b>0.682</b>, network <b>0.850</b>. Both single-layer models hit the same ceiling, which is the signature of a geometric limit rather than a training problem — the labels form a disc plus a corner patch, and no straight line separates a disc from its surroundings. The hidden layer is what bends the boundary, and that is worth 17 accuracy points here.` },
        { p: `Sheet 2 then asks for a controlled experiment, and the first suggestion turns out to be a no-op: <code>train_mlp</code> already defaults to <code>hidden=8</code>, so “try hidden = 8” changes nothing at all. That is not a wasted instruction — it is the experiment working correctly, because a controlled experiment has to include the case where the answer is “no change”.` },
        { p: `The other three do something visible. <code>lr = 0.06</code> learns more slowly and ends in the same place: epoch 300 shows 0.5308 against 0.5092, and the final accuracy is 0.850 either way. <code>epochs = 1200</code> removes the <code>epoch=1200</code> line entirely, because <code>range(1200)</code> stops at 1199 — the printout now ends at epoch 900 with <code>acc=0.845</code>, even though the final model is slightly better than the printed line suggests. <code>seed = 7</code> changes the weight initialisation, so the whole curve moves (epoch-0 loss 0.5699 against 0.6592) and the final accuracy lands at 0.864.` },
        { p: `Hidden width, by contrast, barely matters here: <code>hidden=4</code> and <code>hidden=16</code> both finish at 0.855. On 220 points with a two-feature geometry, eight units are already enough; more capacity does not buy accuracy, it only buys risk of overfitting.` },
      ],
      keypoints: [
        `<b>A plain run trains no network:</b> the file ships as <code>model = "linear"</code>.`,
        `<b>Losses are not comparable across models</b> — MSE 0.1888 versus cross-entropy 0.5576 / 0.3829; check the y-axis label on line 193.`,
        `<b>Accuracy is comparable:</b> 0.682 linear, 0.682 logistic, 0.850 network.`,
        `<b><code>hidden = 8</code> is already the default</b> — the first suggested change is a no-op.`,
        `<b><code>epochs = 1200</code> deletes the last printed line,</b> because the loop stops at 1199.`,
        `<b>The seed moves the whole curve</b> (epoch-0 loss 0.5699 vs 0.6592) without changing the data.`,
      ],
      questions: [
        {
          id: "w7.h1",
          tag: "Sheet 1 · run",
          type: "mcq",
          marks: 2,
          prompt: `Bullet 1: run the file as shipped. Which model trains, and what does the loss column report?`,
          options: [
            {
              text: `The <b>linear</b> model, because line 182 says <code>model = "linear"</code>; the loss is mean squared error, 0.1888 at the end.`,
              correct: true,
              why: `Correct. The network is in the file but never reached — the <code>if/elif/else</code> picks one branch, and "linear" is the branch that is true.`,
            },
            {
              text: `All three models train one after another and print three tables.`,
              correct: false,
              why: `The three <code>train_*</code> calls are alternatives in one <code>if</code> chain, not a loop. Exactly one runs.`,
            },
            {
              text: `The network trains, because it is the most advanced model in the file.`,
              correct: false,
              why: `Which model runs is decided by a string literal, not by which one is best.`,
            },
            {
              text: `The logistic model trains, and the loss is cross-entropy.`,
              correct: false,
              why: `Cross-entropy appears only after you change the string to "logistic" or "mlp".`,
            },
          ],
          explain: `Write the line number in the report. “Run the program” is not the same as “train the network”, and the sheet's parenthesis tells you it knows that.`,
        },
        {
          id: "w7.h2",
          tag: "Sheet 1 · loss",
          type: "mcq",
          marks: 3,
          prompt: `Bullet 2: observe the loss for the linear, logistic and neural-network models. Which statement about the numbers is correct?`,
          options: [
            {
              text: `Only logistic and network losses can be compared: 0.5576 → 0.3829 of cross-entropy. The linear 0.1888 is mean squared error, a different scale entirely.`,
              correct: true,
              why: `Correct. The axis label switches from “mean squared error” to “binary cross-entropy” at line 193 precisely because the two are not interchangeable.`,
            },
            {
              text: `The linear model has the lowest loss, so it is the best model.`,
              correct: false,
              why: `0.1888 of squared error and 0.5576 of cross-entropy are not on the same ruler; the comparison is meaningless. The accuracy column says the linear model is the worst of the three.`,
            },
            {
              text: `All three losses are comparable, because they are all averages over 220 records.`,
              correct: false,
              why: `Averaging is not the issue — the <i>function</i> being averaged differs. Squared error and cross-entropy have different ranges and different curvatures.`,
            },
            {
              text: `The network's loss is lower because it trains for more epochs.`,
              correct: false,
              why: `All three train for 1500 epochs at <code>lr = 0.08</code>. The difference is the hidden layer, not the budget.`,
            },
          ],
          explain: `This is the sharpest “explain the code” point of the week: a loss number is only meaningful next to its definition. In the report, give the model, the loss name and the value together — never the value alone.`,
        },
        {
          id: "w7.h3",
          tag: "Sheet 1 · compare",
          type: "numeric",
          marks: 2,
          prompt: `Bullet 3 compares accuracies. Logistic regression and the linear model both print <code>acc=0.682</code>. What accuracy does the network print at <b>epoch 1200</b>?`,
          answer: 0.855,
          tol: 0.002,
          unit: "accuracy",
          steps: [
            "The MLP printout steps 0.586 → 0.768 → 0.823 → 0.845 → 0.855.",
            "At epoch 1200 it prints acc=0.855; after all 1500 epochs the final value is 0.850.",
          ],
          explain: `The gain over the single-layer models is 17 accuracy points — 0.682 to 0.855 — and it comes entirely from the ReLU hidden layer bending the boundary around a disc that no straight line can isolate.`,
        },
        {
          id: "w7.h4",
          tag: "Sheet 1 · compare",
          type: "mcq",
          marks: 2,
          prompt: `Why do the linear and logistic models stop at exactly the same accuracy, 0.682?`,
          options: [
            {
              text: `Because both draw a single straight boundary, and the labels (a disc plus a corner patch) cannot be separated by any straight line — the ceiling is geometric, not a training failure.`,
              correct: true,
              why: `Correct. The sigmoid changes the output into a probability but not the shape of the boundary; the decision surface is still <code>w·x + b = 0</code>.`,
            },
            {
              text: `Because logistic regression uses a worse loss function.`,
              correct: false,
              why: `Cross-entropy is the right loss for a probability output. The loss is not why the ceiling is 0.682.`,
            },
            {
              text: `Because they both ran out of epochs at 1500.`,
              correct: false,
              why: `The loss is flat long before epoch 1500 — by epoch 300 it is pinned at 0.5576. More epochs would not move it.`,
            },
            {
              text: `Because the data is not standardised for the linear model.`,
              correct: false,
              why: `Both models receive the same standardised <code>X</code> from <code>main()</code>.`,
            },
          ],
          explain: `The honest comparison in the report: identical accuracy means the limit is the model class, not the optimiser — and the network's jump to 0.850 proves the missing ingredient was nonlinearity.`,
        },
        {
          id: "w7.h5",
          tag: "Sheet 2 · hidden",
          type: "mcq",
          marks: 2,
          prompt: `Sheet 2, first suggestion: <code>hidden = 8</code>. You set it and rerun the network. What changes?`,
          options: [
            {
              text: `Nothing — 8 is already the default in <code>train_mlp(hidden=8, ...)</code>, so the run is identical to the one you already have.`,
              correct: true,
              why: `Correct, and the no-op is a real result: a controlled experiment must include the case where changing a knob changes nothing, otherwise you cannot attribute the changes you do see.`,
            },
            {
              text: `Accuracy rises, because more hidden units always help.`,
              correct: false,
              why: `No units were added. The value was already 8.`,
            },
            {
              text: `Accuracy falls, because 8 units overfit 220 records.`,
              correct: false,
              why: `Nothing changed. And <code>hidden=16</code> later gives the same 0.855, so overfitting is not visible at this scale.`,
            },
            {
              text: `The program raises a TypeError, because hidden must be a tuple.`,
              correct: false,
              why: `<code>hidden</code> is a plain integer used as <code>size=(d, hidden)</code>.`,
            },
          ],
          explain: `Compare with <code>hidden=4</code> and <code>hidden=16</code>: both finish at 0.855 as well. On this dataset width is not the constraint — nonlinearity is.`,
        },
        {
          id: "w7.h6",
          tag: "Sheet 2 · lr",
          type: "mcq",
          marks: 2,
          prompt: `Sheet 2, <code>lr = 0.06</code> instead of 0.08. What is the visible effect?`,
          options: [
            {
              text: `Slower early progress — epoch 300 loss 0.5308 instead of 0.5092 — and the same final accuracy, 0.850.`,
              correct: true,
              why: `Correct. A smaller step takes smaller steps; with 1500 epochs it still gets there. The curve is shifted, not reshaped.`,
            },
            {
              text: `It converges faster, because a smaller step is more precise.`,
              correct: false,
              why: `Precision of the step and speed of convergence are different things. A smaller η converges more slowly when the number of epochs is fixed.`,
            },
            {
              text: `It diverges, because 0.06 is below the stability threshold.`,
              correct: false,
              why: `Smaller learning rates are safer, not less stable. Divergence would need a much larger η.`,
            },
            {
              text: `Nothing changes at all, because lr is not used in <code>train_mlp</code>.`,
              correct: false,
              why: `<code>lr</code> multiplies every gradient update — lines 67-70. It is used four times per epoch.`,
            },
          ],
          explain: `Read the two curves side by side and the lesson is visible: η is a step size, so it changes <i>when</i> the model arrives, not <i>where</i>. The final 0.850 is identical in both runs.`,
        },
        {
          id: "w7.h7",
          tag: "Sheet 2 · epochs",
          type: "mcq",
          marks: 2,
          prompt: `Sheet 2, <code>epochs = 1200</code>. What is different in the printed output?`,
          options: [
            {
              text: `The <code>epoch=1200</code> line disappears: <code>range(1200)</code> stops at 1199, so the printout ends at epoch 900 with <code>acc=0.845</code>.`,
              correct: true,
              why: `Correct. The model still trains and the final accuracy is 0.855, but the last line you can <i>see</i> is two steps behind it.`,
            },
            {
              text: `The last line becomes <code>epoch=1200</code> with a worse loss.`,
              correct: false,
              why: `There is no epoch 1200 at all: the loop runs 0 to 1199.`,
            },
            {
              text: `Training stops early because the loss converges.`,
              correct: false,
              why: `Nothing in the code tests for convergence; the loop is a fixed <code>range(epochs)</code>.`,
            },
            {
              text: `Accuracy drops to 0.845, because the model is undertrained.`,
              correct: false,
              why: `0.845 is the last <i>printed</i> value, at epoch 900. The model keeps training to 1199 and finishes at 0.855.`,
            },
          ],
          explain: `A small but examinable detail: the printout samples every 300th epoch, so the number of visible lines is <code>ceil(epochs/300)</code>, and the final model state is never printed. Quote the final accuracy from the returned losses, not from the last visible line.`,
        },
        {
          id: "w7.h8",
          tag: "Sheet 2 · seed",
          type: "mcq",
          marks: 2,
          prompt: `Sheet 2, <code>seed = 7</code>. What changes, and what does not?`,
          options: [
            {
              text: `The initial weights change, so the whole curve moves (epoch-0 loss 0.5699 instead of 0.6592) and the final accuracy is 0.864 instead of 0.850 — but the data is identical, because <code>make_route_data</code> keeps its own seed.`,
              correct: true,
              why: `Correct on both counts. Two seeds, one dataset: <code>seed</code> in <code>train_mlp</code> controls <code>rng.normal</code> for the weights only.`,
            },
            {
              text: `The dataset is regenerated with a different seed, so the labels change.`,
              correct: false,
              why: `<code>main()</code> calls <code>make_route_data()</code> with no arguments, so it always uses seed 7 internally. Only the weights are reseeded.`,
            },
            {
              text: `Nothing changes: the seed makes the run reproducible, not different.`,
              correct: false,
              why: `It makes the run reproducible <i>with that seed</i>; a different seed gives a different initialisation and a different curve.`,
            },
            {
              text: `Accuracy becomes exactly 1.0 with the right seed.`,
              correct: false,
              why: `The 18 deliberately flipped labels put a ceiling well below 1.0; the best observed here is 0.864.`,
            },
          ],
          explain: `This closes the sheet: the seed is the one parameter that changes the <i>starting point</i> rather than the budget or the capacity. Same data, same architecture, different draw of initial weights — and the difference in final accuracy (0.850 vs 0.864) is run-to-run noise, not a better model.`,
        },
      ],
    },
  ],
};
