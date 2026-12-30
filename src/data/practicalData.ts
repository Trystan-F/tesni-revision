export type CardCategory =
  | "goniometry"
  | "muscle-length"
  | "clinical"
  | "ligaments"
  | "anatomy";

export interface FlashField {
  label: string;
  value: string;
}

export interface Flashcard {
  id: string;
  category: CardCategory;
  group: string;
  title: string;
  fields: FlashField[];
}

function card(
  id: string,
  category: CardCategory,
  group: string,
  title: string,
  fields: FlashField[],
): Flashcard {
  return { id, category, group, title, fields };
}

const gonio: Flashcard[] = [
  card("g-hip-ext", "goniometry", "Hip", "Hip extension", [
    { label: "Start position", value: "Prone. Hip and knee in neutral. Feet over the end of the plinth." },
    { label: "Axis", value: "Greater trochanter of the femur." },
    { label: "Stationary arm", value: "Parallel to the mid-axillary line of the trunk." },
    { label: "Moveable arm", value: "Longitudinal axis of the femur, toward the lateral epicondyle." },
    { label: "Command", value: "Lift your leg backwards as far as you can." },
    { label: "End position", value: "Hip extended to the limit of motion." },
    { label: "Trick movements", value: "Extension of the lumbar spine." },
  ]),
  card("g-hip-rot", "goniometry", "Hip", "Hip internal and external rotation", [
    { label: "Start position", value: "Sitting. Hip in 90° flexion and neutral rotation, knee flexed to 90°. Opposite hip abducted, foot supported." },
    { label: "Axis", value: "Midpoint of the patella." },
    { label: "Stationary arm", value: "Perpendicular to the floor." },
    { label: "Moveable arm", value: "Anterior midline of the tibia." },
    { label: "Command", value: "Turn your leg and foot in/out as far as you can." },
    { label: "End position", value: "Internal rotation: leg and foot move laterally. External rotation: leg and foot move medially." },
    { label: "Trick movements", value: "Watch for hip abduction/adduction or pelvic tilt substituting for rotation." },
  ]),
  card("g-hip-flex", "goniometry", "Hip", "Hip flexion", [
    { label: "Start position", value: "Supine. Hip and knee in neutral." },
    { label: "Axis", value: "Greater trochanter of the femur." },
    { label: "Stationary arm", value: "Parallel to the mid-axillary line of the trunk." },
    { label: "Moveable arm", value: "Longitudinal axis of the femur, toward the lateral epicondyle." },
    { label: "Command", value: "Bend your knee up towards your chest as far as you can, sliding your heel up the plinth." },
    { label: "End position", value: "Hip flexed to the limit of motion." },
    { label: "Trick movements", value: "Flexion of the lumbar spine." },
  ]),
  card("g-hip-abd", "goniometry", "Hip", "Hip abduction", [
    { label: "Start position", value: "Supine. Pelvis level." },
    { label: "Axis", value: "ASIS on the side being measured." },
    { label: "Stationary arm", value: "Along a line between the two ASISs." },
    { label: "Moveable arm", value: "Longitudinal axis of the femur." },
    { label: "Command", value: "Take your leg out sideways as far as you can, keep your toes pointing to the ceiling." },
    { label: "End position", value: "Hip abducted to the limit of motion." },
    { label: "Trick movements", value: "External rotation of the hip." },
  ]),
  card("g-ankle-dfpf", "goniometry", "Ankle", "Ankle dorsiflexion / plantarflexion", [
    { label: "Start position", value: "Supine, knee flexed 20–30°, foot in neutral 0°." },
    { label: "Axis", value: "1.5 cm below the lateral malleolus." },
    { label: "Stationary arm", value: "Longitudinal axis of the fibula." },
    { label: "Moveable arm", value: "Longitudinal axis of the 5th metatarsal." },
    { label: "Command", value: "Bend your foot up / push your foot down as far as you can." },
    { label: "End position", value: "Ankle dorsiflexed or plantarflexed to the limit of motion." },
    { label: "Trick movements", value: "Keep the knee angle constant so gastrocnemius length does not change the reading." },
  ]),
  card("g-foot-inv", "goniometry", "Foot", "Foot inversion and eversion", [
    { label: "Start position", value: "Supine, roll under the knee, ankle in neutral. Paper under the foot, book against the sole, line drawn parallel to the book." },
    { label: "Axis", value: "Not a standard goniometer axis; this is a tracing method." },
    { label: "Stationary arm", value: "The drawn start line on the paper." },
    { label: "Moveable arm", value: "The new line drawn against the book at end range." },
    { label: "Command", value: "Turn your foot in/out as far as you can." },
    { label: "End position", value: "Foot in full inversion or eversion; book against the sole and a new line drawn." },
    { label: "Trick movements", value: "Keep the book against the whole sole so the line follows the foot, not just the toes." },
  ]),
  card("g-knee", "goniometry", "Knee", "Knee flexion / extension", [
    { label: "Start position", value: "Supine. Hip in neutral, knee in extension." },
    { label: "Axis", value: "Lateral epicondyle of the femur." },
    { label: "Stationary arm", value: "Longitudinal axis of the femur, toward the greater trochanter." },
    { label: "Moveable arm", value: "Longitudinal axis of the fibula, toward the lateral malleolus." },
    { label: "Command", value: "Bend your knee / straighten your leg as much as possible." },
    { label: "End position", value: "Heel moved toward the buttock to the limit of flexion, or knee fully extended." },
    { label: "Trick movements", value: "Overpressure for flexion: one hand above the ankle, one by the knee. For extension: one hand on the thigh, one under the ankle above the joint line." },
  ]),
  card("g-sh-flex", "goniometry", "Shoulder", "Shoulder flexion", [
    { label: "Start position", value: "Crook lying or sitting. Arm at the side, palm facing medially." },
    { label: "Axis", value: "Lateral aspect of the centre of the humeral head, about 2.5 cm inferior to the lateral acromion." },
    { label: "Stationary arm", value: "Parallel to the midline of the trunk." },
    { label: "Moveable arm", value: "Longitudinal axis of the humerus, toward the lateral epicondyle." },
    { label: "Command", value: "Keeping your elbow straight, move your arm forwards and upwards as far as you can." },
    { label: "End position", value: "Humerus moved anteriorly to the limit of motion." },
    { label: "Trick movements", value: "Extension of the trunk." },
  ]),
  card("g-sh-ext", "goniometry", "Shoulder", "Shoulder extension", [
    { label: "Start position", value: "Prone or sitting. Arm at the side, palm facing medially." },
    { label: "Axis", value: "Lateral aspect of the centre of the humeral head, about 2.5 cm inferior to the lateral acromion." },
    { label: "Stationary arm", value: "Parallel to the lateral midline of the trunk." },
    { label: "Moveable arm", value: "Longitudinal axis of the humerus, toward the lateral epicondyle." },
    { label: "Command", value: "Keeping your elbow straight, move your arm backwards as far as you can." },
    { label: "End position", value: "Humerus moves posteriorly to the limit of motion." },
    { label: "Trick movements", value: "Scapular anterior tilting, elevation and shoulder abduction. The patient may flex the trunk." },
  ]),
  card("g-sh-abd", "goniometry", "Shoulder", "Shoulder abduction", [
    { label: "Start position", value: "Supine or sitting. Arm at the side in abduction and external rotation." },
    { label: "Axis", value: "Midpoint of the anterior glenohumeral joint, about 1.3 cm inferior and lateral to the coracoid." },
    { label: "Stationary arm", value: "Parallel to the sternum." },
    { label: "Moveable arm", value: "Longitudinal axis of the humerus." },
    { label: "Command", value: "Move your arm outwards and upwards towards your head as far as you can, keeping your palm facing the same way." },
    { label: "End position", value: "Humerus moves laterally to the limit of motion." },
    { label: "Trick movements", value: "Contralateral trunk side flexion, scapular elevation and shoulder flexion." },
  ]),
  card("g-sh-mr", "goniometry", "Shoulder", "Shoulder medial rotation", [
    { label: "Start position", value: "Supine. Shoulder 90° abduction, elbow 90°, forearm pronated." },
    { label: "Axis", value: "Olecranon process of the ulna." },
    { label: "Stationary arm", value: "Perpendicular to the floor." },
    { label: "Moveable arm", value: "Longitudinal axis of the ulna, toward the ulnar styloid." },
    { label: "Command", value: "Move your palm downwards towards the floor." },
    { label: "End position", value: "Palm moved toward the floor to the limit of medial rotation." },
    { label: "Trick movements", value: "Elbow extension, scapular elevation and abduction." },
  ]),
  card("g-sh-lr", "goniometry", "Shoulder", "Shoulder lateral rotation", [
    { label: "Start position", value: "Supine. Shoulder 90° abduction, elbow 90°, forearm pronated. Towel under the humerus." },
    { label: "Axis", value: "Olecranon process of the ulna." },
    { label: "Stationary arm", value: "Perpendicular to the floor." },
    { label: "Moveable arm", value: "Longitudinal axis of the ulna, toward the ulnar styloid." },
    { label: "Command", value: "Move your hand backwards towards the plinth." },
    { label: "End position", value: "Dorsum of the hand moved toward the floor to the limit of lateral rotation." },
    { label: "Trick movements", value: "Elbow extension, scapular depression and adduction." },
  ]),
  card("g-elbow", "goniometry", "Elbow", "Elbow flexion / extension", [
    { label: "Start position", value: "Supine. Arm in the anatomical position, elbow in extension (0°)." },
    { label: "Axis", value: "Lateral epicondyle of the humerus." },
    { label: "Stationary arm", value: "Longitudinal axis of the humerus, toward the tip of the acromion." },
    { label: "Moveable arm", value: "Longitudinal axis of the radius, toward the radial styloid." },
    { label: "Command", value: "Bend / straighten your elbow as far as you can." },
    { label: "End position", value: "Forearm moved anteriorly so the hand approximates the shoulder." },
    { label: "Trick movements", value: "Keep the shoulder still and the forearm in the starting rotation." },
  ]),
  card("g-forearm", "goniometry", "Forearm", "Forearm supination / pronation", [
    { label: "Start position", value: "Sitting. Shoulder adducted, elbow 90°, forearm mid-position. Pencil held in a closed fist, protruding from the radial side." },
    { label: "Axis", value: "Head of the third metacarpal." },
    { label: "Stationary arm", value: "Perpendicular to the floor." },
    { label: "Moveable arm", value: "Parallel to the pencil." },
    { label: "Command", value: "Twist your arm as far as you can in each direction, turning the pencil towards the floor." },
    { label: "End position", value: "Supination: palm faces up. Pronation: palm faces down." },
    { label: "Trick movements", value: "Altered grip, wrist movements, shoulder movements." },
  ]),
  card("g-wrist-fe", "goniometry", "Wrist", "Wrist flexion / extension", [
    { label: "Start position", value: "Sitting. Forearm pronated on a table, wrist neutral, hand over the end of the table." },
    { label: "Axis", value: "Level of the ulnar styloid process." },
    { label: "Stationary arm", value: "Long axis of the ulna." },
    { label: "Moveable arm", value: "Long axis of the 5th metacarpal." },
    { label: "Command", value: "Move your hand downwards / upwards as far as you can." },
    { label: "End position", value: "Wrist flexed or extended to the limit of motion." },
    { label: "Trick movements", value: "Ensure no wrist deviation occurs as the hand flexes and extends." },
  ]),
  card("g-wrist-dev", "goniometry", "Wrist", "Wrist ulnar and radial deviation", [
    { label: "Start position", value: "Sitting, forearm pronated, hand resting on a table." },
    { label: "Axis", value: "Dorsal wrist over the capitate." },
    { label: "Stationary arm", value: "Midline of the forearm." },
    { label: "Moveable arm", value: "Long axis of the shaft of the 3rd metacarpal." },
    { label: "Command", value: "Move your hand in/out as far as you can." },
    { label: "End position", value: "Hand moved to the limit of radial or ulnar deviation." },
    { label: "Trick movements", value: "Ensure the wrist is not moved into flexion or extension." },
  ]),
  card("g-mcp-flex", "goniometry", "Hand", "Finger MCP flexion", [
    { label: "Start position", value: "Sitting, forearm on a table, elbow flexed, wrist slightly extended. MCP in 0° extension." },
    { label: "Axis", value: "Dorsal aspect of the joint, lateral side of the metacarpal for index or 5th finger." },
    { label: "Stationary arm", value: "Longitudinal axis of the metacarpal shaft." },
    { label: "Moveable arm", value: "Longitudinal axis of the proximal phalanx." },
    { label: "Command", value: "Bend your finger as far as you can." },
    { label: "End position", value: "MCP flexed to the limit of motion." },
    { label: "Trick movements", value: "PIP may flex; DIP stays in extension." },
  ]),
  card("g-mcp-abd", "goniometry", "Hand", "Finger MCP abduction", [
    { label: "Start position", value: "Sitting, elbow 90°, forearm pronated on a table, wrist neutral, fingers anatomical." },
    { label: "Axis", value: "Dorsal surface of the MCP being measured." },
    { label: "Stationary arm", value: "Long axis of the metacarpal shaft." },
    { label: "Moveable arm", value: "Long axis of the proximal phalanx." },
    { label: "Command", value: "Spread your fingers apart." },
    { label: "End position", value: "Finger moved away from the midline." },
    { label: "Trick movements", value: "Alternative: trace the spread hand and measure between finger midpoints." },
  ]),
  card("g-ip", "goniometry", "Hand", "Finger IP flexion / extension", [
    { label: "Start position", value: "Sitting, forearm mid-position or pronated, wrist and fingers anatomical (0° at MCP and IP)." },
    { label: "Axis", value: "Dorsal surface of the joint being measured." },
    { label: "Stationary arm", value: "PIP: proximal phalanx. DIP: middle phalanx." },
    { label: "Moveable arm", value: "PIP: middle phalanx. DIP: distal phalanx." },
    { label: "Command", value: "Bend your finger as far as you can." },
    { label: "End position", value: "Limits of motion." },
    { label: "Trick movements", value: "Keep the proximal joint still so only the tested IP moves." },
  ]),
  card("g-thumb-abd", "goniometry", "Hand", "Thumb CMC abduction", [
    { label: "Start position", value: "Sitting, elbow flexed, forearm mid-position on a table. Wrist anatomical, thumb contacting the index metacarpal." },
    { label: "Axis", value: "Junction of the bases of the first and second metacarpals." },
    { label: "Stationary arm", value: "Longitudinal axis of the second metacarpal." },
    { label: "Moveable arm", value: "Longitudinal axis of the first metacarpal. Start reading is 15–20°; record as 0°." },
    { label: "Command", value: "Take your thumb out to the side as far as you can." },
    { label: "End position", value: "Thumb abducted (about 70°)." },
    { label: "Trick movements", value: "Keep the movement in the plane away from the palm, not flexion." },
  ]),
  card("g-thumb-fe", "goniometry", "Hand", "Thumb CMC flexion / extension", [
    { label: "Start position", value: "Sitting, elbow flexed, forearm mid-position on a table." },
    { label: "Axis", value: "CMC joint." },
    { label: "Stationary arm", value: "Longitudinal axis of the radius." },
    { label: "Moveable arm", value: "Longitudinal axis of the thumb metacarpal." },
    { label: "Command", value: "Take thumb downwards / lift thumb upwards as far as you can." },
    { label: "End position", value: "Flexion: thumb across the palm (about 15°). Extension: away from the palm (about 20°)." },
    { label: "Trick movements", value: "Keep the movement in the plane of the palm." },
  ]),
];

