export interface ScanPractice {
  functionPrompt: string;
  functionPoints: string[];
  pathologyPrompt: string;
  pathologyPoints: string[];
}

const DEFAULT: ScanPractice = {
  functionPrompt: "Pick one labelled structure and explain how it influences function at this joint or region.",
  functionPoints: [
    "Name the structure and the movement or load it serves.",
    "Link shape, joint congruence or muscle attachment to the function.",
    "Say what would change if that structure were injured or stiff.",
  ],
  pathologyPrompt: "How might this image differ from normal with pathology or ageing?",
  pathologyPoints: [
    "Describe the expected radiographic change, not just the diagnosis name.",
    "Link the change to pain, range, stability or neurology.",
    "Mention one age-related alternative if the examiner asks about ageing.",
  ],
};

const BY_ID: Record<string, ScanPractice> = {
  "foot-ap": {
    functionPrompt: "How do the metatarsals and midfoot joints contribute to propulsion and shock absorption?",
    functionPoints: [
      "Metatarsal heads form the anterior support of the arches during push-off.",
      "The midfoot lets the forefoot adapt to the ground independently of the hindfoot.",
      "The 5th metatarsal base is the fibularis brevis insertion and a common inversion-injury site.",
    ],
    pathologyPrompt: "How might this AP foot differ after an ankle sprain, OA or ageing?",
    pathologyPoints: [
      "Look for avulsion at the 5th metatarsal base after inversion sprain.",
      "OA shows joint-space narrowing and osteophytes at midfoot or 1st MTP.",
      "Ageing may show osteopenia and flatter arches that change load through the rays.",
    ],
  },
  "ankle-ap": {
    functionPrompt: "How does the mortise formed by tibia, fibula and talus influence ankle stability?",
    functionPoints: [
      "The mortise grips the talar trochlea and allows mainly dorsiflexion and plantarflexion.",
      "The medial and lateral malleoli are the origins of the deltoid and lateral ligaments.",
      "The inferior tibiofibular joint keeps the mortise congruent during load.",
    ],
    pathologyPrompt: "How would an ankle sprain or OA change this AP ankle?",
    pathologyPoints: [
      "A significant sprain may show soft-tissue swelling or an avulsion flake at a malleolus.",
      "Mortise widening suggests syndesmotic injury.",
      "OA shows joint-space loss and osteophytes; ageing reduces bone density at the malleoli.",
    ],
  },
  "knee-ap": {
    functionPrompt: "How do the femoral and tibial condyles, and the patella, influence knee load and tracking?",
    functionPoints: [
      "The condyles transmit body weight; the medial compartment takes more load in stance.",
      "The intercondylar region houses the cruciate attachments.",
      "The patella increases the quadriceps moment arm.",
    ],
    pathologyPrompt: "How would OA, RA or ageing change this knee AP?",
    pathologyPoints: [
      "OA typically narrows the medial joint space first, with osteophytes and subchondral sclerosis.",
      "RA is more symmetrical and erosive, with periarticular osteopenia.",
      "Ageing alone may show osteophytes without matching pain.",
    ],
  },
  "hip-ap": {
    functionPrompt: "How do the femoral neck, head and acetabulum influence hip load and fracture risk?",
    functionPoints: [
      "The head and acetabulum form a ball-and-socket joint for multiplanar gait.",
      "The neck transmits load from the shaft; its angle affects abductor leverage.",
      "The greater trochanter is the abductor insertion and a falls landmark.",
    ],
    pathologyPrompt: "How would a fractured neck of femur or hip OA change this image?",
    pathologyPoints: [
      "#NOF: cortical break, neck shortening, and often external rotation of the leg.",
      "Intracapsular fractures risk avascular necrosis because of the retinacular blood supply.",
      "OA: joint-space narrowing, osteophytes, subchondral sclerosis and cysts.",
    ],
  },
  "shoulder-ap": {
    functionPrompt: "How do the glenoid, humeral head and acromion influence shoulder movement?",
    functionPoints: [
      "The shallow glenoid allows a large range but relies on the labrum and rotator cuff.",
      "The acromion and coraco-acromial arch limit upward migration of the humeral head.",
      "The greater tuberosity is the cuff insertion and a dislocation landmark.",
    ],
    pathologyPrompt: "How would a dislocated shoulder or OA change this AP shoulder?",
    pathologyPoints: [
      "Anterior dislocation: humeral head sits medially and inferiorly, off the glenoid.",
      "Look for a Hill-Sachs defect or greater-tuberosity fracture after dislocation.",
      "OA shows joint-space loss and osteophytes; ageing reduces cuff quality and bone density.",
    ],
  },
  "chest-pa": {
    functionPrompt: "How do the lungs, heart silhouette and diaphragm relate to ventilation?",
    functionPoints: [
      "The diaphragm and chest wall change thoracic volume to drive airflow.",
      "The heart silhouette sits left of midline; the costophrenic angles should be sharp.",
      "Hilar vessels and lung markings help judge perfusion and congestion.",
    ],
    pathologyPrompt: "How would COPD or post-cardiac-surgery change this chest film?",
    pathologyPoints: [
      "COPD: hyperinflation, flattened diaphragms and increased lung lucency.",
      "Post cardiac surgery: sternotomy wires, drains, and possible atelectasis at the bases.",
      "Ageing: more tortuous aorta and reduced chest-wall compliance.",
    ],
  },
  "foot-lateral": {
    functionPrompt: "How do the medial longitudinal arch, calcaneum and talus share load in standing and push-off?",
    functionPoints: [
      "The calcaneum is the heel contact and the Achilles insertion.",
      "The talus sits on the calcaneum and transmits load into the midfoot.",
      "The sinus tarsi and subtalar joint let the hindfoot adapt to the ground.",
      "Sesamoids under the 1st MTP increase the flexor hallucis moment arm at push-off.",
    ],
    pathologyPrompt: "How might this lateral foot differ after an ankle sprain, OA or ageing?",
    pathologyPoints: [
      "A sprain itself is often occult on X-ray; look for an associated flake or midfoot injury if pain is bony.",
      "OA flattens joint spaces in the midfoot and can drop the arch.",
      "Ageing and a fallen arch change the calcaneal pitch and load the plantar fascia.",
    ],
  },
  "ankle-lateral": {
    functionPrompt: "How do the talus, calcaneus and Achilles tendon produce plantarflexion and absorb landing load?",
    functionPoints: [
      "The talar dome sits in the mortise and allows mainly dorsiflexion and plantarflexion.",
      "The Achilles tendon inserts on the calcaneus and is the main plantarflexor.",
      "The posterior talus and calcaneus guide the hindfoot during heel strike.",
    ],
    pathologyPrompt: "How would an ankle sprain, OA or ageing change this lateral ankle?",
    pathologyPoints: [
      "A severe sprain may show soft-tissue swelling or a small avulsion, not always a fracture line.",
      "OA narrows the tibiotalar space and may show anterior osteophytes that block dorsiflexion.",
      "Ageing thins the distal tibial and talar bone and reduces Achilles quality.",
    ],
  },
  "knee-lateral": {
    functionPrompt: "How do the patella, trochlea and tibial plateau influence knee flexion and the extensor mechanism?",
    functionPoints: [
      "The patella tracks in the femoral trochlea and increases the quadriceps lever.",
      "The lateral view shows patellar height and the tibiofemoral joint line.",
      "The fibular head is a landmark for the lateral collateral ligament and common peroneal nerve.",
    ],
    pathologyPrompt: "How would OA, RA or a dislocated-type injury change this lateral knee?",
    pathologyPoints: [
      "OA shows joint-space loss, osteophytes and possible patellofemoral narrowing.",
      "RA is more erosive and may show a joint effusion as soft-tissue swelling.",
      "Ageing can show osteophytes and a high or low patella that alters tracking.",
    ],
  },
  "hip-lateral": {
    functionPrompt: "How do the femoral head, neck and acetabulum share load on this lateral hip view?",
    functionPoints: [
      "The head sits in the acetabulum for multiplanar movement.",
      "The neck transmits load and is the common site of intracapsular fracture.",
      "The lateral view helps judge neck alignment and head–acetabulum congruence.",
    ],
    pathologyPrompt: "How would a fractured neck of femur or hip OA change this lateral hip?",
    pathologyPoints: [
      "#NOF: cortical break, angulation or shortening of the neck.",
      "Intracapsular fractures threaten the retinacular blood supply to the head.",
      "OA shows joint-space loss, osteophytes and subchondral sclerosis.",
    ],
  },
  "shoulder-y": {
    functionPrompt: "How does the scapular Y show the relationship of the humeral head to the glenoid?",
    functionPoints: [
      "The Y is formed by the scapular body, acromion and coracoid.",
      "The humeral head should sit over the glenoid at the centre of the Y.",
      "This view separates anterior from posterior dislocation when the AP view is unclear.",
    ],
    pathologyPrompt: "How would a dislocated shoulder or ageing cuff change this Y-view?",
    pathologyPoints: [
      "Anterior dislocation: the head sits in front of the glenoid, toward the coracoid.",
      "Posterior dislocation: the head sits behind the glenoid, toward the spine of the scapula.",
      "Ageing cuff failure can let the head ride high, even without a dislocation.",
    ],
  },
  "elbow-lateral": {
    functionPrompt: "How do the trochlea, olecranon and radial head guide elbow flexion and forearm rotation?",
    functionPoints: [
      "The trochlea and olecranon form the hinge for flexion and extension.",
      "The radial head rotates on the capitellum during pronation and supination.",
      "The coronoid and olecranon fossae allow full flexion and extension.",
    ],
    pathologyPrompt: "How would OA, RA or a fall onto the hand change this lateral elbow?",
    pathologyPoints: [
      "A fat pad or radial-head fracture line can follow a fall.",
      "OA shows osteophytes that block full extension.",
      "RA erodes the joint and may show soft-tissue swelling.",
    ],
  },
  "elbow-ap": {
    functionPrompt: "How do the medial and lateral epicondyles and the carrying angle relate to elbow stability?",
    functionPoints: [
      "The medial epicondyle is the common flexor origin; the lateral epicondyle is the common extensor origin.",
      "The humeroulnar joint provides the main bony stability.",
      "The radial head sits against the capitellum on the lateral side.",
    ],
    pathologyPrompt: "How would RA, OA or a throwing injury change this AP elbow?",
    pathologyPoints: [
      "RA often affects the elbow with erosions and periarticular osteopenia.",
      "OA shows joint-space loss and osteophytes, often after old trauma.",
      "Medial epicondyle stress or avulsion can follow valgus load.",
    ],
  },
  "wrist-ap": {
    functionPrompt: "How do the distal radius, scaphoid and lunate share load across the wrist?",
    functionPoints: [
      "Most load passes through the scaphoid and lunate onto the distal radius.",
      "The distal radioulnar joint allows pronation and supination.",
      "The carpal rows adapt the hand to the forearm during grip.",
    ],
    pathologyPrompt: "How would a fall, RA or ageing change this AP wrist?",
    pathologyPoints: [
      "A fall onto the outstretched hand may fracture the distal radius or scaphoid.",
      "RA narrows the radiocarpal and intercarpal spaces and erodes the ulnar styloid.",
      "Ageing and OA can show joint-space loss at the radioscaphoid joint.",
    ],
  },
  "wrist-lateral": {
    functionPrompt: "How does carpal alignment on the lateral view support wrist flexion and extension?",
    functionPoints: [
      "The radius, lunate and capitate should line up in a neutral lateral view.",
      "The lunate is the keystone that moves with the proximal row.",
      "Loss of this line suggests carpal instability after ligament injury.",
    ],
    pathologyPrompt: "How would a fall or RA change this lateral wrist?",
    pathologyPoints: [
      "A distal radius fracture may show dorsal angulation.",
      "Lunate or perilunate dislocation disrupts the normal colinear alignment.",
      "RA can produce volar subluxation of the carpus.",
    ],
  },
  "hand-ap": {
    functionPrompt: "How do the metacarpals and phalanges support grip and fine manipulation?",
    functionPoints: [
      "The metacarpals form the palm and the rays of the hand.",
      "MCP and IP joints allow flexion for grip and extension for release.",
      "The thumb ray is rotated for opposition.",
    ],
    pathologyPrompt: "How would RA or OA change this AP hand?",
    pathologyPoints: [
      "RA typically affects MCP and PIP joints symmetrically, with erosions and ulnar drift.",
      "OA more often affects the DIP joints and the thumb CMC joint, with osteophytes.",
      "Ageing alone may show mild joint-space loss without matching deformity.",
    ],
  },
  "cervical-lateral": {
    functionPrompt: "How do the cervical lordosis, vertebral bodies and disc spaces support head movement?",
    functionPoints: [
      "The lordosis shares load and allows flexion, extension and rotation.",
      "Disc spaces and facet joints guide segmental movement.",
      "The atlas and axis allow most cervical rotation.",
    ],
    pathologyPrompt: "How would RA, OA or ageing change this lateral cervical spine?",
    pathologyPoints: [
      "Spondylosis shows disc-space loss, osteophytes and reduced lordosis.",
      "RA can cause atlanto-axial instability, so flexion views need care.",
      "Ageing reduces disc height and can narrow the canal or foramina.",
    ],
  },
  "cervical-ap": {
    functionPrompt: "How do the uncovertebral joints and pedicles relate to cervical nerve roots?",
    functionPoints: [
      "The AP view shows vertebral alignment and the uncovertebral region.",
      "Nerve roots exit through the intervertebral foramina beside the pedicles.",
      "A root lesion produces a dermatomal or myotomal pattern, unlike a cord lesion.",
    ],
    pathologyPrompt: "How would ageing, OA or a disc lesion change the clinical picture linked to this film?",
    pathologyPoints: [
      "Foraminal narrowing can compress a root and weaken the matching myotome.",
      "OA osteophytes may be visible beside the uncovertebral joints.",
      "A cord lesion is an upper motor neuron problem, with brisk reflexes rather than one root pattern.",
    ],
  },
  "thoracic-ap": {
    functionPrompt: "How do the thoracic vertebrae and rib attachments contribute to breathing and posture?",
    functionPoints: [
      "Each thoracic vertebra articulates with ribs, which limits flexion but supports the chest wall.",
      "The kyphosis positions the thorax for ventilation.",
      "Costovertebral movement contributes to bucket-handle expansion.",
    ],
    pathologyPrompt: "How would COPD, ageing or post-surgical change affect the picture linked to this film?",
    pathologyPoints: [
      "Ageing and osteoporosis can produce wedge fractures and a more flexed posture.",
      "COPD hyperinflation changes rib position and diaphragm level, better seen on the chest film.",
      "A stiff thoracic cage reduces chest expansion and cough strength.",
    ],
  },
  "lumbar-ap": {
    functionPrompt: "How do the lumbar vertebral bodies, pedicles and disc spaces share load in standing?",
    functionPoints: [
      "Large lumbar bodies carry body weight into the sacrum.",
      "Pedicles and facet joints guide flexion and limit rotation.",
      "The lordosis places the centre of mass over the hips.",
    ],
    pathologyPrompt: "How would OA, ageing or a nerve-root problem change this lumbar film and the exam findings?",
    pathologyPoints: [
      "Spondylosis shows disc-space narrowing and osteophytes.",
      "A root compression can weaken the matching myotome or reduce a reflex, such as the knee or ankle jerk.",
      "Ageing and osteoporosis raise the risk of wedge or crush fracture.",
    ],
  },
  "brain-mri-coronal": {
    functionPrompt: "How do the cortex, basal ganglia and ventricles on a coronal MRI relate to movement control?",
    functionPoints: [
      "The motor and sensory cortices sit over the lateral and medial hemispheres.",
      "The basal ganglia, including the striatum, sit deep and shape movement initiation.",
      "The ventricles are CSF spaces; their size helps judge volume loss.",
    ],
    pathologyPrompt: "How would stroke or Parkinson's change the clinical picture linked to this scan?",
    pathologyPoints: [
      "Stroke may show a territorial infarct or haemorrhage, with contralateral UMN signs.",
      "Parkinson's is diagnosed clinically; MRI is often used to exclude other pathology.",
      "Ageing can enlarge ventricles and show small-vessel change alongside slower gait.",
    ],
  },
  "brain-mri-sagittal": {
    functionPrompt: "How do the cortex, brainstem and cerebellum contribute to a motor skill?",
    functionPoints: [
      "Motor cortex and descending pathways initiate and shape voluntary movement.",
      "The cerebellum times and corrects the movement using sensory feedback.",
      "The brainstem carries long tracts and houses cranial-nerve nuclei.",
    ],
    pathologyPrompt: "How would stroke or Parkinson's change the clinical picture linked to this scan?",
    pathologyPoints: [
      "Stroke may show infarct or haemorrhage in a vascular territory, with UMN signs.",
      "Parkinson's is a clinical basal-ganglia diagnosis; imaging is often used to exclude other causes.",
      "Ageing: volume loss and small-vessel change can coexist with falls and slower gait.",
    ],
  },
};

export function practiceForScan(id: string): ScanPractice {
  return BY_ID[id] ?? DEFAULT;
}

export function hasCustomPractice(id: string): boolean {
  return id in BY_ID;
}
