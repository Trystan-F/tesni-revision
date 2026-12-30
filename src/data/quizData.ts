export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchSet {
  id: string;
  title: string;
  blurb: string;
  pairs: MatchPair[];
}

export interface QuizQuestion {
  id: string;
  topic: string;
  prompt: string;
  options: string[];
  answers: number[];
  explanation: string;
  official?: boolean;
}

export const matchSets: MatchSet[] = [
  {
    id: "myotomes",
    title: "Myotomes",
    blurb: "Match each root to the movement used in the handbook grid.",
    pairs: [
      { id: "c1", left: "C1", right: "Neck flexors" },
      { id: "c2", left: "C2", right: "Neck extensors" },
      { id: "c3", left: "C3", right: "Neck side flexors" },
      { id: "c4", left: "C4", right: "Shoulder girdle elevators" },
      { id: "c5", left: "C5", right: "Shoulder abductors" },
      { id: "c6", left: "C6", right: "Elbow flexors" },
      { id: "c7", left: "C7", right: "Elbow extensors" },
      { id: "c8", left: "C8", right: "Thumb extensors" },
      { id: "t1", left: "T1", right: "Finger abductors" },
      { id: "l2", left: "L2", right: "Hip flexors" },
      { id: "l3", left: "L3", right: "Knee extensors" },
      { id: "l4", left: "L4", right: "Ankle dorsiflexors and invertors" },
      { id: "l5", left: "L5", right: "Toe extensors" },
      { id: "s1", left: "S1", right: "Foot evertors" },
      { id: "s2", left: "S2", right: "Ankle plantarflexors" },
      { id: "s12", left: "S1 and S2", right: "Knee flexors" },
    ],
  },
  {
    id: "reflexes",
    title: "Deep tendon reflexes",
    blurb: "Match the root to the reflex, including levels with no reflex.",
    pairs: [
      { id: "c5", left: "C5", right: "Biceps" },
      { id: "c6", left: "C6", right: "Brachioradialis" },
      { id: "c7", left: "C7", right: "Triceps" },
      { id: "c8", left: "C8", right: "Finger flexion" },
      { id: "t1", left: "T1", right: "No reflex" },
      { id: "l12", left: "L1/2", right: "No reflex" },
      { id: "l34", left: "L3/4", right: "Knee / quadriceps jerk" },
      { id: "l5", left: "L5", right: "No reflex" },
      { id: "s1", left: "S1", right: "Ankle / Achilles jerk" },
    ],
  },
  {
    id: "reflex-grades",
    title: "Reflex grading",
    blurb: "Match the grade to the handbook interpretation.",
    pairs: [
      { id: "g0", left: "0", right: "Absent" },
      { id: "g1r", left: "1±", right: "Present with reinforcement" },
      { id: "g1", left: "1+", right: "Diminished / sluggish" },
      { id: "g2", left: "2+", right: "Normal" },
      { id: "g3", left: "3+", right: "Increased" },
    ],
  },
  {
    id: "umn-lmn",
    title: "UMNL vs LMNL",
    blurb: "Sort each clinical feature to the lesion type.",
    pairs: [
      { id: "u1", left: "UMNL", right: "Spasticity or high tone" },
      { id: "u2", left: "UMNL", right: "Brisk / increased reflexes" },
      { id: "u3", left: "UMNL", right: "Clonus and positive Babinski" },
      { id: "u4", left: "UMNL", right: "Sensory change of a whole limb or segment" },
      { id: "l1", left: "LMNL", right: "Weakness or wasting in a root or nerve" },
      { id: "l2", left: "LMNL", right: "Absent or diminished reflexes" },
      { id: "l3", left: "LMNL", right: "Fasciculation" },
      { id: "l4", left: "LMNL", right: "Sensory change in a dermatome or nerve" },
    ],
  },
  {
    id: "oxford",
    title: "Oxford strength grades",
    blurb: "Match each grade to its definition.",
    pairs: [
      { id: "o0", left: "Grade 0", right: "No contraction" },
      { id: "o1", left: "Grade 1", right: "Flicker of contraction" },
      { id: "o2", left: "Grade 2", right: "Full range, gravity eliminated" },
      { id: "o3", left: "Grade 3", right: "Full range against gravity, with a hold" },
      { id: "o4", left: "Grade 4", right: "Full range against minimal resistance" },
      { id: "o5", left: "Grade 5", right: "Full range against maximum resistance" },
    ],
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: "off-1",
    topic: "nerve-integrity",
    official: true,
    prompt: "Absent left ankle jerk. Which finding is correct?",
    options: ["S1 nerve root compression L", "S1 nerve root compression R", "L5 nerve root compression L"],
    answers: [0],
    explanation: "The ankle jerk is an S1 reflex. An absent left AJ points to left S1 root compression.",
  },
  {
    id: "off-2",
    topic: "nerve-integrity",
    official: true,
    prompt: "Diminished power in the bilateral quadriceps. Which findings can be correct?",
    options: ["Bilateral femoral nerve lesion", "Bilateral L3 myotome loss", "Bilateral L5 myotome loss"],
    answers: [0, 1],
    explanation: "Knee extension is L3. A bilateral femoral nerve lesion is also possible, though a central or bilateral L3 cause is more likely.",
  },
  {
    id: "off-3",
    topic: "nerve-integrity",
    official: true,
    prompt: "Altered sensation on the right thumb / lateral hand, as in the official quiz figure. Which finding is correct?",
    options: ["Altered sensation R C8", "Altered sensation R C7", "Altered sensation R C6"],
    answers: [2],
    explanation: "The official answer key marks altered sensation R C6. C6 supplies the thumb and lateral forearm.",
  },
  {
    id: "off-4",
    topic: "nerve-integrity",
    official: true,
    prompt: "Diminished power of the right shoulder girdle elevators. Which finding is correct?",
    options: ["Bilateral C4 myotome loss", "R sided C4 myotome loss", "R sided C6 myotome loss"],
    answers: [1],
    explanation: "Shoulder girdle elevation is the C4 myotome. The weakness is right-sided only.",
  },
  {
    id: "off-5",
    topic: "nerve-integrity",
    official: true,
    prompt: "Bilateral knee jerks diminished. Which findings can be correct?",
    options: ["Central cause of L3 compression", "Bilateral cause of L3 compression", "Bilateral cause of L4 compression"],
    answers: [0, 1, 2],
    explanation: "The knee jerk is L3/4. All three answers are technically correct; a central cause is more likely than bilateral peripheral causes.",
  },
  {
    id: "off-6",
    topic: "nerve-integrity",
    official: true,
    prompt: "Bilateral numbness in the groin / upper medial thigh, as in the official quiz figure. Which finding is correct?",
    options: ["L3 absent sensation L and R", "L1 absent sensation L and R", "S1 absent sensation L and R"],
    answers: [1],
    explanation: "The official answer key marks L1 absent sensation L and R.",
  },
  {
    id: "off-7",
    topic: "nerve-integrity",
    official: true,
    prompt: "Tingling that is not equal side to side and not confined to each dermatome. Which findings can be correct?",
    options: [
      "Non-dermatomal paraesthesia",
      "Bilateral C5, C6, C7 dermatomes affected",
      "Bilateral C3–T1 dermatomes affected",
    ],
    answers: [0],
    explanation: "Although many dermatomes seem involved, the changes are unequal and not entirely within each dermatome, so the finding is non-dermatomal paraesthesia.",
  },
  {
    id: "mlt-1",
    topic: "muscle-length",
    prompt: "What is the normal hamstring length with the contralateral leg extended?",
    options: ["60° hip flexion", "80° hip flexion", "90° hip flexion", "110° hip flexion"],
    answers: [1],
    explanation: "The workbook lists 80° hip flexion with the other leg extended, and 90° with the other leg flexed.",
  },
  {
    id: "mlt-2",
    topic: "muscle-length",
    prompt: "Thomas test: normal iliopsoas length is",
    options: ["0° hip extension, 10° with overpressure", "10° hip flexion", "20° hip extension", "90° knee flexion only"],
    answers: [0],
    explanation: "Iliopsoas: 0° hip extension, 10° with overpressure. Rectus femoris: 90° knee flexion, 125° with overpressure.",
  },
  {
    id: "mlt-3",
    topic: "muscle-length",
    prompt: "A positive Ober test means",
    options: [
      "The hip falls below horizontal",
      "The relaxed hip remains abducted and does not fall below horizontal",
      "The knee cannot flex to 90°",
      "The ankle cannot dorsiflex",
    ],
    answers: [1],
    explanation: "Ober is traditionally all-or-none: tight TFL/ITB if the hip stays abducted above horizontal.",
  },
  {
    id: "gon-1",
    topic: "goniometry",
    prompt: "Hip abduction goniometry: where is the axis?",
    options: ["Greater trochanter", "ASIS of the measured side", "Midpoint of the patella", "Iliac crest"],
    answers: [1],
    explanation: "Axis over the ASIS of the hip being measured. Stationary arm runs between the two ASISs.",
  },
  {
    id: "gon-2",
    topic: "goniometry",
    prompt: "The trick movement for hip flexion goniometry is",
    options: ["Lumbar extension", "Lumbar flexion", "Hip external rotation", "Knee valgus"],
    answers: [1],
    explanation: "The handbook lists flexion of the lumbar spine as the trick movement.",
  },
  {
    id: "gon-3",
    topic: "goniometry",
    prompt: "Shoulder abduction trick movements include",
    options: [
      "Contralateral trunk side flexion, scapular elevation and shoulder flexion",
      "Lumbar extension only",
      "Elbow flexion only",
      "Wrist deviation",
    ],
    answers: [0],
    explanation: "Those three substitutions are listed for shoulder abduction.",
  },
  {
    id: "lig-1",
    topic: "ligaments",
    prompt: "The ACL limits",
    options: ["Posterior tibial translation", "Anterior tibial translation", "Valgus", "Varus"],
    answers: [1],
    explanation: "ACL limits anterior translation of the tibia on the femur.",
  },
  {
    id: "lig-2",
    topic: "ligaments",
    prompt: "The iliofemoral ligament limits",
    options: [
      "Hip flexion only",
      "Hip extension, adduction and lateral rotation",
      "Hip abduction only",
      "Knee valgus",
    ],
    answers: [1],
    explanation: "Iliofemoral: limits hip extension, adduction and lateral rotation.",
  },
  {
    id: "lig-3",
    topic: "ligaments",
    prompt: "The anterior talofibular ligament resists",
    options: ["Eversion", "Forward displacement of the foot", "Knee extension", "Hip rotation"],
    answers: [1],
    explanation: "ATFL resists forward displacement of the foot and is the usual inversion-sprain ligament.",
  },
  {
    id: "hip-1",
    topic: "hip-fracture",
    prompt: "A femoral neck fracture is",
    options: ["Extracapsular", "Intracapsular", "Always subtrochanteric", "A tibial plateau injury"],
    answers: [1],
    explanation: "Femoral neck fractures are intracapsular and risk avascular necrosis.",
  },
  {
    id: "hip-2",
    topic: "hip-fracture",
    prompt: "Typical clinical presentation of #NOF includes",
    options: [
      "Longer leg, internally rotated",
      "Shorter leg, externally rotated, unable to weight bear",
      "Isolated knee locking",
      "Wrist drop",
    ],
    answers: [1],
    explanation: "The lecture lists groin/thigh ache, inability to weight bear, shorter leg and external rotation.",
  },
  {
    id: "hip-3",
    topic: "hip-fracture",
    prompt: "Early post-op goals after hip fracture surgery include",
    options: [
      "Prolonged bed rest",
      "Early weight bearing and mobilisation, breathing exercises and ankle pumps",
      "No sitting for 6 weeks",
      "Avoid all walking aids",
    ],
    answers: [1],
    explanation: "Prolonged bed rest raises pressure-sore, pneumonia, deconditioning and DVT risk. Early mobilisation is the goal.",
  },
  {
    id: "oa-1",
    topic: "oa-ra",
    prompt: "OA X-ray features include",
    options: [
      "Joint-space narrowing, osteophytes, subchondral sclerosis and cysts",
      "Only periarticular osteopenia",
      "No bone change",
      "Isolated soft-tissue swelling with normal bone",
    ],
    answers: [0],
    explanation: "Those four radiographic features are listed in the OA lecture. Pain does not always match the X-ray.",
  },
  {
    id: "oa-2",
    topic: "oa-ra",
    prompt: "RA is distinguished from OA because RA is",
    options: [
      "Always a single-joint wear disease",
      "A systemic autoimmune disease, often symmetrical, with morning stiffness much longer than 30 minutes",
      "Only seen after age 75",
      "Limited to the DIP joints",
    ],
    answers: [1],
    explanation: "RA is autoimmune, multi-joint and usually symmetrical. OA morning stiffness is typically under 30 minutes.",
  },
  {
    id: "oa-3",
    topic: "oa-ra",
    prompt: "Knee OA most commonly starts in the",
    options: ["Lateral compartment", "Medial compartment", "Only the patella", "Proximal tibiofibular joint"],
    answers: [1],
    explanation: "The lecture notes the medial compartment is most commonly affected first.",
  },
  {
    id: "card-1",
    topic: "cardiac",
    prompt: "Sternal precautions after sternotomy include",
    options: [
      "No pushing or pulling with the arms, no lifting about 5 lb, do not sleep with arms behind the head",
      "Unlimited press-ups from day 1",
      "Sleeping with arms behind the head to stretch the scar",
      "Lifting 20 kg immediately",
    ],
    answers: [0],
    explanation: "Those precautions help prevent sternal separation and wound breakdown.",
  },
  {
    id: "card-2",
    topic: "cardiac",
    prompt: "CABG graft vessels commonly include",
    options: [
      "Long saphenous vein, left internal mammary artery or radial artery",
      "Only the femoral artery",
      "The Achilles tendon",
      "The ACL",
    ],
    answers: [0],
    explanation: "The lecture lists venous, arterial or synthetic grafts, commonly LSV, LIMA or radial artery.",
  },
  {
    id: "card-3",
    topic: "cardiac",
    prompt: "A common early pulmonary problem after cardiac surgery is",
    options: ["Basal atelectasis", "Isolated ankle sprain", "Frozen shoulder only", "Plantar fasciitis"],
    answers: [0],
    explanation: "Pain and shallow breathing reduce basal ventilation. Supported cough and early mobilisation help.",
  },
  {
    id: "ox-1",
    topic: "clinical",
    prompt: "Oxford grade 3 means",
    options: [
      "Flicker only",
      "Full range with gravity eliminated",
      "Full range against gravity, with a hold",
      "Full range against maximum resistance",
    ],
    answers: [2],
    explanation: "Grade 3 is full range against gravity with a hold.",
  },
  {
    id: "ref-1",
    topic: "nerve-integrity",
    prompt: "A normal reflex grade is",
    options: ["0", "1+", "2+", "3+"],
    answers: [2],
    explanation: "2+ is normal. 3+ is increased and raises the question of CNS disease.",
  },
];

export const QUIZ_TOPICS = [
  { id: "all", title: "Mixed exam quiz" },
  { id: "nerve-integrity", title: "Nerve integrity" },
  { id: "muscle-length", title: "Muscle length" },
  { id: "goniometry", title: "Goniometry" },
  { id: "ligaments", title: "Ligaments" },
  { id: "hip-fracture", title: "Hip fractures" },
  { id: "oa-ra", title: "OA vs RA" },
  { id: "cardiac", title: "Post cardiac surgery" },
  { id: "clinical", title: "Clinical measures" },
  { id: "muscles", title: "Muscle origins" },
  { id: "surface-marking", title: "Surface marking" },
  { id: "nerves", title: "Nerve courses" },
  { id: "assessment-skills", title: "Auscultation and breathing" },
];

export function questionsForTopic(topic: string | null): QuizQuestion[] {
  if (!topic || topic === "all") return quizQuestions;
  return quizQuestions.filter((item) => item.topic === topic);
}