const mlt: Flashcard[] = [
  card("mlt-add", "muscle-length", "Lower limb", "Hip adductors", [
    { label: "Patient position", value: "Supine. Contralateral leg hangs off the plinth. Tested leg extended on the plinth." },
    { label: "Therapist action", value: "Slowly produce hip abduction with the knee extended. Avoid lateral rotation." },
    { label: "Measurement", value: "Stationary arm: contralateral ASIS. Axis: ipsilateral ASIS. Moving arm: bisector of the thigh toward the patella." },
    { label: "Normal result", value: "0° hip abduction (neutral); 20–25° with overpressure in modified Thomas, or 45° in supine." },
  ]),
  card("mlt-tfl", "muscle-length", "Lower limb", "TFL and IT band (Ober)", [
    { label: "Patient position", value: "Side-lying. Lower hip and knee flexed to 90° to stabilise the pelvis." },
    { label: "Therapist action", value: "Stabilise the pelvis. Abduct then extend the upper hip, then allow the limb to drop into adduction without flexion or internal rotation." },
    { label: "Measurement", value: "Traditionally all-or-none: positive if the relaxed hip stays abducted and does not fall below horizontal." },
    { label: "Normal result", value: "0° hip abduction (neutral); 15–20° with overpressure." },
  ]),
  card("mlt-thomas", "muscle-length", "Lower limb", "Rectus femoris and iliopsoas (Thomas)", [
    { label: "Patient position", value: "Supine, buttocks toward the edge, knees just past the edge. Hip to be measured is extended." },
    { label: "Therapist action", value: "Flex the contralateral hip only enough to flatten the lumbar spine. The limb not being flexed is the one measured." },
    { label: "Measurement", value: "Rectus: axis lateral epicondyle, stationary arm greater trochanter, moving arm lateral malleolus. Iliopsoas: axis greater trochanter, stationary arm lateral trunk, moving arm lateral epicondyle." },
    { label: "Normal result", value: "Iliopsoas: 0° hip extension, 10° with overpressure. Rectus femoris: 90° knee flexion, 125° with overpressure." },
  ]),
  card("mlt-gastroc", "muscle-length", "Lower limb", "Gastrocnemius", [
    { label: "Patient position", value: "Supine, hip extended, knee fully extended." },
    { label: "Therapist action", value: "Dorsiflex the ankle through full available range while keeping the knee fully extended." },
    { label: "Measurement", value: "Stationary arm: head of fibula. Axis: lateral malleolus. Moving arm: parallel to the 5th metatarsal." },
    { label: "Normal result", value: "0° ankle dorsiflexion." },
  ]),
  card("mlt-soleus", "muscle-length", "Lower limb", "Soleus", [
    { label: "Patient position", value: "Supine, hip and knee flexed about 45°. Opposite limb extended on the plinth." },
    { label: "Therapist action", value: "Dorsiflex the ankle while maintaining hip and knee in 45° flexion." },
    { label: "Measurement", value: "Stationary arm: head of fibula. Axis: lateral malleolus. Moving arm: parallel to the 5th metatarsal." },
    { label: "Normal result", value: "0° ankle dorsiflexion." },
  ]),
  card("mlt-piriformis", "muscle-length", "Lower limb", "Piriformis (FAIR)", [
    { label: "Patient position", value: "Side-lying, affected side up, hip flexed 60°, knee flexed 60–90°." },
    { label: "Therapist action", value: "Stabilise the hip and internally rotate and adduct by downward pressure on the knee." },
    { label: "Measurement", value: "Subjective tightness and reduced range compared with the other side." },
    { label: "Normal result", value: "Gradual soft end feel." },
  ]),
  card("mlt-hams", "muscle-length", "Lower limb", "Hamstrings", [
    { label: "Patient position", value: "Supine, hip and knee extended." },
    { label: "Therapist action", value: "Flex the hip while keeping the knee fully extended, until firm muscular resistance. A second examiner is needed. The test also loads the sciatic nerve." },
    { label: "Measurement", value: "Stationary arm: lateral midline of the trunk. Axis: greater trochanter. Moving arm: lateral epicondyle." },
    { label: "Normal result", value: "80° hip flexion with the other leg extended; 90° with the other leg flexed." },
  ]),
  card("mlt-triceps", "muscle-length", "Upper limb", "Triceps", [
    { label: "Patient position", value: "Sitting, shoulder in full flexion, elbow extended, forearm supinated." },
    { label: "Therapist action", value: "Flex the elbow while maintaining full shoulder flexion." },
    { label: "Measurement", value: "Stationary arm: lateral midline of the humerus toward the head. Axis: lateral epicondyle. Moving arm: lateral midline of the radius toward the styloid." },
    { label: "Normal result", value: "Full elbow flexion with the shoulder fully flexed, compared with the other side." },
  ]),
  card("mlt-pec-min", "muscle-length", "Upper limb", "Pectoralis minor", [
    { label: "Patient position", value: "Supine, arms at the side, shoulders laterally rotated, palms up, lumbar spine flat." },
    { label: "Therapist action", value: "Patient relaxes. Posterior acromion should move toward the plinth. Overpressure can be added at the coracoid." },
    { label: "Measurement", value: "Tape from posterior acromion to the plinth, or from the coracoid to just lateral to the 4th sternocostal junction." },
    { label: "Normal result", value: "Posterior acromion rests close to the plinth; compare sides." },
  ]),
  card("mlt-biceps", "muscle-length", "Upper limb", "Biceps brachii", [
    { label: "Patient position", value: "Supine, shoulder at the edge of the plinth, elbow extended, forearm pronated." },
    { label: "Therapist action", value: "Keeping the elbow extended, extend the shoulder. Care: this also loads the brachial plexus." },
    { label: "Measurement", value: "Stationary arm: lateral midline of the thorax. Axis: lateral humerus toward the acromion. Moving arm: lateral epicondyle." },
    { label: "Normal result", value: "Shoulder extension with the elbow fully extended, compared with the other side." },
  ]),
  card("mlt-wrist-ext", "muscle-length", "Upper limb", "Wrist extensors", [
    { label: "Patient position", value: "Supine, shoulder abducted 70–90°, elbow extended, forearm pronated, fingers flexed." },
    { label: "Therapist action", value: "Flex the wrist while keeping the elbow extended and fingers flexed." },
    { label: "Measurement", value: "Stationary arm: lateral epicondyle. Axis: lunate. Moving arm: dorsal midline of the 3rd metacarpal." },
    { label: "Normal result", value: "Full wrist flexion with elbow extended and fingers flexed." },
  ]),
  card("mlt-pec-clav", "muscle-length", "Upper limb", "Pectoralis major — clavicular portion", [
    { label: "Patient position", value: "Supine, shoulder laterally rotated and abducted to 90°, elbow extended, forearm supinated, lumbar spine flat." },
    { label: "Therapist action", value: "Allow the shoulder to move into maximal horizontal abduction without trunk rotation." },
    { label: "Measurement", value: "Tape from the lateral epicondyle to the plinth." },
    { label: "Normal result", value: "With the shoulder abducted to 60°, the arm should hang freely over the table." },
  ]),
  card("mlt-pec-stern", "muscle-length", "Upper limb", "Pectoralis major — sternal portion", [
    { label: "Patient position", value: "Supine, shoulder laterally rotated and abducted to 135°, elbow extended, forearm supinated, lumbar spine flat." },
    { label: "Therapist action", value: "Allow maximal horizontal abduction without trunk rotation." },
    { label: "Measurement", value: "Tape from the lateral epicondyle to the plinth." },
    { label: "Normal result", value: "At 90° abduction the arm should be horizontal to the table, and 30° with overpressure. Lower fibres at 150°: horizontal, 15–20° with overpressure." },
  ]),
  card("mlt-fds", "muscle-length", "Upper limb", "Flexor digitorum superficialis", [
    { label: "Patient position", value: "Supine, shoulder abducted 70–90°, elbow extended, forearm supinated, fingers extended." },
    { label: "Therapist action", value: "Extend the wrist while keeping elbow and fingers extended. Care: this also loads neural structures." },
    { label: "Measurement", value: "Stationary arm: insertion of biceps. Axis: lunate. Moving arm: palmar midline of the 3rd metacarpal." },
    { label: "Normal result", value: "Full wrist extension with elbow and fingers extended." },
  ]),
  card("mlt-lats", "muscle-length", "Trunk", "Latissimus dorsi", [
    { label: "Patient position", value: "Crook lying with a posterior pelvic tilt, arms at the side, elbows extended, lumbar spine flat." },
    { label: "Therapist action", value: "Flex the shoulder through range, keeping the elbow extended, arm close to the head, and lumbar spine flat." },
    { label: "Measurement", value: "Tape from the lateral epicondyle to the plinth." },
    { label: "Normal result", value: "Arm reaches the plinth beside the head with the lumbar spine flat." },
  ]),
  card("mlt-scm", "muscle-length", "Neck", "Sternocleidomastoid", [
    { label: "Patient position", value: "Supine, shoulders just beyond the end of the plinth. Support the head throughout." },
    { label: "Therapist action", value: "Extend the middle and lower cervical spine, then contralateral lateral flexion and ipsilateral rotation, then upper cervical flexion." },
    { label: "Measurement", value: "Bubble inclinometer for rotation at full lateral flexion, or compare sides." },
    { label: "Normal result", value: "Gradual soft end feel." },
  ]),
  card("mlt-trap", "muscle-length", "Neck", "Upper fibres of trapezius", [
    { label: "Patient position", value: "Supine, head slightly over the end of the plinth. Support the head." },
    { label: "Therapist action", value: "Depress the scapula, flex the cervical spine, then contralateral lateral flexion and ipsilateral rotation." },
    { label: "Measurement", value: "Tape from mastoid to AC joint when fully lengthened. Needs a second examiner, or compare sides." },
    { label: "Normal result", value: "Gradual soft end feel." },
  ]),
  card("mlt-levator", "muscle-length", "Neck", "Levator scapulae", [
    { label: "Patient position", value: "Supine, head slightly over the end of the plinth. Support the head." },
    { label: "Therapist action", value: "Depress the scapula, flex the cervical spine, then contralateral lateral flexion and contralateral rotation." },
    { label: "Measurement", value: "Compare with the other side or expected normal." },
    { label: "Normal result", value: "Gradual soft end feel." },
  ]),
  card("mlt-scalenes", "muscle-length", "Neck", "Scalenes", [
    { label: "Patient position", value: "Supine, head slightly over the end of the plinth." },
    { label: "Therapist action", value: "Stabilise the first rib (second rib for posterior scalene). Anterior: extend, contralateral side flexion, ipsilateral rotation. Middle: contralateral side flexion. Posterior: contralateral rotation then ipsilateral side flexion." },
    { label: "Measurement", value: "Anterior: mastoid to AC joint. Middle: earlobe to AC joint. Posterior: middle of chin to AC joint." },
    { label: "Normal result", value: "Compare sides; look for a gradual end feel and symptom change." },
  ]),
  card("mlt-ql", "muscle-length", "Trunk", "Quadratus lumborum", [
    { label: "Patient position", value: "Side-lying or standing, pelvis controlled so the lumbar spine can side-flex." },
    { label: "Therapist action", value: "Side-flex the trunk away from the tested side while keeping the pelvis stable." },
    { label: "Measurement", value: "Observe the thoracolumbar curve and compare sides." },
    { label: "Normal result", value: "The thoracolumbar curve should be smooth and gradual." },
  ]),
  card("mlt-paraspinals", "muscle-length", "Trunk", "Paraspinals (Schober)", [
    { label: "Patient position", value: "Standing. Mark the lumbosacral junction and a point 10 cm above it." },
    { label: "Therapist action", value: "Ask the patient to bend forward fully, keeping the knees straight if able." },
    { label: "Measurement", value: "Re-measure the distance between the marks in full flexion." },
    { label: "Normal result", value: "Schober excursion greater than 6 cm." },
  ]),
];

