export interface PathologyGuide {
  id: string;
  title: string;
  week: string;
  summary: string;
  findings: string[];
  functionImpact: string[];
  adaptation: string[];
  links: string[];
}

export const pathologies: PathologyGuide[] = [
  {
    id: "ankle-sprain",
    title: "Ankle sprain",
    week: "Week 1",
    summary: "Usually an inversion injury that tears the lateral ligaments, most often ATFL, and triggers the inflammatory and repair sequence.",
    findings: [
      "Swelling, heat and pain around the lateral ankle.",
      "Reduced inversion control and possible ATFL laxity.",
      "X-ray may show soft-tissue swelling or a 5th metatarsal avulsion; Ottawa rules guide imaging.",
      "Proprioception and single-leg balance are often reduced.",
    ],
    functionImpact: [
      "Walking, stairs and uneven ground become painful and less stable.",
      "Push-off is weaker if plantarflexion or eversion is guarded.",
      "Reinjury risk stays high until strength and position sense recover.",
    ],
    adaptation: [
      "How would goniometry, girth and ligament palpation change after a sprain?",
      "How does the repair timeline affect when you progress loading?",
      "How might residual laxity change balance and gait?",
    ],
    links: ["Tissue repair", "Inflammation", "Tendon/ligament stress–strain", "ATFL"],
  },
  {
    id: "oa-ra",
    title: "OA and RA",
    week: "Week 2",
    summary: "OA is a whole-joint wear and repair disorder. RA is a systemic autoimmune synovitis that is usually symmetrical.",
    findings: [
      "OA: pain, stiffness under 30 minutes, crepitus, bony enlargement; X-ray joint-space loss, osteophytes, sclerosis, cysts.",
      "Knee OA often starts medially. Hip OA limits gait, stairs and putting on socks.",
      "RA: multi-joint, symmetrical, morning stiffness much longer than 30 minutes, fatigue and systemic features.",
      "X-ray change does not always match pain.",
    ],
    functionImpact: [
      "Reduced range, arthrogenic inhibition and weaker muscles limit stairs, grip and walking.",
      "RA can add tendon rupture, cervical myelopathy risk and cardiovascular disease.",
      "Flares reduce activity and sleep.",
    ],
    adaptation: [
      "How would Oxford grading and goniometry differ in a painful OA knee versus a RA hand?",
      "How do you interpret a scan that shows OA with little pain?",
      "What functional tasks would you ask about first?",
    ],
    links: ["Articular cartilage", "Sliding filament", "Knee and hip imaging"],
  },
  {
    id: "nof",
    title: "Fractured neck of femur",
    week: "Week 3",
    summary: "Proximal femoral fracture between the head and 5 cm distal to the lesser trochanter. Neck fractures are intracapsular; intertrochanteric fractures are extracapsular.",
    findings: [
      "Usually after a fall from standing in an older adult. Average age about 84.",
      "Groin or thigh ache, unable to weight bear, shorter leg, externally rotated.",
      "Intracapsular fractures risk avascular necrosis.",
      "Surgery may be fixation or arthroplasty, depending on displacement and site.",
    ],
    functionImpact: [
      "Immediate loss of independent walking.",
      "Bed rest raises pressure-sore, pneumonia, DVT and deconditioning risk.",
      "Less than half of survivors regain previous function; falls risk remains.",
    ],
    adaptation: [
      "How would true leg length and hip X-ray change after #NOF?",
      "How do weight-bearing precautions change transfers and gait practice?",
      "How do sarcopenia and balance loss contribute to the original fall?",
    ],
    links: ["Bone remodelling", "Hip imaging", "Postural control"],
  },
  {
    id: "stroke",
    title: "Stroke",
    week: "Week 4",
    summary: "A vascular brain injury that typically produces an upper motor neuron lesion, with weakness, altered tone and possible sensory loss.",
    findings: [
      "Contralateral weakness, brisk reflexes, possible spasticity, clonus or Babinski.",
      "Sensory loss may involve a whole limb rather than one dermatome.",
      "Imaging may show infarct or haemorrhage in a vascular territory.",
      "Balance, neglect and communication can all be affected.",
    ],
    functionImpact: [
      "Sit-to-stand, walking and upper-limb tasks become slow or unsafe.",
      "Learned non-use of the affected side limits recovery.",
      "Falls risk rises if postural reactions are delayed.",
    ],
    adaptation: [
      "How do UMNL findings differ from a peripheral nerve lesion on nerve integrity testing?",
      "How does lost proprioception change a motor skill?",
      "How would you adapt gait or transfer practice after stroke?",
    ],
    links: ["Motor pathway", "Sensory pathway", "Stretch reflex", "Neuroplasticity"],
  },
  {
    id: "shoulder-dislocation",
    title: "Dislocated shoulder",
    week: "Week 5",
    summary: "Most often anterior: the humeral head leaves the shallow glenoid, stretching the inferior capsule and risking labral or bony injury.",
    findings: [
      "Arm held in slight abduction and external rotation after anterior dislocation.",
      "AP X-ray: humeral head sits medially and inferiorly, off the glenoid.",
      "Possible Hill-Sachs defect or greater-tuberosity fracture.",
      "Axillary nerve sensation over the regimental badge area must be checked.",
    ],
    functionImpact: [
      "Overhead reach, dressing and carrying are painful or impossible at first.",
      "Recurrent instability limits sport and work above shoulder height.",
      "Protective sling posture can stiffen the joint.",
    ],
    adaptation: [
      "How would shoulder goniometry and apprehension change after dislocation?",
      "How do the glenoid labrum and inferior glenohumeral ligament normally provide stability?",
      "How might ageing cuff quality change recovery?",
    ],
    links: ["Shoulder imaging", "Glenohumeral ligaments", "Synaptic / motor control"],
  },
  {
    id: "copd",
    title: "COPD",
    week: "Week 6",
    summary: "Chronic airflow obstruction with loss of elastic recoil, air trapping and impaired gas exchange.",
    findings: [
      "Breathlessness, cough, reduced exercise tolerance.",
      "FEV1 falls more than FVC; PEFR is reduced.",
      "Chest X-ray may show hyperinflation and flattened diaphragms.",
      "Accessory muscle use and pursed-lip breathing are common.",
    ],
    functionImpact: [
      "Walking distance and stairs are limited by breathlessness.",
      "Exacerbations cause deconditioning and hospital admission.",
      "Anxiety about breathlessness further reduces activity.",
    ],
    adaptation: [
      "How would spirometry, chest expansion and breathing-pattern findings change?",
      "How does loss of recoil alter pulmonary ventilation?",
      "How would you adapt mobility practice when saturations fall?",
    ],
    links: ["Gas exchange", "Pulmonary ventilation", "Chest imaging"],
  },
  {
    id: "cardiac-surgery",
    title: "Post cardiac surgery",
    week: "Week 7",
    summary: "After CABG or other sternotomy surgery, physiotherapy manages breathing, circulation, sternal precautions and graded mobility.",
    findings: [
      "Sternotomy wound, drains, pacing wires; check the wound before moving.",
      "Basal atelectasis, low saturations and a weak cough are common.",
      "Saphenous-vein harvest site may be swollen or sore.",
      "Sternal precautions: no pushing/pulling, no lifting about 5 lb, no sleeping with arms behind the head.",
    ],
    functionImpact: [
      "Transfers and walking are limited by pain, drains and fatigue.",
      "Precautions change how the patient pushes up from a chair.",
      "Immobility raises DVT and pulmonary-complication risk.",
    ],
    adaptation: [
      "How do sternal precautions change sit-to-stand and walking-aid use?",
      "How would you adapt a cough or deep-breathing assessment?",
      "How does immobility alter capillary exchange and venous return?",
    ],
    links: ["The heart", "Blood vessels", "Capillary exchange", "Chest imaging"],
  },
  {
    id: "parkinsons",
    title: "Parkinson’s disease",
    week: "Week 8",
    summary: "Loss of nigrostriatal dopamine disrupts basal ganglia loops, producing bradykinesia, rigidity, rest tremor and postural instability.",
    findings: [
      "Slow small movements, reduced arm swing, festinating or freezing gait.",
      "Rigidity and stooped posture.",
      "Rest tremor may be present.",
      "Postural reactions are delayed; falls are common.",
    ],
    functionImpact: [
      "Turning, dual tasks and getting out of a chair become difficult.",
      "Freezing increases falls risk in doorways and crowds.",
      "Fatigue and on-off fluctuations change performance across the day.",
    ],
    adaptation: [
      "How does failure of the direct pathway explain bradykinesia?",
      "How would balance and gait findings differ from a cerebellar lesion?",
      "How would you adapt cueing and amplitude in a functional task?",
    ],
    links: ["Basal ganglia", "Synaptic transmission", "Postural control"],
  },
];

export function pathologyById(id: string): PathologyGuide | undefined {
  return pathologies.find((item) => item.id === id);
}
