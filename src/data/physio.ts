import masks from "./physioMasks.json";
import { assetUrl } from "../lib/assets";

export interface PhysioMask {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
}

export interface SynthesisItem {
  question: string;
  points: string[];
}

export interface PhysioItem {
  id: string;
  week: number;
  weekLabel: string;
  title: string;
  process: string;
  kind: "diagram" | "concept";
  imagePath?: string;
  masks: PhysioMask[];
  definition: string;
  structures: string[];
  steps: string[];
  sequential: boolean;
  synthesis: SynthesisItem[];
}

type MaskMap = Record<string, PhysioMask[]>;
const MASKS = masks as MaskMap;

function diagram(
  image: number,
  week: number,
  weekLabel: string,
  title: string,
  process: string,
  definition: string,
  structures: string[],
  steps: string[],
  synthesis: SynthesisItem[],
  sequential = true,
): PhysioItem {
  const key = `image${image}`;
  return {
    id: key,
    week,
    weekLabel,
    title,
    process,
    kind: "diagram",
    imagePath: assetUrl(`diagrams/${key}.jpg`),
    masks: MASKS[key] ?? [],
    definition,
    structures,
    steps,
    sequential,
    synthesis,
  };
}

function concept(
  id: string,
  week: number,
  weekLabel: string,
  title: string,
  definition: string,
  structures: string[],
  steps: string[],
  synthesis: SynthesisItem[],
): PhysioItem {
  return {
    id,
    week,
    weekLabel,
    title,
    process: title,
    kind: "concept",
    masks: [],
    definition,
    structures,
    steps,
    sequential: true,
    synthesis,
  };
}