const clinical: Flashcard[] = [
  card("c-oxford-0", "clinical", "Oxford grades", "Oxford grade 0", [
    { label: "Definition", value: "No contraction." },
    { label: "Wrist extensor example", value: "Sitting, forearm pronated. Palpate the extensor surface. Command: try to tighten the muscles / lift your fingers." },
  ]),
  card("c-oxford-1", "clinical", "Oxford grades", "Oxford grade 1", [
    { label: "Definition", value: "A flicker of contraction." },
    { label: "Clinical tip", value: "Observe and feel the muscle; the smallest flicker counts." },
  ]),
  card("c-oxford-2", "clinical", "Oxford grades", "Oxford grade 2", [
    { label: "Definition", value: "Full range of movement with gravity eliminated." },
    { label: "Wrist extensor example", value: "Arm supported, forearm mid-position, wrist fully flexed. Command: move your hand backwards as far as you can." },
  ]),
  card("c-oxford-3", "clinical", "Oxford grades", "Oxford grade 3", [
    { label: "Definition", value: "Full range of movement against gravity, with a hold." },
    { label: "Wrist extensor example", value: "Forearm supported, hand over the table edge in full flexion. Lift the hand so the fingers point to the ceiling." },
  ]),
  card("c-oxford-4", "clinical", "Oxford grades", "Oxford grade 4", [
    { label: "Definition", value: "Full range of movement against minimal resistance." },
    { label: "Clinical tip", value: "The joint must still move through full range." },
  ]),
  card("c-oxford-5", "clinical", "Oxford grades", "Oxford grade 5", [
    { label: "Definition", value: "Full range of movement against maximum resistance, or a functional activity." },
    { label: "Clinical tip", value: "Compare sides and record pain as well as power." },
  ]),
  card("c-spiro", "clinical", "Respiratory", "FEV1 and FVC", [
    { label: "Equipment", value: "Mouthpiece, filter, spirometer, optional nose clip." },
    { label: "Method", value: "Full inspiration, lips sealed, blow as hard and fast as possible for 6–7 seconds. Three trials." },
    { label: "FEV1", value: "Forced expiratory volume in 1 second." },
    { label: "FVC", value: "Forced vital capacity: total volume exhaled in the forced blow." },
    { label: "Contraindications", value: "Haemoptysis, pneumothorax, unstable cardiovascular status, aneurysms, recent eye surgery, acute illness, recent thoracic or abdominal surgery, pregnancy." },
  ]),
  card("c-pefr", "clinical", "Respiratory", "Peak expiratory flow rate", [
    { label: "Method", value: "Full inspiration, lips sealed, short sharp hard blow with an open glottis for about one second." },
    { label: "Recording", value: "Highest of at least three acceptable blows. Return the pointer to zero between blows." },
    { label: "Use", value: "Respiratory health in asthma and obstructive airways disease. Expected values depend on sex, age and height." },
    { label: "Contraindications", value: "Acute disorders affecting performance, haemoptysis of unknown origin, pneumothorax, recent abdominal/thoracic/eye surgery, recent MI or unstable angina, thoracic aneurysms." },
  ]),
  card("c-bp", "clinical", "Vitals", "Blood pressure", [
    { label: "Cuff", value: "Lower edge about an inch above the elbow. Snug Velcro. Gauge readable." },
    { label: "Method", value: "Pump to 150 mmHg. Stethoscope over the brachial artery on the medial half of the anterior elbow. Release slowly." },
    { label: "Systolic", value: "First pulse sound heard." },
    { label: "Diastolic", value: "Pulse sound suddenly disappears." },
    { label: "Precaution", value: "Check for upper-arm injury before applying the cuff." },
  ]),
  card("c-cx-flex", "clinical", "Spinal ROM", "Cervical flexion", [
    { label: "Start", value: "Sitting, spine in neutral." },
    { label: "Finish", value: "Chin on trunk." },
    { label: "Measurement", value: "Tip of chin to sternal notch with a tape measure." },
    { label: "Trick movement", value: "Mouth open." },
  ]),
  card("c-cx-ext", "clinical", "Spinal ROM", "Cervical extension", [
    { label: "Start", value: "Sitting, spine in neutral." },
    { label: "Finish", value: "Face towards the ceiling." },
    { label: "Measurement", value: "Tip of chin to sternal notch." },
    { label: "Trick movement", value: "Mouth open." },
  ]),
  card("c-cx-rot", "clinical", "Spinal ROM", "Cervical rotation", [
    { label: "Start", value: "Sitting, spine in neutral." },
    { label: "Finish", value: "Face turned to the left or right shoulder." },
    { label: "Measurement", value: "Tip of chin to left or right acromion." },
    { label: "Trick movement", value: "Elevation of the shoulder girdle." },
  ]),
  card("c-cx-sf", "clinical", "Spinal ROM", "Cervical side flexion", [
    { label: "Start", value: "Sitting, spine in neutral." },
    { label: "Finish", value: "Ear towards the same-side shoulder." },
    { label: "Measurement", value: "Mastoid process to the same-side acromion." },
    { label: "Trick movement", value: "Elevation of the shoulder girdle toward the ear." },
  ]),
  card("c-schober", "clinical", "Spinal ROM", "Schober’s test", [
    { label: "Start", value: "Standing, feet shoulder-width apart." },
    { label: "Marks", value: "Line between the PSISs. Mark 10 cm above and 5 cm below." },
    { label: "Finish", value: "Trunk flexed to the limit." },
    { label: "Normal", value: "Excursion of more than 6 cm." },
  ]),
  card("c-lx-flex", "clinical", "Spinal ROM", "Lumbar flexion", [
    { label: "Start", value: "Standing, spine in neutral." },
    { label: "Finish", value: "Lumbar spine flexed, fingers on the anterior thigh or leg." },
    { label: "Measurement", value: "Middle-finger tip to floor." },
    { label: "Trick movement", value: "Knee flexion." },
  ]),
  card("c-girth", "clinical", "Limb measures", "Limb and joint girth", [
    { label: "Principles", value: "Check the tape is not stretched. Muscle relaxed. Tape straight. Measure three times and average. Compare sides." },
    { label: "Thigh", value: "Half-lying, knees extended. Mark 15, 20 and 25 cm above the distal tibial tuberosity." },
    { label: "Calf", value: "Mark 5, 10 and possibly 15 cm below the distal tibial tuberosity." },
    { label: "Joint girth", value: "Identify and mark the joint line. Measure three times. Document the joint position." },
  ]),
  card("c-leglength", "clinical", "Limb measures", "Lower limb length", [
    { label: "True length", value: "ASIS to medial malleolus (b–d)." },
    { label: "Apparent length", value: "Xiphisternum to medial malleolus (a–d), with limbs parallel." },
    { label: "Site of shortening", value: "Greater trochanter to medial malleolus (c–d). If equal, shortening is above the trochanter, as after #NOF." },
    { label: "Position", value: "Supine on a firm surface. Set the pelvis square, or match abduction/adduction on both sides." },
  ]),
  card("c-chest", "clinical", "Respiratory", "Chest expansion", [
    { label: "Apical", value: "Tape around the chest in line with the axilla. Measure full expiration then full inspiration. Repeat three times." },
    { label: "Basal", value: "Tape in line with the xiphoid process. Same three-trial method." },
    { label: "Precautions", value: "Acute respiratory condition, unstable cardiac problems, thoracic trauma." },
  ]),
  card("c-rom-contra", "clinical", "Safety", "ROM contraindications", [
    { label: "Do not assess ROM if", value: "Unhealed fracture, dislocation, ectopic ossification, myositis ossificans, joint infection or inflammation, uncontrolled pain, haemophilia, recent soft-tissue injury, bony ankylosis, fragile bone, cancer, haematoma, or after prolonged immobilisation." },
    { label: "Reliability", value: "Same clinician, three measures, average recorded. Compare the other side where appropriate." },
  ]),
  card("c-mlt-contra", "clinical", "Safety", "Muscle length contraindications", [
    { label: "Do not test if", value: "Bony limit to movement, recent fracture, acute inflammation or trauma, acute pain with movement, unable to consent, or shortened tissues are compensatory for neural mechanosensitivity." },
    { label: "Principles", value: "Fix one attachment, lengthen slowly to avoid a spindle twitch, and assess quality, range, end feel and symptoms." },
  ]),
];

