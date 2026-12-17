# Question bank and teaching flow

The stage map in `js/app.js` remains the source of truth for grade, semester,
and topic scope. There are 72 stages per grade and 432 stages in total.
Each stage draws ten questions from its configured topics; retries retain failed
questions and their teacher explanations.

## Question selection

`js/exam-questions.js` supplies original exam-style templates for all 178
non-review topics in the current curriculum. The two review topics continue to
select from their existing component topics. Related skills share template code,
with different parameters or branches where the learning objective differs.

For each generated question, the engine has a 65% chance of trying the exam
bank. Otherwise it uses the existing practice generator. This is a probability
per draw, not a guaranteed distribution within each ten-question stage.

Templates include missing quantities, reversed comparisons, place-value
regrouping, reading tables or pictographs, selecting a valid statement or
expression, mixed units, practical applications, and multistep reasoning.
Distractors represent mistakes such as ignoring a remainder, swapping a
fraction's numerator and denominator, using the wrong percentage base, or
confusing perimeter, area, and volume.

The common question builder always includes the answer and produces exactly four
choices. It removes duplicate numeric values, including equivalent fractions,
mixed numbers, and decimals with matching units, and fills any remaining slots.
Existing saved retry questions also pass through this normalization when loaded.

## Teacher explanations

New exam templates return structured `lessonSteps` alongside their answer,
choices, and compact explanation. Each lesson starts by reading the question,
then builds a representation, reasons through the specific quantities, checks
the result against the original conditions, and states the final answer.
Teacher steps are saved with failed questions so retries use the same lesson.

Existing practice questions use constructive arithmetic lessons or topic-based
reasoning prompts. Supported calculation paths include make-ten, breaking ten,
place-value carrying and borrowing, decomposition of multiplication, division
by grouping, equal-part fraction strips, and verified arithmetic in calculation
order. Generic prompts reuse the question's existing explanation; they do not
claim to infer a complete geometric diagram from text.

After answering, use **Next step** or **Previous step** to control the pace.
The teacher playback button reads the lesson in Traditional Chinese from the
beginning. Pause stops at the current step. Changing the voice setting pauses
playback; use replay to start again. Silent playback allows reading time based
on the narration length. Available voices and pronunciation depend on the
browser and operating system.

## References and limits

The reference review used these public indexes:

1. [Tcool](https://www.tcool.cc/), including its grade, subject, semester,
   publisher, and exam-period filters and elementary-school paper links.
2. [Melances test bank](https://melances.com/test-bank/), including the
   Kang Hsuan mathematics folders linked from its grade pages.

Sample pages inspected from those linked folders were:

1. [Dahu Elementary, grade 1, 109 first-semester midterm](https://drive.google.com/file/d/1HX6lkWNP_gHcVsF73scuTo5EFWsYNYLm/view).
2. [Heshun Elementary, grade 3, 114 first assessment](https://drive.google.com/file/d/1XeBj-0cgC1b-FkXyybqydHGK2SyFImoc/view).
3. [Heshun Elementary, grade 5, 114 first assessment](https://drive.google.com/file/d/1Ja1I-MGHAnbpGGWZTgwL5N_G48qEgnWC/view).
4. [Heshun Elementary, grade 6, 114 first assessment](https://drive.google.com/file/d/1r7pO7wotR1MHNGOI27EwZov8zAtqpcmz/view).

These informed question formats and common mistakes. The game does not bundle
or reproduce the source papers. Wording, scenarios, parameters, options, and
teaching scripts are original. Alignment means matching the existing project's
configured topic map; the older sample papers do not establish official
approval or independently verify the entire current-year publisher sequence.

## Extend and verify

Add or revise templates under the exact existing topic ID. Keep quantities
within the lesson's number range and prerequisite skills. State units,
rounding, endpoints, capacity limits, and whether elapsed time includes breaks
whenever they affect the answer. Check that every distractor is wrong for the
actual wording, rather than merely a different string.

Each template must return `text`, `answer`, `options`, `tag`, `explanation`, and
`lessonSteps`. A teaching step has `title`, `teacherSay`, and `board` strings.
The renderer escapes these strings; use text rather than embedded HTML.

From the repository root, with Node.js 18 or newer:

```sh
node --check js/exam-questions.js
node --check js/math-explainer.js
node --check js/app.js
node --check sw.js
node --test tests/*.test.cjs
```

The tests sample every generator topic, exercise minimum and maximum template
parameters, check all 432 stages, check selected application answers from their
question quantities, and verify rendering and playback behavior.
Sampling is not an exhaustive proof that every random parameter combination or
legacy textual distractor has been reviewed for mathematical correctness.

The browser smoke test uses an installed Chrome or Chromium. If it is not
found automatically, set its executable path explicitly:

```sh
CHROME_BIN=/path/to/chromium node --test tests/browser-smoke.test.cjs
```

Replace `/path/to/chromium` with the installed executable. Without a browser,
that test reports a skip; the remaining tests still run.