export const physioItems: PhysioItem[] = [
  diagram(
    1, 1, "Week 1", "Tissue repair phases", "Inflammation and healing",
    "Tissue repair is the overlapping sequence that restores tissue continuity after injury: bleeding and haemostasis, inflammation, proliferation, then remodelling.",
    ["Haematoma / fibrin clot", "Inflammatory cells", "Fibroblasts and new vessels", "Collagen scar", "Timescale from hours to months"],
    [
      "Bleeding fills the defect and a platelet-fibrin clot forms within hours.",
      "Inflammation brings neutrophils then macrophages to clear debris over the first days.",
      "Proliferation lays down granulation tissue, new capillaries and type III collagen over days to weeks.",
      "Remodelling replaces immature collagen with stronger type I fibres over weeks to months.",
      "The phases overlap; the curve heights show relative intensity, not separate on-off stages.",
    ],
    [
      { question: "How does an ankle sprain change this repair sequence?", points: ["Ligament fibres tear and bleed into the joint and soft tissue.", "A prolonged inflammatory phase increases swelling and pain.", "Collagen is laid down along the lines of stress; early protected loading helps alignment.", "Remodelling can take months, so residual laxity is possible if healing is incomplete."] },
      { question: "How does ageing alter tissue repair?", points: ["Inflammatory cell function and growth-factor signalling decline.", "Collagen synthesis is slower and scars may be weaker.", "Comorbidities and poorer perfusion delay each phase.", "Falls and immobility then add secondary deconditioning."] },
    ],
  ),
  diagram(
    2, 1, "Week 1", "Vascular and cellular response to injury", "Inflammation and healing",
    "Acute inflammation is the vascular and cellular response that delivers fluid and leucocytes to injured tissue so debris can be cleared and repair can start.",
    ["Injured tissue and microbes", "Arteriole and capillary", "Endothelium", "Neutrophils / phagocytes", "Chemical mediators"],
    [
      "Tissue injury releases mediators that cause local vasodilation.",
      "Blood flow increases, which produces heat and redness.",
      "Endothelial gaps increase permeability, so protein-rich fluid enters the tissue and swelling follows.",
      "Phagocytes marginate, then emigrate through the vessel wall.",
      "Chemotaxis guides phagocytes to microbes and debris, where they engulf material.",
    ],
    [
      { question: "How does this response present after an ankle sprain?", points: ["Capillary leak produces swelling around the lateral ankle.", "Vasodilation produces heat and redness.", "Pain comes from swelling, mediators and tissue damage.", "Excess or prolonged inflammation delays loading and repair."] },
      { question: "How does RA use this same inflammatory machinery?", points: ["Autoimmune attack on synovium drives persistent inflammation.", "Increased permeability produces a warm, swollen joint.", "Systemic features such as fatigue sit alongside the joint signs.", "Unlike a sprain, the driver is ongoing immune activation, not a single tissue injury."] },
    ],
  ),
  diagram(
    3, 1, "Week 1", "Bone remodelling cycle", "Structure and function of bone",
    "Bone remodelling is the lifelong replacement of old bone by a coordinated cycle of osteoclast resorption and osteoblast formation.",
    ["Resting bone surface", "Pre-osteoclasts and active osteoclasts", "Mononuclear reversal cells", "Pre-osteoblasts and osteoblasts", "Osteocytes", "Osteoid and mineral"],
    [
      "The resting surface is covered by lining cells.",
      "Pre-osteoclasts fuse into active osteoclasts that resorb a pit.",
      "Mononuclear cells reverse the surface and prepare it for formation.",
      "Osteoblasts lay down osteoid.",
      "Mineralisation hardens the new matrix; some osteoblasts become osteocytes.",
    ],
    [
      { question: "How does a fractured neck of femur depend on this cycle?", points: ["Fracture healing needs callus formation and later remodelling of woven bone.", "Intracapsular fractures heal poorly if blood supply to the head is lost.", "Early weight-bearing loads the repair tissue and guides remodelling.", "Ageing and osteoporosis reduce bone mass, so less force is needed to fracture."] },
      { question: "How does ageing change bone remodelling?", points: ["Resorption can outpace formation, especially after menopause.", "Cortical and trabecular bone thin, raising fracture risk.", "Osteocyte signalling of microdamage becomes less efficient.", "Falls plus fragile bone explain many hip fractures."] },
    ],
  ),
  diagram(
    4, 1, "Week 1", "Tendon and ligament stress–strain curve", "Structure and function of tendon",
    "The stress–strain curve shows how tendon or ligament resists load: a toe region as crimped fibres straighten, a linear elastic region, then microscopic and macroscopic failure.",
    ["Crimped collagen fibres", "Toe region", "Linear region", "Physiological range", "Microscopic and macroscopic failure", "Rupture"],
    [
      "At rest, collagen fibres are crimped.",
      "Low load straightens the crimp: the toe region.",
      "Further load stretches fibres in the linear region, still within the physiological range.",
      "Beyond that, microscopic failure begins.",
      "Macroscopic failure and rupture follow if load continues.",
    ],
    [
      { question: "Where does an ankle sprain sit on this curve?", points: ["A mild sprain stays near the end of the linear region with microscopic fibre failure.", "A complete tear is macroscopic failure and rupture, often of ATFL.", "After injury the tissue may heal with a longer toe region and residual laxity.", "Rehab aims to restore tensile strength without driving the tissue back into failure."] },
      { question: "How does ageing change tendon and ligament behaviour?", points: ["Collagen becomes stiffer and less able to absorb energy.", "The failure point may be reached at lower strain.", "Reduced vascularity slows repair after micro-failure.", "This contributes to cuff tears, Achilles injury and poorer sprain recovery."] },
    ],
    false,
  ),
  diagram(
    5, 2, "Week 2", "Muscle contraction", "Motor unit and contraction",
    "Skeletal muscle contraction starts at the neuromuscular junction and ends when calcium is pumped back into the sarcoplasmic reticulum and the fibre relaxes.",
    ["Motor neuron and axon terminal", "Synaptic vesicles of ACh", "Motor end plate", "T tubule", "Sarcoplasmic reticulum", "Troponin–tropomyosin", "Sarcomere"],
    [
      "A nerve impulse arrives and ACh is released onto the motor end plate.",
      "ACh binds receptors and a muscle action potential travels along the sarcolemma and T tubules.",
      "The SR releases calcium into the sarcoplasm.",
      "Calcium binds troponin, tropomyosin moves, and myosin binding sites are exposed.",
      "Cross-bridges form and the power stroke shortens the sarcomere.",
      "ACh is broken down; calcium is pumped back into the SR; the muscle relaxes.",
    ],
    [
      { question: "How does stroke interrupt this pathway?", points: ["The upper motor neuron drive to the alpha motor neuron is lost or distorted.", "The muscle itself can still contract if the lower motor neuron is intact.", "Disuse then weakens the contractile apparatus.", "Spasticity reflects lost descending inhibition, not a primary muscle disease."] },
      { question: "How does ageing reduce contraction quality?", points: ["Motor units are lost and remaining units remodel.", "Type II fibres atrophy, reducing power.", "Calcium handling and excitation–contraction coupling become less efficient.", "This contributes to sarcopenia and falls risk, including #NOF."] },
    ],
  ),
  diagram(
    6, 2, "Week 2", "Sliding filament theory", "Motor unit and contraction",
    "Sliding filament theory explains shortening: myosin heads bind actin, pull the thin filaments toward the centre of the sarcomere, then detach if ATP and calcium remain available.",
    ["Myosin heads", "Actin / thin filament", "Cross-bridge", "ATP and ADP", "Sarcomere"],
    [
      "Myosin heads hydrolyse ATP and become reoriented and energised.",
      "If calcium has exposed binding sites, myosin binds actin and forms a cross-bridge.",
      "The power stroke pulls the thin filament toward the sarcomere centre.",
      "ATP binds, myosin detaches, and the cycle repeats while calcium stays high.",
      "When calcium falls, tropomyosin covers the binding sites and the sarcomere returns toward rest.",
    ],
    [
      { question: "How does OA at the knee affect force from this cycle?", points: ["Pain and effusion cause arthrogenic inhibition of quadriceps.", "Fewer effective cross-bridges means weaker extension and poorer stair control.", "Joint-space loss changes the lever and tracking, so the same neural drive produces less useful torque.", "Strengthening aims to restore available cross-bridge capacity without flaring the joint."] },
      { question: "How does ageing change sliding-filament force?", points: ["Loss of sarcomeres in parallel reduces peak force.", "Slower cross-bridge cycling reduces power.", "Fatty infiltration lowers the quality of the remaining muscle.", "Functionally this shows as slower sit-to-stand and poorer balance recovery."] },
    ],
  ),
  diagram(
    7, 3, "Week 3", "Vestibular system", "Physiology of balance",
    "The vestibular apparatus detects head position and acceleration: otolith organs sense linear acceleration and tilt, while the semicircular canals sense rotation.",
    ["Utricle and saccule", "Maculae", "Otoliths and otolithic membrane", "Hair cells and hair bundles", "Vestibular nerve (VIII)"],
    [
      "Hair cells sit in the maculae of the utricle and saccule.",
      "Otoliths sit in a gelatinous membrane above the hair bundles.",
      "Tilt or linear acceleration shifts the membrane and bends the hair bundles.",
      "Bending changes hair-cell firing.",
      "The vestibular nerve carries this signal to the brainstem for balance and eye control.",
    ],
    [
      { question: "How does Parkinson's disturb balance that depends on this system?", points: ["Vestibular signals still arrive, but central integration and postural responses are slowed.", "Stooped posture and reduced stepping strategy increase falls.", "Freezing and poor anticipatory control make turns especially unsafe.", "Rehab combines cueing, large-amplitude movement and balance practice."] },
      { question: "How does ageing affect vestibular contribution to balance?", points: ["Hair-cell numbers decline.", "Vestibular reflexes slow, so gaze and posture are less stable.", "Older adults rely more on vision and proprioception.", "A fall onto the hip is more likely when these backups are also reduced."] },
    ],
    false,
  ),
  diagram(
    8, 4, "Week 4", "Motor–sensory integration for a motor skill", "Motor pathway",
    "A skilled movement needs a loop: sensory receptors report what happened, the CNS integrates that with the motor plan, and upper then lower motor neurons drive the muscle.",
    ["Sensory receptor", "Sensory neuron", "Spinal cord", "Brain and cerebral cortex", "Upper motor neuron", "Alpha motor neuron", "Neuromuscular junction", "Skeletal muscle"],
    [
      "A sensory receptor detects the consequence of the movement.",
      "The sensory neuron carries the signal into the spinal cord and onward to the brain.",
      "Cortex and subcortical circuits integrate the feedback with the motor plan.",
      "Upper motor neurons descend to the alpha motor neuron.",
      "The lower motor neuron fires the muscle through the neuromuscular junction.",
      "The updated sensory signal then refines the next part of the skill.",
    ],
    [
      { question: "How does stroke break this loop?", points: ["A lesion in cortex or descending tracts is an upper motor neuron lesion.", "The skill becomes weak, slow or poorly coordinated on the opposite side.", "Sensory loss, if present, removes the feedback needed to correct the movement.", "Rehab uses repetition and feedback to drive neuroplastic reorganisation."] },
      { question: "How does ageing reduce motor-skill quality?", points: ["Nerve conduction and central processing slow.", "Proprioceptive acuity declines.", "Fewer motor units are available for fine grading.", "The result is slower reactions and less accurate placement of the limb."] },
    ],
  ),
  diagram(
    9, 4, "Week 4", "Synaptic transmission", "Synaptic transmission",
    "Chemical synaptic transmission converts an electrical impulse into a chemical signal, then back into a postsynaptic potential.",
    ["Presynaptic terminal", "Voltage-gated calcium channels", "Synaptic vesicles", "Synaptic cleft", "Neurotransmitter", "Postsynaptic receptors"],
    [
      "An action potential arrives at the axon terminal.",
      "Voltage-gated calcium channels open and calcium enters.",
      "Vesicles fuse and release neurotransmitter into the cleft.",
      "Transmitter binds postsynaptic receptors.",
      "Ion channels open and a postsynaptic potential is produced.",
      "Transmitter is cleared by reuptake or enzymatic breakdown.",
    ],
    [
      { question: "How does Parkinson's relate to synaptic transmission?", points: ["Loss of nigrostriatal dopamine reduces transmission onto the striatum.", "The direct pathway is under-facilitated, so wanted movement is harder to release.", "Drug treatment aims to restore dopaminergic signalling.", "Fatigue and on-off fluctuations reflect changing synaptic drive."] },
      { question: "How does ageing affect synapses?", points: ["Synapse number and transmitter turnover can decline.", "Slower transmission contributes to slower reactions.", "Plasticity is still present but may need more repetition.", "This matters when retraining a skill after stroke or surgery."] },
    ],
  ),
  diagram(
    10, 4, "Week 4", "Basal ganglia direct pathway", "Basal ganglia",
    "The direct pathway facilitates a chosen movement: cortex excites striatum, striatum inhibits GPi, GPi therefore inhibits thalamus less, and thalamus excites motor cortex.",
    ["Cerebral cortex", "Striatum", "GPe and STN", "GPi", "Thalamus", "Substantia nigra and dopamine", "Primary motor cortex"],
    [
      "Cortex sends excitatory glutamatergic input to the striatum.",
      "Dopamine from substantia nigra modulates striatal output.",
      "Striatum inhibits GPi.",
      "GPi therefore reduces its tonic inhibition of thalamus.",
      "Thalamus excites motor cortex.",
      "Cortex can then drive the selected movement more strongly.",
    ],
    [
      { question: "How does Parkinson's disrupt this loop?", points: ["Loss of dopamine means the direct pathway is less able to inhibit GPi.", "GPi keeps suppressing thalamus.", "Thalamus therefore drives motor cortex less, producing bradykinesia.", "The indirect pathway is relatively overactive, adding further inhibition of movement."] },
      { question: "How does stroke or ageing interact with basal ganglia control?", points: ["A striatal or capsular stroke can produce contralateral motor poverty or dystonia.", "Ageing reduces dopamine signalling and movement automaticity.", "Falls risk rises when automatic postural responses slow.", "Practice and external cues can partly bypass automatic loop failure."] },
    ],
  ),
  diagram(
    11, 5, "Week 5", "Fine touch and proprioception pathway", "Sensory pathway",
    "The dorsal column–medial lemniscus pathway carries fine touch, vibration and proprioception from the body to the opposite somatosensory cortex.",
    ["Peripheral receptor", "Dorsal root ganglion", "Fasciculus gracilis and cuneatus", "Nucleus gracilis and cuneatus", "Medial lemniscus", "Ventral posterolateral thalamus", "Somatosensory cortex"],
    [
      "A first-order neuron enters through the dorsal root.",
      "It ascends ipsilaterally in the dorsal columns.",
      "It synapses in the medulla at nucleus gracilis or cuneatus.",
      "Second-order fibres decussate and form the medial lemniscus.",
      "They synapse in VPL thalamus.",
      "Third-order fibres reach the somatosensory cortex, where the body is mapped.",
    ],
    [
      { question: "How does stroke affect this pathway?", points: ["A cortical or thalamic lesion can remove fine touch and proprioception on the opposite side.", "Without proprioception, the limb is harder to place accurately.", "Sensory loss increases neglect of the limb and falls risk.", "Sensory retraining uses vision and graded tactile tasks."] },
      { question: "How does a peripheral nerve lesion differ from a central lesion?", points: ["A peripheral lesion follows a nerve or dermatome and is a lower motor / sensory pattern.", "A central lesion is more likely to affect a whole limb or side.", "Joint-position sense loss after stroke is central; after ankle sprain it may be local receptor damage.", "The exam answer should name the level of the lesion."] },
    ],
  ),
  diagram(
    12, 5, "Week 5", "Muscle spindles", "Spinal reflexes",
    "The muscle spindle is a stretch receptor in parallel with extrafusal fibres. Group Ia afferents report length and speed of stretch.",
    ["Extrafusal muscle fibres", "Fibrous capsule", "Intrafusal fibres", "Group Ia sensory axons", "Annulospiral ending"],
    [
      "Spindles lie in parallel with the working muscle fibres.",
      "Stretch of the muscle stretches the spindle.",
      "The Ia afferent fires more as the spindle is stretched.",
      "This signal feeds the stretch reflex and proprioception.",
      "Gamma drive keeps the spindle sensitive when the muscle shortens.",
    ],
    [
      { question: "How does stroke change spindle-related tone?", points: ["Loss of descending inhibition makes the stretch reflex hyper-excitable.", "A fast passive stretch then produces a velocity-dependent catch: spasticity.", "The spindle itself is not the primary lesion; the CNS gain is.", "Tone assessment must be passive, through range, and at different speeds."] },
      { question: "How does ageing or ankle sprain affect spindle information?", points: ["Ageing reduces proprioceptive acuity from spindles and joint receptors.", "After sprain, local receptor damage can impair position sense at the ankle.", "Both increase reinjury and falls risk.", "Balance rehab retrains the use of remaining proprioceptive input."] },
    ],
    false,
  ),
  diagram(
    13, 5, "Week 5", "Phasic stretch reflex", "Spinal reflexes",
    "The phasic stretch reflex is a monosynaptic response: stretch excites the spindle, the Ia afferent synapses on the alpha motor neuron, and the same muscle contracts.",
    ["Muscle spindle", "Sensory neuron", "Integrating centre in spinal cord", "Motor neuron", "Effector muscle", "Inhibitory interneuron to the antagonist"],
    [
      "Stretching the muscle stimulates the spindle.",
      "The sensory neuron carries the signal into the spinal cord.",
      "It synapses directly on the motor neuron to the same muscle.",
      "The motor neuron fires and the stretched muscle contracts.",
      "An interneuron inhibits the antagonist so the reflex is not opposed.",
      "A collateral can also send information toward the brain.",
    ],
    [
      { question: "How do UMNL and LMNL change this reflex?", points: ["UMNL: reflexes are brisk because descending inhibition is lost.", "LMNL: the reflex arc itself is interrupted, so the jerk is reduced or absent.", "Stroke is typically UMNL; a compressed nerve root is LMNL.", "Always compare sides and interpret the reflex with tone and power."] },
      { question: "How is this reflex used in the practical exam?", points: ["Place the tendon on slight stretch and support the limb.", "Strike once with a swinging hammer and compare sides.", "Grade 0 absent to 3+ increased.", "An isolated absent S1 jerk suggests S1 root compression."] },
    ],
  ),
  diagram(
    14, 6, "Week 6", "Gas exchange at the respiratory membrane", "Diffusion of gases",
    "Gas exchange is passive diffusion of oxygen and carbon dioxide across the thin respiratory membrane between alveolar air and capillary blood.",
    ["Alveolus", "Type I and type II alveolar cells", "Alveolar macrophage", "Respiratory membrane", "Capillary endothelium", "Red blood cells", "Surfactant"],
    [
      "Air reaches the alveolus, whose wall is mostly thin type I cells.",
      "Type II cells produce surfactant that lowers surface tension.",
      "Oxygen diffuses from alveolar air across the respiratory membrane into blood.",
      "Carbon dioxide diffuses in the opposite direction.",
      "The membrane is thin and the surface area is large, so exchange is rapid.",
      "Macrophages clear debris that would thicken or obstruct the surface.",
    ],
    [
      { question: "How does COPD impair this exchange?", points: ["Alveolar walls are destroyed, so surface area falls.", "Air trapping and V/Q mismatch reduce effective exchange.", "The patient becomes hypoxic and may retain CO2.", "Exercise tolerance falls because diffusion and ventilation are both limited."] },
      { question: "How does post-cardiac-surgery care relate to this membrane?", points: ["Anaesthesia and pain reduce deep breaths, so alveoli collapse.", "Atelectasis reduces the surface available for exchange.", "Basal crackles and low saturations are common.", "Deep breathing, supported cough and early mobilisation reopen alveoli."] },
    ],
    false,
  ),
  diagram(
    15, 6, "Week 6", "Pulmonary ventilation", "Lung volumes",
    "Ventilation is bulk flow of air driven by pressure differences. Inspiration expands the thorax and drops alveolar pressure; expiration is largely passive recoil.",
    ["External intercostals", "Diaphragm", "Pleural space", "Lung elastic recoil", "Alveolar pressure", "Airflow"],
    [
      "Inspiration: diaphragm and external intercostals contract.",
      "Thoracic volume rises and intrapleural pressure becomes more negative.",
      "Lungs expand, alveolar pressure falls below atmospheric, and air flows in.",
      "Expiration: inspiratory muscles relax.",
      "Lung and chest-wall recoil raise alveolar pressure above atmospheric.",
      "Air flows out until pressures equalise.",
    ],
    [
      { question: "How does COPD change this pressure–flow sequence?", points: ["Loss of elastic recoil means expiration is no longer fully passive.", "Air trapping raises residual volume and flattens the diaphragm.", "The patient uses accessory muscles and may purse-lip breathe.", "FEV1 falls more than FVC, giving an obstructive pattern."] },
      { question: "How do sternal precautions affect ventilation after cardiac surgery?", points: ["Pain and fear of the sternotomy reduce tidal volume.", "The patient avoids coughing, so secretions stay in the airways.", "Supported cough and upright positioning help without excessive arm push.", "Basal atelectasis is the common early complication."] },
    ],
  ),
  diagram(
    16, 7, "Week 7", "Structure and function of blood vessels", "The vascular system",
    "Arteries, capillaries and veins are built for their jobs: arteries carry high-pressure flow, capillaries exchange, and veins return blood with valves.",
    ["Tunica intima and endothelium", "Internal elastic membrane", "Tunica media", "External elastic membrane", "Tunica externa", "Capillary network", "Venous valve"],
    [
      "Arteries have a thick media and elastic membranes to handle pressure.",
      "Arterioles regulate resistance and therefore tissue flow.",
      "Capillaries are a single endothelial layer for exchange.",
      "Venules and veins have thinner walls and a larger lumen.",
      "Venous valves keep flow toward the heart.",
      "The muscle pump and respiratory pump assist venous return.",
    ],
    [
      { question: "How does post-cardiac-surgery care relate to vessel structure?", points: ["CABG uses saphenous vein or arterial grafts to bypass stenosed coronaries.", "The leg harvest site needs monitoring for swelling and healing.", "Immobility raises DVT risk in the deep veins.", "Ankle pumps use the muscle pump to support venous return."] },
      { question: "How does ageing change vessels?", points: ["Arteries stiffen, so systolic pressure rises.", "Endothelial function declines.", "Venous valves may fail, producing oedema.", "These changes affect exercise prescription and wound healing."] },
    ],
    false,
  ),
  concept(
    "homeostasis", 1, "Week 1", "Homeostasis",
    "Homeostasis is the maintenance of a stable internal environment despite external change, using receptors, a control centre and effectors.",
    ["Receptor", "Control centre", "Effector", "Negative feedback loop", "Set point"],
    [
      "A receptor detects a change from the set point.",
      "The control centre compares the signal with the set point.",
      "An effector produces a response that opposes the change.",
      "The variable moves back toward the set point.",
      "Most physiological control is negative feedback.",
    ],
    [
      { question: "How does COPD disturb homeostasis of blood gases?", points: ["Impaired exchange lets oxygen fall and carbon dioxide rise.", "Chemoreceptors detect the change.", "Ventilation should increase, but mechanical limits blunt the response.", "The patient remains outside the usual set points."] },
      { question: "How does ageing affect homeostatic reserve?", points: ["Fever, thirst and blood-pressure responses become less precise.", "Recovery after surgery or infection is slower.", "Small insults produce larger functional loss.", "Rehab must watch vitals and fatigue more closely."] },
    ],
  ),
  concept(
    "cartilage", 1, "Week 1", "Structure and function of articular cartilage",
    "Articular cartilage is avascular hyaline cartilage that provides a low-friction, load-distributing surface on synovial joints.",
    ["Chondrocytes", "Collagen type II", "Proteoglycans and water", "Tidemark", "Subchondral bone"],
    [
      "Load compresses the matrix and water moves within it.",
      "Proteoglycans resist compression; collagen resists tension.",
      "Unloading lets water return and nutrition resume by diffusion.",
      "Chondrocytes maintain the matrix slowly.",
      "Because there is no blood supply, repair of deep defects is poor.",
    ],
    [
      { question: "How does OA change articular cartilage?", points: ["Focal fibrillation and thinning reduce the smooth surface.", "Joint-space narrowing appears on X-ray.", "Subchondral bone remodels and osteophytes form.", "Pain and stiffness then limit loading and function."] },
      { question: "How does ageing change cartilage?", points: ["Water and proteoglycan content fall.", "The surface becomes less resilient.", "Repair after injury is slower.", "Sensible loading is still needed to keep the remaining cartilage nourished."] },
    ],
  ),
  concept(
    "balance-development", 3, "Week 3", "Development of balance",
    "Balance develops as the nervous system learns to use vision, vestibular input and proprioception to keep the centre of mass over the base of support.",
    ["Base of support", "Centre of mass", "Vision", "Vestibular system", "Somatosensory input", "Postural muscles"],
    [
      "Early postural control is dominated by reflexes.",
      "Head control develops before sitting and standing.",
      "Sensory systems are calibrated as the child explores movement.",
      "Anticipatory postural adjustments appear with skilled tasks.",
      "Adult balance still depends on the same three sensory systems.",
    ],
    [
      { question: "Why does this matter after stroke?", points: ["Stroke can remove one sensory channel or the motor response.", "The person may stand with a smaller effective base and delayed reactions.", "Rehab retrains weight shift and sensory reweighting.", "Falls risk stays high until these responses recover."] },
      { question: "How does ageing reverse some of this reserve?", points: ["Sensory acuity declines.", "Muscle power for ankle and hip strategies falls.", "Reaction time lengthens.", "The older adult is closer to the edge of stability."] },
    ],
  ),
  concept(
    "postural-control", 3, "Week 3", "Postural control and balance",
    "Postural control keeps the body upright and stable using ankle, hip and stepping strategies, plus anticipatory adjustments before movement.",
    ["Ankle strategy", "Hip strategy", "Stepping strategy", "Limits of stability", "Anticipatory postural adjustment"],
    [
      "Quiet stance uses small ankle corrections.",
      "A larger disturbance brings in a hip strategy.",
      "If the centre of mass leaves the base, a step is needed.",
      "Before a voluntary movement, postural muscles fire in advance.",
      "The chosen strategy depends on support surface, speed and available strength.",
    ],
    [
      { question: "How does Parkinson's change postural control?", points: ["Anticipatory adjustments are reduced.", "Limits of stability shrink.", "Stepping reactions are slow, so a small push can cause a fall.", "Cueing and large movements help compensate."] },
      { question: "How does #NOF or hip OA affect balance?", points: ["Pain and abductor weakness impair the hip strategy.", "Weight-bearing restrictions change the base of support.", "Fear of falling further stiffens posture.", "Gait aids and progressive loading are part of the adaptation."] },
    ],
  ),
  concept(
    "neuroplasticity", 5, "Week 5", "Neuroplasticity",
    "Neuroplasticity is the nervous system's ability to change structure and function with experience, including after injury.",
    ["Synaptic strength", "Cortical maps", "Unmasking of pathways", "Repetition and salience", "Sensitive period after injury"],
    [
      "Active synapses that fire together strengthen.",
      "Unused connections weaken.",
      "Cortical maps expand for practised tasks.",
      "After injury, remaining networks can take on new roles.",
      "Rehab uses repetition, feedback and task relevance to drive useful change.",
    ],
    [
      { question: "How is neuroplasticity used after stroke?", points: ["Task-specific practice drives reorganisation of remaining cortex.", "Learned non-use of the affected side works against recovery.", "Intensity and feedback matter.", "The same principle supports sensory and balance retraining."] },
      { question: "Does ageing remove plasticity?", points: ["Plasticity remains, but change may be slower.", "Older adults still learn new motor skills with practice.", "Comorbidities and inactivity reduce the opportunity for useful change.", "Rehab should still be active and progressive."] },
    ],
  ),
  concept(
    "heart", 7, "Week 7", "The heart",
    "The heart is a four-chamber muscular pump. Coronary arteries supply the myocardium; valves keep flow one way.",
    ["Right and left atria and ventricles", "Atrioventricular and semilunar valves", "Coronary arteries", "Conduction system", "Pericardium"],
    [
      "Venous blood enters the right atrium and is pumped to the lungs.",
      "Oxygenated blood returns to the left atrium and left ventricle.",
      "The left ventricle ejects into the aorta.",
      "Coronary arteries fill mainly in diastole.",
      "Electrical conduction coordinates atrial then ventricular contraction.",
    ],
    [
      { question: "Why is CABG or PCI performed?", points: ["Coronary stenosis reduces myocardial oxygen supply.", "Angina is the symptom of that mismatch.", "PCI stents a narrowed artery; CABG bypasses it with a graft.", "Physio then manages sternal precautions, breathing and graded mobility."] },
      { question: "How does ageing change cardiac reserve?", points: ["Maximum heart rate and vessel compliance fall.", "The heart fills less easily if the ventricle stiffens.", "Recovery after surgery is slower.", "Exercise prescription must respect symptoms and precautions."] },
    ],
  ),
  concept(
    "capillary-exchange", 7, "Week 7", "Exchange across the capillary wall",
    "Capillary exchange moves water and solutes between plasma and interstitial fluid by diffusion, filtration and osmosis.",
    ["Capillary endothelium", "Hydrostatic pressure", "Plasma oncotic pressure", "Interstitial fluid", "Lymphatics"],
    [
      "Hydrostatic pressure pushes fluid out, mainly at the arteriolar end.",
      "Oncotic pressure pulls fluid back, mainly at the venular end.",
      "Lipid-soluble substances diffuse through the membrane; small water-soluble substances use clefts.",
      "Lymphatics return excess fluid and protein.",
      "If filtration exceeds return, oedema forms.",
    ],
    [
      { question: "How does immobility after surgery affect this exchange?", points: ["Loss of the muscle pump raises venous pressure.", "More fluid filters out and ankles swell.", "Lymphatic return also falls when the limb is still.", "Elevation, pumps and early walking reverse the gradient."] },
      { question: "How does heart failure or ageing change capillary exchange?", points: ["Raised venous pressure increases filtration.", "Low plasma proteins reduce oncotic pull.", "Oedema then impairs tissue nutrition and skin integrity.", "Assessment includes girth, skin and breathlessness."] },
    ],
  ),
  concept(
    "cerebellum", 8, "Week 8", "Cerebellum and motor control",
    "The cerebellum compares the intended movement with sensory feedback and adjusts timing, coordination and balance. Motor control is the wider process of planning and executing movement.",
    ["Cerebellar cortex", "Deep cerebellar nuclei", "Spinocerebellar tracts", "Vestibular input", "Motor cortex and brainstem outputs"],
    [
      "The cerebellum receives the motor plan and sensory feedback.",
      "It detects mismatch between intended and actual movement.",
      "It adjusts the next output to cortex and brainstem.",
      "This improves timing, coordination and postural control.",
      "Repeated error-driven practice is how the cerebellum learns.",
    ],
    [
      { question: "How does a cerebellar lesion differ from Parkinson's?", points: ["Cerebellar signs: ataxia, dysmetria, intention tremor, poor balance.", "Parkinson's: bradykinesia, rigidity, rest tremor, small steps.", "Both raise falls risk but the movement quality differs.", "The exam answer should link the structure to the movement fault."] },
      { question: "How does stroke affect motor control?", points: ["Loss of descending control disrupts timing and selectivity.", "Sensory loss removes the feedback the cerebellum needs.", "Movements become slower and more effortful.", "Practice with feedback is the route to relearning."] },
    ],
  ),
];

export function physioById(id: string): PhysioItem | undefined {
  return physioItems.find((item) => item.id === id);
}

export const PHYSIO_WEEKS = [...new Set(physioItems.map((item) => item.week))].sort((a, b) => a - b);