const ligaments: Flashcard[] = [
  card("lig-ilio", "ligaments", "Hip", "Iliofemoral ligament", [
    { label: "Origin", value: "Anterior inferior iliac spine." },
    { label: "Insertion", value: "Intertrochanteric line of the femur." },
    { label: "Limits", value: "Hip extension, adduction and lateral rotation." },
  ]),
  card("lig-pubo", "ligaments", "Hip", "Pubofemoral ligament", [
    { label: "Origin", value: "Iliopubic eminence and superior pubic ramus." },
    { label: "Insertion", value: "Lower part of the intertrochanteric line." },
    { label: "Limits", value: "Hip extension, abduction and lateral rotation." },
  ]),
  card("lig-ischio", "ligaments", "Hip", "Ischiofemoral ligament", [
    { label: "Origin", value: "Body of the ischium behind and below the acetabulum." },
    { label: "Insertion", value: "Superior neck and root of the greater trochanter." },
    { label: "Limits", value: "Hip extension, abduction and medial rotation." },
  ]),
  card("lig-teres", "ligaments", "Hip", "Ligamentum teres", [
    { label: "Origin", value: "Margins of the acetabular notch." },
    { label: "Insertion", value: "Fovea capitis on the femoral head." },
    { label: "Limits", value: "Taut in flexion and adduction." },
  ]),
  card("lig-acl", "ligaments", "Knee", "Anterior cruciate ligament", [
    { label: "Origin", value: "Anterolateral tibia, anterior to the tibial spines." },
    { label: "Insertion", value: "Posterior part of the medial surface of the lateral femoral condyle." },
    { label: "Limits", value: "Anterior translation of the tibia on the femur." },
  ]),
  card("lig-pcl", "ligaments", "Knee", "Posterior cruciate ligament", [
    { label: "Origin", value: "Posterior intercondylar area of the tibial plateau." },
    { label: "Insertion", value: "Lateral surface of the medial femoral condyle." },
    { label: "Limits", value: "Posterior translation of the tibia on the femur." },
  ]),
  card("lig-mcl", "ligaments", "Knee", "Medial collateral ligament", [
    { label: "Origin", value: "Medial condyle of the femur." },
    { label: "Insertion", value: "Medial condyle of the tibia." },
    { label: "Limits", value: "Valgus forces at the knee." },
  ]),
  card("lig-lcl", "ligaments", "Knee", "Lateral collateral ligament", [
    { label: "Origin", value: "Lateral epicondyle of the femur." },
    { label: "Insertion", value: "Lateral surface of the fibular head." },
    { label: "Limits", value: "Varus forces at the knee." },
  ]),
  card("lig-atfl", "ligaments", "Ankle", "Anterior talofibular ligament", [
    { label: "Origin", value: "Tip of the lateral malleolus." },
    { label: "Insertion", value: "Neck of the talus." },
    { label: "Limits", value: "Forward displacement of the foot. Most commonly injured in inversion sprain." },
  ]),
  card("lig-cfl", "ligaments", "Ankle", "Calcaneofibular ligament", [
    { label: "Origin", value: "Tip of the lateral malleolus." },
    { label: "Insertion", value: "Lateral surface of the calcaneus." },
    { label: "Limits", value: "Inversion and backward displacement of the foot." },
  ]),
  card("lig-ptfl", "ligaments", "Ankle", "Posterior talofibular ligament", [
    { label: "Origin", value: "Tip of the lateral malleolus." },
    { label: "Insertion", value: "Lateral tubercle of the posterior process of the talus." },
    { label: "Limits", value: "Backward displacement of the foot." },
  ]),
  card("lig-deltoid", "ligaments", "Ankle", "Deltoid ligament", [
    { label: "Origin", value: "Tip of the medial malleolus." },
    { label: "Insertion", value: "Talus, navicular and sustentaculum tali, depending on the band." },
    { label: "Limits", value: "Eversion and anterior or posterior displacement of the foot." },
  ]),
  card("lig-sghl", "ligaments", "Shoulder", "Superior glenohumeral ligament", [
    { label: "Origin", value: "Upper glenoid margin." },
    { label: "Insertion", value: "Lesser tubercle of the humerus." },
    { label: "Limits", value: "Under tension in lateral rotation." },
  ]),
  card("lig-ighl", "ligaments", "Shoulder", "Inferior glenohumeral ligament", [
    { label: "Origin", value: "Lower glenoid margin." },
    { label: "Insertion", value: "Anterior anatomical neck of the humerus." },
    { label: "Limits", value: "Under tension in lateral rotation and abduction. Key restraint against anterior dislocation." },
  ]),
  card("lig-cal", "ligaments", "Shoulder", "Coracoacromial ligament", [
    { label: "Origin", value: "Lateral border of the coracoid process." },
    { label: "Insertion", value: "Anterior aspect of the acromion." },
    { label: "Limits", value: "Upward migration of the humerus." },
  ]),
  card("lig-ucl", "ligaments", "Elbow", "Ulnar collateral ligament", [
    { label: "Origin", value: "Medial epicondyle of the humerus." },
    { label: "Insertion", value: "Medial coronoid and olecranon." },
    { label: "Limits", value: "Valgus forces at the elbow." },
  ]),
  card("lig-rcl", "ligaments", "Elbow", "Radial collateral ligament", [
    { label: "Origin", value: "Lateral epicondyle of the humerus." },
    { label: "Insertion", value: "Margins of the radial notch on the ulna." },
    { label: "Limits", value: "Varus forces at the elbow." },
  ]),
  card("lig-rcoll", "ligaments", "Wrist", "Radial collateral carpal ligament", [
    { label: "Origin", value: "Tip of the radial styloid." },
    { label: "Insertion", value: "Lateral side of the scaphoid." },
    { label: "Limits", value: "Ulnar deviation." },
  ]),
  card("lig-ucoll", "ligaments", "Wrist", "Ulnar collateral carpal ligament", [
    { label: "Origin", value: "Ulnar styloid process." },
    { label: "Insertion", value: "Pisiform and triquetral." },
    { label: "Limits", value: "Radial deviation." },
  ]),
  card("lig-all", "ligaments", "Spine", "Anterior longitudinal ligament", [
    { label: "Origin", value: "Anterior vertebral bodies from the atlas." },
    { label: "Insertion", value: "Sacrum." },
    { label: "Limits", value: "Extension." },
  ]),
  card("lig-pll", "ligaments", "Spine", "Posterior longitudinal ligament", [
    { label: "Origin", value: "Posterior vertebral bodies from C2." },
    { label: "Insertion", value: "Sacrum." },
    { label: "Limits", value: "Flexion." },
  ]),
  card("lig-flavum", "ligaments", "Spine", "Ligamentum flavum", [
    { label: "Origin", value: "Lamina above, C1 to L5." },
    { label: "Insertion", value: "Lamina below." },
    { label: "Limits", value: "Flexion." },
  ]),
  card("lig-transverse", "ligaments", "Upper cervical", "Transverse ligament of the atlas", [
    { label: "Origin", value: "Arches behind the dens, attaching to the medial side of each lateral mass of the atlas." },
    { label: "Insertion", value: "Opposite lateral mass of the atlas." },
    { label: "Limits", value: "Posterior translation of the dens." },
  ]),
  card("lig-alar", "ligaments", "Upper cervical", "Alar ligament", [
    { label: "Origin", value: "Apex of the dens." },
    { label: "Insertion", value: "Medial side of the occipital condyles." },
    { label: "Limits", value: "Posterior translation of the dens and side flexion." },
  ]),
  card("lig-radiate", "ligaments", "Thorax", "Radiate ligament of the rib head", [
    { label: "Origin", value: "Front of the head of the rib." },
    { label: "Insertion", value: "Vertebra above, disc, and vertebra below." },
    { label: "Limits", value: "Binds the rib head during respiration." },
  ]),
];

