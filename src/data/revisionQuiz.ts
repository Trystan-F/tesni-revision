import { markingPoints, MARKING_TRACKS } from "./marking";
import { muscles, type Muscle, type MuscleField, type MuscleRegionId } from "./muscles";
import { nerves } from "./nerves";
import type { QuizQuestion } from "./quizData";

function shuffle<T>(items: T[], seed: number): T[] {
  const next = [...items];
  let value = seed;
  for (let i = next.length - 1; i > 0; i -= 1) {
    value = (value * 1664525 + 1013904223) % 4294967296;
    const j = value % (i + 1);
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

function pickDistractors(correct: string, pool: string[], count: number, seed: number): string[] {
  const options = unique(pool.filter((item) => item !== correct && !isParentNerveDistractor(correct, item)));
  return shuffle(options, seed).slice(0, count);
}

function isParentNerveDistractor(correct: string, option: string): boolean {
  const answer = correct.toLowerCase();
  const choice = option.toLowerCase();
  if (answer.includes("posterior interosseous") && choice === "radial nerve") return true;
  if (answer.includes("anterior interosseous") && (choice === "median nerve" || choice === "median and ulnar nerves")) {
    return true;
  }
  return false;
}

function muscleQuestion(
  id: string,
  prompt: string,
  correct: string,
  pool: string[],
  explanation: string,
  seed: number,
): QuizQuestion | null {
  const distractors = pickDistractors(correct, pool, 3, seed);
  if (distractors.length < 2) return null;
  const options = shuffle([correct, ...distractors], seed + 17);
  return {
    id,
    topic: "muscles",
    prompt,
    options,
    answers: [options.indexOf(correct)],
    explanation,
  };
}

function regionPool(region: MuscleRegionId, field: MuscleField): string[] {
  return muscles.filter((item) => item.region === region).map((item) => item[field]);
}

export function buildMuscleQuestions(): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  muscles.forEach((item, index) => {
    const origin = muscleQuestion(
      `mq-${item.id}-origin`,
      `What is the origin of ${item.name}?`,
      item.origin,
      regionPool(item.region, "origin"),
      `${item.name}: ${item.origin}.`,
      index + 3,
    );
    const insertion = muscleQuestion(
      `mq-${item.id}-insertion`,
      `Where does ${item.name} insert?`,
      item.insertion,
      regionPool(item.region, "insertion"),
      `${item.name}: ${item.insertion}.`,
      index + 11,
    );
    const reverse = muscleQuestion(
      `mq-${item.id}-reverse`,
      `Which muscle has this origin and insertion? Origin: ${item.origin}. Insertion: ${item.insertion}.`,
      item.name,
      muscles.filter((entry) => entry.region === item.region).map((entry) => entry.name),
      `${item.name}.`,
      index + 19,
    );
    const nerve = muscleQuestion(
      `mq-${item.id}-nerve`,
      `What is the innervation of ${item.name}?`,
      item.innervation,
      regionPool(item.region, "innervation").concat(muscles.map((entry) => entry.innervation)),
      `${item.name}: ${item.innervation}.`,
      index + 29,
    );
    for (const question of [origin, insertion, reverse, nerve]) {
      if (question) questions.push(question);
    }
  });
  return questions;
}

export function buildMarkingQuestions(): QuizQuestion[] {
  const questions: QuizQuestion[] = [
    {
      id: "mk-sa",
      topic: "surface-marking",
      prompt: "Which landmark helps you find the 2nd rib before marking the heart?",
      options: ["Sternal angle", "Xiphoid process", "Inferior angle of the scapula", "T10 spinous process"],
      answers: [0],
      explanation: "Find the sternal angle, which will lead to finding the 2nd rib.",
    },
    {
      id: "mk-apex",
      topic: "surface-marking",
      prompt: "Where is the apex beat marked?",
      options: [
        "5th left intercostal space, 9 cm left of the midline",
        "5th left intercostal space, 3 cm left of the midline",
        "Lower border of the left 2nd costal cartilage",
        "6th left costal cartilage, 9 cm left of the midline",
      ],
      answers: [0],
      explanation: "The apex beat is in the 5th left intercostal space, 9 cm left of the midline.",
    },
    {
      id: "mk-ul",
      topic: "surface-marking",
      prompt: "The upper left heart point is",
      options: [
        "Lower border of left 2nd costal cartilage, 3 cm left of the midline",
        "Upper border of left 3rd costal cartilage, 3 cm left of the midline",
        "Lower border of left 3rd costal cartilage, 9 cm left of the midline",
        "2nd left intercostal space, 9 cm left of the midline",
      ],
      answers: [0],
      explanation: "Upper limit: lower border of left 2nd costal cartilage, 3 cm left of the midline.",
    },
    {
      id: "mk-ur",
      topic: "surface-marking",
      prompt: "The upper right heart point is",
      options: [
        "Upper border of right 3rd costal cartilage, 3 cm right of the midline",
        "Lower border of right 2nd costal cartilage, 3 cm right of the midline",
        "Upper border of right 2nd costal cartilage, 9 cm right of the midline",
        "3rd right intercostal space on the mid-clavicular line",
      ],
      answers: [0],
      explanation: "Upper limit: upper border of right 3rd costal cartilage, 3 cm right of the midline.",
    },
    {
      id: "mk-lr",
      topic: "surface-marking",
      prompt: "The lower right heart point is",
      options: [
        "Lower border of right 6th costal cartilage, 3 cm right of the midline",
        "Lower border of right 5th costal cartilage, 9 cm right of the midline",
        "6th right intercostal space, 3 cm right of the midline",
        "Xiphisternal junction",
      ],
      answers: [0],
      explanation: "Lower limit: lower border of right 6th costal cartilage, 3 cm right of the midline.",
    },
    {
      id: "mk-rl-apex",
      topic: "surface-marking",
      prompt: "The apex of the right lung is marked",
      options: [
        "2.5 cm above the medial end of the right clavicle",
        "At the medial end of the right clavicle",
        "2.5 cm below the right clavicle",
        "At the sternal angle",
      ],
      answers: [0],
      explanation: "Apex: 2.5 cm above the medial end of the right clavicle.",
    },
    {
      id: "mk-rl-ant",
      topic: "surface-marking",
      prompt: "The anterior border of the right lung runs downwards and medially to",
      options: [
        "The 6th or 7th chondro-sternal junction",
        "The 4th chondro-sternal junction only",
        "The 8th rib in the mid-axillary line",
        "T10",
      ],
      answers: [0],
      explanation: "Right anterior border: downwards and medially to the 6th or 7th chondro-sternal junction.",
    },
    {
      id: "mk-ll-notch",
      topic: "surface-marking",
      prompt: "On the left lung, after reaching the 4th chondro-sternal junction the anterior border",
      options: [
        "Runs laterally for 2.5 cm along the 4th costal cartilage, then down to the 6th costal cartilage",
        "Continues straight down the sternal edge to the 8th rib",
        "Crosses to the right of the sternum",
        "Ends at the 4th costal cartilage",
      ],
      answers: [0],
      explanation: "Left anterior border: to the 4th chondro-sternal junction, laterally 2.5 cm, then down to the 6th costal cartilage.",
    },
    {
      id: "mk-inf",
      topic: "surface-marking",
      prompt: "The inferior lung border crosses the mid-axillary line at the",
      options: ["8th rib", "6th rib", "10th rib", "4th rib"],
      answers: [0],
      explanation: "Inferior border: downwards and laterally to the 8th rib in the mid-axillary line.",
    },
    {
      id: "mk-t10",
      topic: "surface-marking",
      prompt: "The inferior lung border continues medially to",
      options: [
        "About 1.75 cm lateral to the spinous process of T10",
        "The spinous process of T12",
        "The inferior angle of the scapula only",
        "C7",
      ],
      answers: [0],
      explanation: "It continues medially to about 1.75 cm lateral to the spinous process of T10.",
    },
    {
      id: "mk-post",
      topic: "surface-marking",
      prompt: "The posterior lung border runs vertically upwards to",
      options: ["The level of C7", "The level of T1", "The spine of the scapula", "T4"],
      answers: [0],
      explanation: "From 1.75 cm lateral to T10 it runs vertically upwards to the level of C7.",
    },
    {
      id: "mk-oblique",
      topic: "surface-marking",
      prompt: "On the dedicated marking sheet, each oblique fissure starts",
      options: [
        "From T4 posterior, then down and lateral, crossing the 5th intercostal space at the mid-axillary line",
        "From 2 cm lateral to the T3 spine, crossing the 5th rib at the mid-axillary line",
        "From the 4th costal cartilage",
        "From T10",
      ],
      answers: [0],
      explanation: "The dedicated sheet: from T4 posterior, down and lateral, crosses the 5th intercostal space at the mid-axillary line and continues along the contour of the 6th rib.",
    },
    {
      id: "mk-horiz",
      topic: "surface-marking",
      prompt: "The horizontal fissure is marked",
      options: [
        "From the costal cartilage of the 4th rib, crossing the 5th rib at the mid-axillary line to join the oblique fissure",
        "From the 6th costal cartilage to T10",
        "Along the 2nd rib only",
        "On both lungs",
      ],
      answers: [0],
      explanation: "Horizontal fissure, right side only: from the costal cartilage of the 4th rib, crosses the 5th rib at the mid-axillary line to join the oblique fissure.",
    },
    {
      id: "mk-pleura",
      topic: "surface-marking",
      prompt: "Inferiorly, the pleura is marked",
      options: [
        "From the 6th costal cartilage to the 10th rib at the mid-axillary line, then transversely to T12",
        "Along the same line as the lung inferior border to T10",
        "From the 4th costal cartilage to T8",
        "Only on the left side",
      ],
      answers: [0],
      explanation: "The pleura follow the lungs except inferiorly: 6th costal cartilage to the 10th rib mid-axillary, then transversely to T12.",
    },
  ];

  markingPoints.forEach((point, index) => {
    const others = markingPoints.filter((item) => item.id !== point.id).map((item) => item.landmark);
    const distractors = pickDistractors(point.landmark, others, 3, index + 41);
    if (distractors.length < 2) return;
    const options = shuffle([point.landmark, ...distractors], index + 7);
    questions.push({
      id: `mk-pt-${point.id}`,
      topic: "surface-marking",
      prompt: `Which landmark matches “${point.title}”?`,
      options,
      answers: [options.indexOf(point.landmark)],
      explanation: point.landmark,
    });
  });

  MARKING_TRACKS.forEach((track) => {
    const firstOptions = shuffle(
      [track.steps[0], ...MARKING_TRACKS.filter((item) => item.id !== track.id).map((item) => item.steps[0])],
      track.steps[0].length,
    );
    questions.push({
      id: `mk-first-${track.id}`,
      topic: "surface-marking",
      prompt: `What is the first marking step for the ${track.title.toLowerCase()}?`,
      options: firstOptions,
      answers: [firstOptions.indexOf(track.steps[0])],
      explanation: track.steps[0],
    });
  });

  return questions;
}

export function buildNerveQuestions(): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  nerves.forEach((nerve, index) => {
    const rootOptions = shuffle(
      unique([nerve.roots, ...nerves.filter((item) => item.id !== nerve.id).map((item) => item.roots)]).slice(0, 4),
      index + 5,
    );
    if (!rootOptions.includes(nerve.roots)) rootOptions[0] = nerve.roots;
    questions.push({
      id: `nq-${nerve.id}-roots`,
      topic: "nerves",
      prompt: `${nerve.stationPrompt}. What are the nerve roots?`,
      options: rootOptions,
      answers: [rootOptions.indexOf(nerve.roots)],
      explanation: `${nerve.name}: ${nerve.roots}. ${nerve.formation}`,
    });

    if (nerve.course.length > 1) {
      const wrong = nerves
        .filter((item) => item.id !== nerve.id)
        .flatMap((item) => item.course)
        .slice(0, 3);
      const options = shuffle([nerve.course[0], ...wrong], index + 13);
      questions.push({
        id: `nq-${nerve.id}-course`,
        topic: "nerves",
        prompt: `Which statement starts the course of the ${nerve.name.toLowerCase()}?`,
        options,
        answers: [options.indexOf(nerve.course[0])],
        explanation: nerve.course[0],
      });
    }

    const motorWrong = nerves.filter((item) => item.id !== nerve.id).map((item) => item.motor);
    const motorOptions = shuffle([nerve.motor, ...pickDistractors(nerve.motor, motorWrong, 3, index + 21)], index + 8);
    questions.push({
      id: `nq-${nerve.id}-motor`,
      topic: "nerves",
      prompt: `What does the ${nerve.name.toLowerCase()} supply?`,
      options: motorOptions,
      answers: [motorOptions.indexOf(nerve.motor)],
      explanation: nerve.motor,
    });
  });
  return questions;
}

