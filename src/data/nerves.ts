export type NerveRegion = "lower-limb" | "upper-limb";

export interface Nerve {
  id: string;
  name: string;
  region: NerveRegion;
  roots: string;
  rootAliases: string[];
  formation: string;
  course: string[];
  landmarks: string[];
  branches: string[];
  motor: string;
  sensory: string;
  surface?: string;
  stationPrompt: string;
}

export const nerves: Nerve[] = [
  {
    id: "sciatic",
    name: "Sciatic nerve",
    region: "lower-limb",
    roots: "L4, L5, S1, S2, S3",
    rootAliases: ["L4 5 S1 2 3", "L4,5,S1,2,3", "ventral rami of L4, 5, S1, 2, 3"],
    formation: "Formed by the ventral rami of L4, 5, S1, 2, 3.",
    course: [
      "Leaves the pelvis through the greater sciatic foramen, below piriformis.",
      "Passes down the back of the thigh, deep to biceps femoris, lying on the lateral rotators of the hip (superior gemellus, obturator internus, inferior gemellus, quadratus femoris and adductor magnus).",
      "Usually just above the popliteal space it divides into the tibial nerve and the common fibular (peroneal) nerve.",
    ],
    landmarks: [
      "Greater sciatic foramen, below piriformis",
      "Deep to biceps femoris",
      "Divides just above the popliteal space",
    ],
    branches: ["Tibial nerve", "Common fibular (peroneal) nerve"],
    motor: "Semitendinosus, semimembranosus, biceps femoris and the hamstring part of adductor magnus.",
    sensory: "No cutaneous supply.",
    surface:
      "A line from a point mid-way between the ischial tuberosity and the greater trochanter to a point two-thirds of the way down the back of the thigh, where the medial and lateral hamstrings part.",
    stationPrompt: "Please state the nerve roots of the sciatic nerve, outline the nerve course",
  },
  {
    id: "tibial",
    name: "Tibial nerve",
    region: "lower-limb",
    roots: "L4, L5, S1, S2, S3",
    rootAliases: ["L4 5 S1 2 3", "anterior divisions of ventral rami of L4, 5, S1, 2, 3"],
    formation: "Medial terminal branch of the sciatic nerve. Formed by anterior divisions of ventral rami of L4, 5, S1, 2, 3.",
    course: [
      "Continues the course of the sciatic nerve through the popliteal fossa.",
      "Enters the leg under the tendinous arch of soleus.",
      "Descends between flexor digitorum longus and flexor hallucis longus.",
      "Passes behind the medial malleolus, deep to the flexor retinaculum.",
      "Enters the plantar aspect of the foot and divides into the medial and lateral plantar nerves.",
    ],
    landmarks: [
      "Popliteal fossa",
      "Tendinous arch of soleus",
      "Between FDL and FHL",
      "Behind the medial malleolus, deep to the flexor retinaculum",
    ],
    branches: ["Sural nerve", "Medial plantar nerve", "Lateral plantar nerve", "Cutaneous branch to the heel"],
    motor: "Gastrocnemius, soleus, plantaris, popliteus, tibialis posterior, flexor digitorum longus and flexor hallucis longus.",
    sensory:
      "Sural nerve: skin over the posterior and lateral sides of the lower third of the leg, the lateral border of the foot and 5th toe. Also a cutaneous branch to the heel and posterior part of the foot.",
    stationPrompt: "Please state the nerve roots of the tibial nerve, outline the nerve course",
  },
  {
    id: "common-fibular",
    name: "Common fibular (peroneal) nerve",
    region: "lower-limb",
    roots: "L4, L5, S1, S2",
    rootAliases: ["L4 5 S1 2", "L4,5,S1,2"],
    formation:
      "The sciatic nerve divides just above the popliteal space into the tibial nerve and the common fibular (peroneal) nerve. The superficial and deep fibular nerves are continuations of the common peroneal nerve (nerve roots L4, 5, S1, 2).",
    course: [
      "Arises as a terminal branch of the sciatic nerve just above the popliteal space.",
      "The superficial and deep fibular nerves continue after the common fibular nerve has passed around the neck of the fibula.",
    ],
    landmarks: ["Just above the popliteal space", "Neck of the fibula"],
    branches: ["Superficial fibular (peroneal) nerve", "Deep fibular (peroneal) nerve"],
    motor: "Via its continuations: fibularis longus and brevis; tibialis anterior, EDL, EHL and fibularis tertius.",
    sensory: "Via its continuations on the anterolateral leg and dorsum of the foot.",
    stationPrompt: "Please state the nerve roots of the common fibular nerve, outline the nerve course",
  },
  {
    id: "superficial-fibular",
    name: "Superficial fibular (peroneal) nerve",
    region: "lower-limb",
    roots: "L4, L5, S1, S2",
    rootAliases: ["L4 5 S1 2", "common peroneal nerve L4, 5, S1, 2"],
    formation: "A continuation of the common peroneal nerve (nerve roots L4, 5, S1, 2).",
    course: [
      "Having passed around the neck of the fibula, it descends vertically between extensor digitorum longus and fibularis (peroneus) longus, anterior to the fibula.",
      "It becomes superficial halfway down the leg.",
      "It divides into its terminal branches: the medial and intermediate dorsal cutaneous nerves.",
    ],
    landmarks: [
      "Neck of the fibula",
      "Between EDL and fibularis longus, anterior to the fibula",
      "Becomes superficial halfway down the leg",
    ],
    branches: ["Medial dorsal cutaneous nerve", "Intermediate dorsal cutaneous nerve"],
    motor: "Fibularis (peroneus) longus and brevis.",
    sensory:
      "Anterolateral aspect of the leg and around the lateral malleolus. Medial dorsal cutaneous nerve: medial side of the dorsum of the foot, great toe, and 2nd and 3rd toes. Intermediate dorsal cutaneous nerve: dorsum of the foot and the 3rd, 4th and 5th toes.",
    stationPrompt: "Please state the nerve roots of the superficial fibular nerve, outline the nerve course",
  },
  {
    id: "deep-fibular",
    name: "Deep fibular (peroneal) nerve",
    region: "lower-limb",
    roots: "L4, L5, S1, S2",
    rootAliases: ["L4 5 S1 2", "common peroneal nerve L4, 5, S1, 2"],
    formation: "A continuation of the common peroneal nerve (nerve roots L4, 5, S1, 2).",
    course: [
      "Passes inferomedially into the anterior compartment of the leg, deep to extensor digitorum longus.",
      "Descends on the interosseous membrane, deep to extensor hallucis longus and the superior extensor retinaculum.",
      "Enters the dorsum of the foot and lies between the tendons of EHL and EDL.",
      "Divides into medial and lateral branches.",
    ],
    landmarks: [
      "Anterior compartment, deep to EDL",
      "On the interosseous membrane, deep to EHL and the superior extensor retinaculum",
      "Between the tendons of EHL and EDL on the dorsum of the foot",
    ],
    branches: ["Medial branch", "Lateral branch"],
    motor: "Extensor digitorum longus, tibialis anterior, extensor hallucis longus, and fibularis (peroneus) tertius.",
    sensory: "The medial branch supplies the cleft between the great and second toes.",
    stationPrompt: "Please state the nerve roots of the deep fibular nerve, outline the nerve course",
  },
  {
    id: "radial",
    name: "Radial nerve",
    region: "upper-limb",
    roots: "C5, C6, C7, C8 (T1)",
    rootAliases: ["C5 6 7 8 T1", "C5-C8 T1", "posterior cord C5, 6, 7, 8 (T1)"],
    formation: "Formed from the posterior cord, root value C5, 6, 7, 8 (T1).",
    course: [
      "Enters the posterior compartment of the arm, passing through the lower triangular space, formed by the humerus laterally, the long head of triceps medially and teres major above.",
      "Enters the spiral (radial) groove of the humerus, descending between the lateral and medial heads of triceps.",
      "Reaches the lateral border of the humerus in the distal third of the arm.",
      "Pierces the lateral intermuscular septum, entering the anterior compartment, and lies between brachialis and brachioradialis.",
      "In front of the lateral epicondyle of the humerus it divides into superficial (entirely sensory) and deep (posterior interosseous) branches.",
    ],
    landmarks: [
      "Lower triangular space",
      "Spiral (radial) groove",
      "Between brachialis and brachioradialis",
      "In front of the lateral epicondyle",
    ],
    branches: [
      "Superficial branch of the radial nerve",
      "Deep branch / posterior interosseous nerve",
      "Posterior cutaneous nerve of the arm",
      "Lower cutaneous nerve of the arm",
      "Posterior cutaneous nerve of the forearm",
    ],
    motor: "Triceps, anconeus, brachioradialis, extensor carpi radialis longus and the lateral part of brachialis.",
    sensory:
      "Three cutaneous branches supply the back of the arm and forearm. The superficial branch supplies the dorsum of the wrist, the lateral dorsal surface of the hand, the thumb and two and a half fingers as far as the distal IP joints.",
    stationPrompt: "Please state the nerve roots of the radial nerve, outline the nerve course",
  },
  {
    id: "pin",
    name: "Posterior interosseous nerve",
    region: "upper-limb",
    roots: "C5, C6, C7, C8 (T1)",
    rootAliases: ["C5 6 7 8 T1", "posterior cord C5, 6, 7, 8 (T1)"],
    formation: "Deep branch of the radial nerve. Posterior cord, root value C5, 6, 7, 8 (T1).",
    course: [
      "Commences at the front of the lateral epicondyle of the humerus.",
      "Enters the posterior compartment through the two heads of supinator.",
      "Curves around the lateral and posterior surfaces of the radius.",
      "Descends between the deep and superficial groups of extensor muscles, with the posterior interosseous artery.",
      "Lies on the interosseous membrane and ends in a flattened expansion.",
    ],
    landmarks: [
      "Front of the lateral epicondyle",
      "Between the two heads of supinator",
      "Around the lateral and posterior radius",
      "On the interosseous membrane",
    ],
    branches: ["Flattened terminal expansion"],
    motor:
      "Supinator, extensor carpi radialis brevis, extensor digitorum, extensor carpi ulnaris, extensor digiti minimi, extensor indicis, extensor pollicis longus and brevis, and abductor pollicis longus.",
    sensory: "No cutaneous supply.",
    stationPrompt: "Please state the nerve roots of the posterior interosseous nerve, outline the nerve course",
  },
  {
    id: "median",
    name: "Median nerve",
    region: "upper-limb",
    roots: "C5, C6, C7, C8, T1",
    rootAliases: ["lateral cord C5 6 7 and medial cord C8 T1", "C5-T1"],
    formation: "Arises from the lateral cord (C5, 6, 7) and medial cord (C8, T1) of the brachial plexus.",
    course: [
      "Descends under the cover of biceps, first passing laterally to the brachial artery, then medially.",
      "In the lower arm it lies on brachialis and crosses the bicipital aponeurosis in the cubital fossa.",
      "Enters the forearm by passing between the two heads of pronator teres.",
      "Descends on flexor digitorum profundus, closely attached to the deep surface of FDS, until just above the wrist.",
      "Becomes superficial by passing between the tendons of FDS and FCR.",
      "Enters the hand deep to the flexor retinaculum, within the carpal tunnel, then divides into lateral and medial terminal branches.",
    ],
    landmarks: [
      "Lateral then medial to the brachial artery",
      "Cubital fossa, crossing the bicipital aponeurosis",
      "Between the two heads of pronator teres",
      "Between FDS and FCR just above the wrist",
      "Carpal tunnel",
    ],
    branches: ["Anterior interosseous nerve", "Lateral terminal branch", "Medial terminal branch", "Dorsal branch"],
    motor:
      "Pronator teres, FCR, palmaris longus and FDS. Lateral branch: abductor pollicis brevis, flexor pollicis brevis, opponens pollicis and the first lumbrical. Medial branch: second lumbrical.",
    sensory:
      "Lateral branch: adjacent sides of the thumb and index finger. Medial branch: palmar adjacent sides of the index, middle and ring fingers. Dorsal branch: distal phalanx and nail bed of the thumb, index, middle and ring fingers.",
    stationPrompt: "Please state the nerve roots of the median nerve, outline the nerve course",
  },
  {
    id: "ain",
    name: "Anterior interosseous nerve",
    region: "upper-limb",
    roots: "C5, C6, C7, C8, T1",
    rootAliases: ["from the median nerve", "C5-T1"],
    formation: "Arises from the median nerve in the cubital fossa.",
    course: [
      "Arises from the median nerve in the cubital fossa.",
      "Descends with the anterior interosseous artery on the anterior surface of the interosseous membrane, between flexor pollicis longus and FDP.",
      "Runs deep to pronator quadratus to end at the wrist.",
    ],
    landmarks: [
      "Cubital fossa",
      "Anterior interosseous membrane, between FPL and FDP",
      "Deep to pronator quadratus",
    ],
    branches: [],
    motor: "Flexor pollicis longus, lateral half of FDP, and pronator quadratus.",
    sensory: "The source sheets do not list a cutaneous supply for this branch.",
    stationPrompt: "Please state the nerve roots of the anterior interosseous nerve, outline the nerve course",
  },
  {
    id: "ulnar",
    name: "Ulnar nerve",
    region: "upper-limb",
    roots: "(C7), C8, T1",
    rootAliases: ["C7 C8 T1", "C8 T1", "medial cord (C7), C8 and T1"],
    formation: "Formed from the medial cord of the brachial plexus, root value (C7), C8 and T1.",
    course: [
      "Descends on the medial side of the axillary artery, then continues down medial to the brachial artery, anterior to triceps.",
      "In the distal half of the arm it passes backwards and pierces the medial intermuscular septum to enter the posterior compartment, lying in front of the medial head of triceps.",
      "Passes between the medial epicondyle of the humerus and the olecranon of the ulna, lying in the ulnar groove.",
      "Enters the anterior compartment of the forearm by passing between the two heads of flexor carpi ulnaris.",
      "Descends down the medial side of the forearm on flexor digitorum profundus.",
      "Proximal to the flexor retinaculum it pierces the deep fascia to lie lateral to FCU and passes anterior to the flexor retinaculum, lateral to the pisiform.",
      "Divides into superficial and deep branches.",
    ],
    landmarks: [
      "Medial to the brachial artery",
      "Ulnar groove, between medial epicondyle and olecranon",
      "Between the two heads of FCU",
      "Anterior to the flexor retinaculum, lateral to the pisiform",
    ],
    branches: ["Dorsal branch", "Superficial branch", "Deep branch"],
    motor:
      "FCU and the medial part of FDP. Superficial branch: palmaris brevis. Deep branch: abductor digiti minimi, flexor digiti minimi, opponens digiti minimi, medial two lumbricals, all the interossei, and adductor pollicis.",
    sensory:
      "Dorsal branch: dorsum of the hand and dorsal surfaces of the medial one and a half fingers. Superficial branch: medial side of the palm and the palmar surface of the little and adjacent side of the ring finger.",
    stationPrompt: "Please state the nerve roots of the ulnar nerve, outline the nerve course",
  },
];

export function nerveById(id: string): Nerve | undefined {
  return nerves.find((item) => item.id === id);
}

export function nervesInRegion(region: string | null): Nerve[] {
  if (!region || region === "all") return nerves;
  return nerves.filter((item) => item.region === region);
}