const anatomy: Flashcard[] = [
  card("an-asis", "anatomy", "Bony landmarks", "ASIS", [
    { label: "How to locate", value: "Follow the iliac crest forwards to the anterior bony prominence." },
    { label: "Shape", value: "Rounded anterior end of the iliac crest." },
    { label: "Why it matters", value: "Hip abduction goniometry axis; true leg length; sartorius origin." },
  ]),
  card("an-gt", "anatomy", "Bony landmarks", "Greater trochanter", [
    { label: "How to locate", value: "Palpate the lateral hip; it moves under the fingers with hip rotation." },
    { label: "Shape", value: "Large quadrilateral prominence on the proximal femur." },
    { label: "Why it matters", value: "Hip flexion/extension axis; abductor insertion; leg-length landmark." },
  ]),
  card("an-fibhead", "anatomy", "Bony landmarks", "Fibular head", [
    { label: "How to locate", value: "Follow the biceps femoris tendon to the lateral prominence below the knee joint line." },
    { label: "Shape", value: "Rounded lateral prominence of the proximal fibula." },
    { label: "Why it matters", value: "Common fibular nerve winds around the neck just below it." },
  ]),
  card("an-mm", "anatomy", "Bony landmarks", "Medial malleolus", [
    { label: "How to locate", value: "The medial bony prominence at the ankle." },
    { label: "Shape", value: "Distal tibial prominence, shorter than the lateral malleolus." },
    { label: "Why it matters", value: "Ankle joint line is 1 cm above its tip; true leg length ends here." },
  ]),
  card("an-5mt", "anatomy", "Bony landmarks", "Base of the 5th metatarsal", [
    { label: "How to locate", value: "Follow the lateral border of the foot proximally to the prominent tuberosity." },
    { label: "Shape", value: "Lateral bony prominence of the proximal 5th metatarsal." },
    { label: "Why it matters", value: "Fibularis brevis insertion; avulsion site in inversion injury." },
  ]),
  card("an-acromion", "anatomy", "Bony landmarks", "Acromion", [
    { label: "How to locate", value: "Follow the scapular spine laterally to the flattened bony shelf." },
    { label: "Shape", value: "Flat lateral projection of the scapular spine." },
    { label: "Why it matters", value: "Shoulder goniometry landmark; AC joint is about 1.5 cm medial to its lateral border." },
  ]),
  card("an-olecranon", "anatomy", "Bony landmarks", "Olecranon", [
    { label: "How to locate", value: "The point of the elbow." },
    { label: "Shape", value: "Proximal ulnar prominence." },
    { label: "Why it matters", value: "Axis for shoulder rotation goniometry; triceps insertion." },
  ]),
  card("an-radial-styloid", "anatomy", "Bony landmarks", "Radial styloid", [
    { label: "How to locate", value: "Lateral distal radius, just proximal to the anatomical snuffbox." },
    { label: "Shape", value: "Pointed distal radial process." },
    { label: "Why it matters", value: "Wrist joint line runs between the radial and ulnar styloids." },
  ]),
  card("an-jl-knee", "anatomy", "Joint lines", "Knee joint line", [
    { label: "How to locate", value: "Below the anterior margins of the femoral condyles and above the anterior margins of the tibial condyles." },
    { label: "Shape", value: "Can be felt anteriorly, medially and laterally." },
    { label: "Exam wording", value: "Identify the joint line, explain its shape, and relate it to the articular surfaces." },
  ]),
  card("an-jl-ankle", "anatomy", "Joint lines", "Ankle joint line", [
    { label: "How to locate", value: "Horizontal line 1 cm above the tip of the medial malleolus and 2 cm above the tip of the lateral malleolus, on the dorsal surface." },
    { label: "Shape", value: "Mortise around the talar dome." },
    { label: "Exam wording", value: "Name the articular surfaces: tibia, fibula and talus." },
  ]),
  card("an-jl-hip", "anatomy", "Joint lines", "Hip joint centre", [
    { label: "How to locate", value: "1 cm below the middle third of the inguinal ligament, from ASIS to pubic tubercle." },
    { label: "Shape", value: "Ball-and-socket; centre lies in a horizontal plane through the top of the greater trochanter." },
    { label: "Exam wording", value: "Relate the joint to the femoral head and acetabulum." },
  ]),
  card("an-jl-shoulder", "anatomy", "Joint lines", "Shoulder joint line", [
    { label: "How to locate", value: "Midpoint about 1 cm lateral to the coracoid process. A vertical line, slightly concave laterally, through this point." },
    { label: "Shape", value: "Glenoid and humeral head." },
    { label: "Exam wording", value: "Identify the line and the articular surfaces." },
  ]),
  card("an-jl-elbow", "anatomy", "Joint lines", "Elbow joint line", [
    { label: "How to locate", value: "Line 1 cm below the lateral epicondyle and 2 cm below the medial epicondyle. Also felt posteriorly between radial head and capitulum." },
    { label: "Shape", value: "Hinge between humerus, ulna and radius." },
    { label: "Exam wording", value: "Relate the line to the articular surfaces." },
  ]),
  card("an-jl-wrist", "anatomy", "Joint lines", "Wrist joint line", [
    { label: "How to locate", value: "Line between the radial and ulnar styloid processes, slightly concave." },
    { label: "Shape", value: "Ellipsoid radiocarpal joint." },
    { label: "Exam wording", value: "Name radius, articular disc, scaphoid, lunate and triquetral." },
  ]),
  card("an-sciatic", "anatomy", "Nerves", "Sciatic nerve", [
    { label: "Roots", value: "L4, L5, S1, S2, S3." },
    { label: "Course", value: "Leaves the pelvis through the greater sciatic foramen below piriformis, runs down the back of the thigh deep to biceps femoris, and divides above the popliteal fossa into tibial and common fibular nerves." },
    { label: "Surface marking", value: "From midway between ischial tuberosity and greater trochanter to two-thirds down the back of the thigh." },
    { label: "Supply", value: "Hamstrings and the hamstring part of adductor magnus. No cutaneous supply." },
  ]),
  card("an-tibial", "anatomy", "Nerves", "Tibial nerve", [
    { label: "Roots", value: "L4, L5, S1, S2, S3." },
    { label: "Course", value: "Through the popliteal fossa, under the soleal arch, between FDL and FHL, behind the medial malleolus, then into the plantar foot as medial and lateral plantar nerves." },
    { label: "Supply", value: "Gastrocnemius, soleus, plantaris, popliteus, tibialis posterior, FDL and FHL." },
  ]),
  card("an-deep-fib", "anatomy", "Nerves", "Deep fibular nerve", [
    { label: "Roots", value: "L4, L5, S1, S2." },
    { label: "Course", value: "From the common fibular nerve around the fibular neck into the anterior compartment, on the interosseous membrane, then onto the dorsum of the foot between EHL and EDL." },
    { label: "Supply", value: "Tibialis anterior, EDL, EHL and fibularis tertius. Sensory cleft between hallux and second toe." },
  ]),
  card("an-radial", "anatomy", "Nerves", "Radial nerve", [
    { label: "Roots", value: "C5, C6, C7, C8 (T1)." },
    { label: "Course", value: "Posterior cord, lower triangular space, spiral groove, then between brachialis and brachioradialis. Divides in front of the lateral epicondyle into superficial and posterior interosseous branches." },
    { label: "Supply", value: "Triceps, anconeus, brachioradialis, ECRL and lateral brachialis." },
  ]),
  card("an-median", "anatomy", "Nerves", "Median nerve", [
    { label: "Roots", value: "Lateral cord C5–C7 and medial cord C8–T1." },
    { label: "Course", value: "Descends with the brachial artery, crosses the cubital fossa, passes between the heads of pronator teres, then through the carpal tunnel." },
    { label: "Supply", value: "Pronator teres, FCR, palmaris longus, FDS; thenar muscles via the lateral branch." },
  ]),
  card("an-ulnar", "anatomy", "Nerves", "Ulnar nerve", [
    { label: "Roots", value: "(C7), C8, T1." },
    { label: "Course", value: "Medial arm, behind the medial epicondyle in the ulnar groove, between the heads of FCU, then anterior to the flexor retinaculum lateral to the pisiform." },
    { label: "Supply", value: "FCU and medial FDP; most intrinsic hand muscles via the deep branch." },
  ]),
  card("an-heart", "anatomy", "Heart and lungs", "Heart surface markings", [
    { label: "Upper limit", value: "Lower border of the left 2nd costal cartilage, 3 cm left of midline; upper border of the right 3rd costal cartilage, 3 cm right of midline." },
    { label: "Lower limit", value: "Lower border of the right 6th costal cartilage, 3 cm right of midline; 5th left intercostal space, 9 cm left of midline." },
    { label: "Apex beat", value: "5th left intercostal space, 9 cm left of the midline." },
    { label: "Landmark", value: "Find the sternal angle to identify the 2nd rib. Join the points for the outline of the heart." },
  ]),
  card("an-lung-r", "anatomy", "Heart and lungs", "Right lung markings", [
    { label: "Apex", value: "2.5 cm above the medial end of the right clavicle." },
    { label: "Anterior border", value: "Runs downwards and medially to the 6th or 7th chondro-sternal junction." },
    { label: "Horizontal fissure", value: "From the costal cartilage of the 4th rib, crosses the 5th rib at the mid-axillary line to join the oblique fissure." },
    { label: "Oblique fissure", value: "From T4 posterior, moves down and lateral, crosses the 5th intercostal space at the mid-axillary line and continues along the contour of the 6th rib." },
    { label: "Inferior border", value: "6th or 7th chondro-sternal junction, 8th rib mid-axillary, 10th rib in line with the inferior angle of the scapula, then about 1.75 cm lateral to the spinous process of T10." },
  ]),
  card("an-lung-l", "anatomy", "Heart and lungs", "Left lung markings", [
    { label: "Apex", value: "2.5 cm above the medial end of the left clavicle." },
    { label: "Anterior border", value: "Down to the 4th chondro-sternal junction, laterally 2.5 cm along the 4th costal cartilage, then down to the 6th costal cartilage." },
    { label: "Oblique fissure", value: "From T4 posterior, moves down and lateral, crosses the 5th intercostal space at the mid-axillary line and continues along the contour of the 6th rib." },
    { label: "Inferior border", value: "From the 6th costal cartilage to the 8th rib mid-axillary, then the 10th rib and T10. Slightly lower than the right." },
  ]),
  card("an-glut-med", "anatomy", "Muscle palpation", "Gluteus medius", [
    { label: "How to palpate", value: "Between the iliac crest and greater trochanter. Ask the patient to stand on the opposite leg and walk forwards." },
    { label: "Action", value: "Hip abduction and medial rotation." },
    { label: "Nerve", value: "Superior gluteal nerve." },
  ]),
  card("an-ta", "anatomy", "Muscle palpation", "Tibialis anterior", [
    { label: "How to palpate", value: "Belly and tendon on resisted dorsiflexion, anteromedial ankle. It is the most medial tendon." },
    { label: "Action", value: "Dorsiflexion and inversion." },
    { label: "Nerve", value: "Deep fibular nerve." },
  ]),
  card("an-biceps", "anatomy", "Muscle palpation", "Biceps brachii", [
    { label: "How to palpate", value: "Elbow flexed and forearm pronated: feel the belly on the front of the arm. Long-head tendon lies between the tubercles." },
    { label: "Action", value: "Elbow flexion and forearm supination; long head assists shoulder flexion." },
    { label: "Nerve", value: "Musculocutaneous nerve." },
  ]),
  card("an-glossary-hallux", "anatomy", "Glossary", "Hallux and pollex", [
    { label: "Hallux", value: "Great toe." },
    { label: "Pollex", value: "Thumb." },
    { label: "Olecranon", value: "Point of the elbow." },
    { label: "Trochlea", value: "A pulley, as on the humerus." },
  ]),
  card("an-glossary-fossa", "anatomy", "Glossary", "Fossa, foramen, tubercle", [
    { label: "Fossa", value: "Shallow depression, e.g. olecranon fossa." },
    { label: "Foramen", value: "Opening, e.g. obturator foramen." },
    { label: "Tubercle", value: "Small rounded projection, e.g. tibial tubercle." },
    { label: "Epicondyle", value: "Above a condyle, e.g. lateral epicondyle of the femur." },
  ]),
];

export const flashcards: Flashcard[] = [...gonio, ...mlt, ...clinical, ...ligaments, ...anatomy];

export const CARD_CATEGORIES: { id: CardCategory | "all"; title: string }[] = [
  { id: "all", title: "All cards" },
  { id: "goniometry", title: "Goniometry" },
  { id: "muscle-length", title: "Muscle length" },
  { id: "clinical", title: "Clinical measures" },
  { id: "ligaments", title: "Ligaments" },
  { id: "anatomy", title: "Palpation & anatomy" },
];

export function cardsInCategory(category: string | null): Flashcard[] {
  if (!category || category === "all") return flashcards;
  if (category === "anatomy") {
    return flashcards.filter((item) => item.category === "anatomy" || item.category === "ligaments");
  }
  return flashcards.filter((item) => item.category === category);
}