export function buildSkillQuestions(): QuizQuestion[] {
  return [
    {
      id: "sk-aus-1",
      topic: "assessment-skills",
      prompt: "Before chest auscultation you should",
      options: [
        "Check the stethoscope, clean it, prepare the environment, explain the test and check contraindications",
        "Start listening immediately over clothing",
        "Ask for forced expiration only",
        "Listen only on the left lower zone",
      ],
      answers: [0],
      explanation: "The guide lists stethoscope check, cleaning, environment, explanation and contraindications before consent and listening.",
    },
    {
      id: "sk-aus-2",
      topic: "assessment-skills",
      prompt: "A precaution for chest auscultation is",
      options: [
        "Skin integrity problems such as burns, rash, wounds or chest drains",
        "Any history of asthma",
        "Age over 40",
        "Wearing a top in clinic",
      ],
      answers: [0],
      explanation: "Contraindications/precautions: acute disorders affecting the procedure, and chest-wall skin integrity.",
    },
    {
      id: "sk-aus-3",
      topic: "assessment-skills",
      prompt: "The upper auscultation zone extends down to",
      options: ["The fourth rib", "The second rib", "The sixth rib", "The base of the lung"],
      answers: [0],
      explanation: "Upper zone to the fourth rib; middle zone to the sixth rib; lower zone to the base of the lung.",
    },
    {
      id: "sk-aus-4",
      topic: "assessment-skills",
      prompt: "At each listening point you should hear",
      options: [
        "At least one full breath cycle, with passive expiration",
        "Only forced expiration",
        "A single cough",
        "Heart sounds only",
      ],
      answers: [0],
      explanation: "Listen to at least one complete inspiration and expiration. Expiration is passive, not forced.",
    },
    {
      id: "sk-aus-5",
      topic: "assessment-skills",
      prompt: "In the DOPS exam, chest auscultation assessment focuses on",
      options: ["Normal breath sounds", "Added sounds only", "Spirometry values", "Peak flow"],
      answers: [0],
      explanation: "In the DOPS exam, only discussion of normal breath sounds will be assessed.",
    },
    {
      id: "sk-br-1",
      topic: "assessment-skills",
      prompt: "Normal respiratory rate at rest is",
      options: ["12–20 breaths per minute", "6–8 breaths per minute", "24–30 breaths per minute", "30–40 breaths per minute"],
      answers: [0],
      explanation: "Count full breaths in 30 seconds and double the figure. Normal is 12–20 bpm.",
    },
    {
      id: "sk-br-2",
      topic: "assessment-skills",
      prompt: "The normal inspiratory to expiratory ratio at rest is",
      options: ["1:2", "2:1", "1:1", "3:1"],
      answers: [0],
      explanation: "Inspiration is active and expiration is passive, so the usual ratio is 1:2.",
    },
    {
      id: "sk-br-3",
      topic: "assessment-skills",
      prompt: "Bucket-handle movement",
      options: [
        "Elevates the ribs and increases the lateral dimension",
        "Moves the sternum only",
        "Decreases the lateral dimension",
        "Is only seen in the abdomen",
      ],
      answers: [0],
      explanation: "Bucket handle: rib elevation increases lateral dimension. Pump handle increases the anterior-posterior dimension.",
    },
    {
      id: "sk-br-4",
      topic: "assessment-skills",
      prompt: "Breathing-pattern assessment",
      options: [
        "Has no contraindications, but current status such as pain or vomiting must be considered",
        "Is contraindicated in every respiratory patient",
        "Must always be done after maximal exercise",
        "Requires a stethoscope",
      ],
      answers: [0],
      explanation: "There are no contraindications, but be mindful of current status and anything affecting breathing.",
    },
    {
      id: "sk-br-5",
      topic: "assessment-skills",
      prompt: "The six elements of breathing pattern include",
      options: [
        "Pursed lips, accessory muscles, I:E ratio, respiratory rate, chest movement and abdominal synchrony",
        "Only respiratory rate and oxygen saturation",
        "Peak flow, FEV1 and FVC",
        "Heart surface markings",
      ],
      answers: [0],
      explanation: "The guide lists those six observed elements.",
    },
  ];
}

export const muscleQuestions = buildMuscleQuestions();
export const markingQuestions = buildMarkingQuestions();
export const nerveQuestions = buildNerveQuestions();
export const skillQuestions = buildSkillQuestions();
export const revisionQuestions = [...muscleQuestions, ...markingQuestions, ...nerveQuestions, ...skillQuestions];

export function questionsForRevision(topic: string | null): QuizQuestion[] {
  if (!topic || topic === "all") return revisionQuestions;
  return revisionQuestions.filter((item) => item.topic === topic);
}

export function muscleMatchPairs(region: string, field: MuscleField) {
  const pool = region === "all" ? muscles : muscles.filter((item) => item.region === region);
  return pool.slice(0, 8).map((item: Muscle) => ({
    id: item.id,
    left: item.name,
    right: item[field],
  }));
}

export const REVISION_QUIZ_TOPICS = [
  { id: "all", title: "All new revision" },
  { id: "muscles", title: "Muscles" },
  { id: "surface-marking", title: "Surface marking" },
  { id: "nerves", title: "Nerves" },
  { id: "assessment-skills", title: "Auscultation and breathing" },
];

