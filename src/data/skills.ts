export interface SkillSection {
  id: string;
  title: string;
  points: string[];
}

export interface SkillGuide {
  id: "auscultation" | "breathing";
  title: string;
  station: string;
  lede: string;
  images: { src: string; alt: string; caption: string }[];
  sections: SkillSection[];
  sequence: string[];
}

export const skillGuides: SkillGuide[] = [
  {
    id: "auscultation",
    title: "Chest auscultation",
    station: "Practical 2 · Assessment skills",
    lede: "Listening to breath sounds with a stethoscope. In the DOPS exam, only discussion of normal breath sounds is assessed.",
    images: [
      { src: "anatomy/stethoscope.png", alt: "Parts of a stethoscope", caption: "Check both earpieces, intact tubing and a working diaphragm or bell." },
      { src: "anatomy/listening-points.png", alt: "Chest auscultation listening points", caption: "Start anteriorly in the upper zones, then move to the posterior chest. Always compare sides." },
      { src: "anatomy/lung-zones.png", alt: "Lung zones for auscultation", caption: "Upper, middle and lower zones on anterior, posterior and lateral projections." },
      { src: "anatomy/lung-lobes.png", alt: "Lung lobes, anterior view", caption: "Right lung: upper, middle and lower lobes. Left lung: upper and lower lobes, cardiac notch and lingula." },
      { src: "anatomy/lung-surface-slide.png", alt: "Lung surface anatomy slide from the auscultation guide", caption: "Use the dedicated surface-marking sheet if this slide and the marking sheet differ." },
    ],
    sections: [
      {
        id: "intro",
        title: "What auscultation is for",
        points: [
          "Auscultation is listening to internal body sounds with a stethoscope.",
          "Chest auscultation listens to breath sounds, which may be normal or added.",
          "It helps assess tracheobronchial airflow and sounds transmitted through lung tissue and the pleural space.",
          "It is used with other cardiorespiratory assessment to explore retained secretions or reduced expansion, and as a pre- and post-treatment outcome measure.",
        ],
      },
      {
        id: "before",
        title: "Before the test",
        points: [
          "Check the stethoscope is in good working order: both earpieces, intact tubing and a working diaphragm or bell.",
          "Clean the stethoscope thoroughly with mediwipes.",
          "Prepare the environment: adequate space, privacy, comfortable temperature, and as quiet as possible.",
          "Explain the purpose of the test and check contraindications and precautions.",
          "Gain informed consent.",
          "Gather patient details.",
          "Prepare the patient: top off in the exam setting; suitable seating with feet on the floor; sit on the corner of the plinth if that helps access; hands on the lap to move the scapulae off the posterior chest wall.",
          "Wash hands.",
        ],
      },
      {
        id: "contra",
        title: "Contraindications and precautions",
        points: [
          "Acute disorders affecting the procedure, such as vomiting, nausea, vertigo, dizziness or light-headedness.",
          "Skin integrity or condition of the chest wall, such as burns, rash, wounds or chest drains.",
        ],
      },
      {
        id: "perform",
        title: "Performing auscultation",
        points: [
          "Ask the person to take slightly deeper breaths through an open mouth.",
          "Ask them to stop and tell you if they feel light-headed or dizzy. They can raise a hand if you cannot hear them clearly.",
          "Orientate the earpieces to face forwards and insert them.",
          "Ensure the diaphragm is on. Tapping the diaphragm should give a louder sound when it is on.",
          "Place the diaphragm flat on the chest wall, directly on the skin, making full contact.",
          "Listen systematically: anterior upper zones first, working down and laterally, then posterior chest from upper to lower zones.",
          "Always compare sides, for example right apical zone with left apical zone.",
          "Listen to at least one full breath cycle at each point. Expiration is passive, not forced.",
          "Maintain dignity. If the diaphragm must go beneath clothing, explain why and only proceed with consent.",
          "Allow a rest if needed or if the person feels light-headed.",
        ],
      },
      {
        id: "zones",
        title: "Listening zones",
        points: [
          "A common mistake is to listen too low on the chest.",
          "Upper zone: extending down to the level of the fourth rib.",
          "Middle zone: extending to the level of the sixth rib.",
          "Lower zone: extending to the base of the lung.",
        ],
      },
      {
        id: "consider",
        title: "Points to consider",
        points: [
          "Very muscular or adipose chests may make breath sounds appear quieter.",
          "If a person is emaciated, breath sounds may appear louder.",
          "Clothing or chest hair can mimic added sounds such as crackles. Listening over clothing reduces intensity.",
          "If you hear nothing, check earpiece direction, that the diaphragm is on and on the skin, that breathing is slightly deep, and that you are over lung tissue.",
        ],
      },
      {
        id: "after",
        title: "After the test",
        points: [
          "Assess the patient and check for adverse effects.",
          "Allow the patient to put their top back on and make them comfortable.",
          "Document assessment findings.",
        ],
      },
      {
        id: "findings",
        title: "Normal findings",
        points: [
          "Breath sounds are louder and harsher over the trachea and larger airways, and softer over smaller airways.",
          "Document whether breath sounds were present at all lung zones in both lungs, and whether intensity was normal.",
          "A healthy report is similar to: breath sounds present and normal in all lung zones.",
          "If quieter in one area: breath sounds present throughout all lung zones, reduced in left lower lobe posteriorly.",
          "Added sounds are Level 5 content. Level 4 and the DOPS exam focus on normal breath sounds.",
        ],
      },
    ],
    sequence: [
      "Check the stethoscope",
      "Clean the stethoscope",
      "Prepare the environment",
      "Explain the test and check contraindications",
      "Gain informed consent",
      "Prepare the patient and wash hands",
      "Ask for slightly deeper open-mouth breaths",
      "Listen anteriorly, upper to lower, comparing sides",
      "Listen posteriorly, upper to lower, comparing sides",
      "Check for adverse effects and document findings",
    ],
  },
  {
    id: "breathing",
    title: "Breathing pattern",
    station: "Practical 2 · Assessment skills",
    lede: "Movement analysis of breathing at rest. Observe six elements, then document rate, ratio and chest movement.",
    images: [
      { src: "anatomy/breathing-muscles.png", alt: "Muscles of inspiration and expiration", caption: "Principal and accessory muscles of inspiration, and quiet versus active expiration." },
      { src: "anatomy/pump-bucket-handle.png", alt: "Pump handle and bucket handle rib movement", caption: "Pump handle increases the anterior-posterior dimension. Bucket handle increases the lateral dimension." },
      { src: "anatomy/paradoxical-breathing.png", alt: "Normal and paradoxical breathing", caption: "Normal breathing: chest and abdomen rise together. Paradoxical breathing: they move in opposite directions." },
    ],
    sections: [
      {
        id: "why",
        title: "Why it matters",
        points: [
          "Breathing pattern is part of movement analysis.",
          "It can show how the respiratory and musculoskeletal systems respond to load, such as exercise, injury or pathology.",
        ],
      },
      {
        id: "elements",
        title: "Six elements",
        points: [
          "Pursed lips.",
          "Accessory muscle usage.",
          "Inspiratory/expiratory ratio.",
          "Respiratory rate.",
          "Chest movement: bucket handle and pump handle.",
          "Synchronisation of the abdomen.",
        ],
      },
      {
        id: "precautions",
        title: "Precautions",
        points: [
          "There are no contraindications to assessing breathing pattern.",
          "Be mindful of current status and anything that may affect breathing or your ability to assess it, such as pain or acute illness including vomiting.",
          "Ideally observe breathing in its natural state, because people may change the pattern when they know they are being watched.",
        ],
      },
      {
        id: "detail",
        title: "What to look for",
        points: [
          "Pursed-lip breathing: breathing out through pursed lips creates internal positive expiratory end pressure and can splint airways open. It is commonly seen in COPD.",
          "Accessory muscles: neck, shoulder and chest muscles assist breathing. Look for elevation of ribs, clavicles and shoulders, and activity in sternocleidomastoid, scalenes and pectoralis minor.",
          "I:E ratio at rest is normally 1:2. Inspiration is active; expiration is passive and usually longer.",
          "Respiratory rate: count full breaths in 30 seconds and double the figure. Normal is 12–20 breaths per minute.",
          "Bucket handle: rib elevation increases the lateral dimension. Pump handle: superior and anterior sternal movement increases the anterior-posterior dimension.",
          "Normal synchrony: the diaphragm flattens and the chest and abdomen expand on inspiration, then reduce on expiration.",
          "Paradoxical breathing: chest and abdomen move in opposite directions. Diaphragmatic weakness can pull the abdomen up on inspiration. Impaired intercostals can pull the rib cage in while the abdomen expands.",
          "Paradoxical breathing can be caused by muscular or neurological problems, chest trauma and airway blockage. It can be normal in children under two.",
        ],
      },
      {
        id: "procedure",
        title: "Procedure",
        points: [
          "Explain the purpose of the test and check precautions.",
          "Gain informed consent, for example: I am going to look at the way you are breathing at rest. You just need to continue breathing as you are now. Are you happy for me to continue?",
          "Request the patient removes their top. Modesty must be maintained.",
          "Observe the breathing pattern and take the respiratory rate.",
          "Check the patient for any adverse effects.",
        ],
      },
      {
        id: "docs",
        title: "Documentation example",
        points: [
          "Verbal consent gained to assess the respiratory system.",
          "Patient in long sitting. RR at rest 12 breaths/min, I:E 1:2.",
          "Chest expansion apical greater than basal, no accessory muscle use.",
          "After 1 minute of star jumps: RR 15 breaths/min, I:E 1:1.5.",
          "Chest expansion apical less than basal. Recovered in 5 minutes, no adverse effects.",
        ],
      },
    ],
    sequence: [
      "Explain the purpose and check precautions",
      "Gain informed consent",
      "Ask the patient to remove their top, maintaining modesty",
      "Observe the six elements of breathing pattern",
      "Count respiratory rate over 30 seconds and double it",
      "Check for adverse effects and document findings",
    ],
  },
];

export function skillById(id: string): SkillGuide | undefined {
  return skillGuides.find((item) => item.id === id);
}
