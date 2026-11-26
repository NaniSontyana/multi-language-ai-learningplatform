// AP State Board Bilingual Offline Syllabus Knowledge Base
// Classes 6 to 10 - Mathematics, Physical Science, Biological Science

export interface OfflineConcept {
  id: string;
  topic: string;
  topicTelugu: string;
  classGrade: number;
  subject: 'Mathematics' | 'Physical Science' | 'Biological Science' | 'General Science';
  subjectTelugu: string;
  source: string;
  keywords: string[];
  explanationEn: string;
  explanationTe: string;
  formula?: string;
  unit?: string;
  exampleEn?: string;
  exampleTe?: string;
}

export const OFFLINE_KNOWLEDGE_BASE: OfflineConcept[] = [
  // -------------------------------------------------------------
  // CLASS 8 & 9: FORCE AND PRESSURE
  // -------------------------------------------------------------
  {
    id: 'force_definition',
    topic: 'Force',
    topicTelugu: 'బలం',
    classGrade: 8,
    subject: 'Physical Science',
    subjectTelugu: 'భౌతిక రసాయన శాస్త్రం',
    source: 'AP State Board Class 8 Physical Science - Chapter 11 (Force & Pressure)',
    keywords: ['force', 'push', 'pull', 'definition of force', 'unit of force', 'బలం', 'నెట్టడం', 'లాగడం', 'బల ప్రమాణం'],
    formula: 'F = m × a (Force = mass × acceleration)',
    unit: 'Newton (N)',
    exampleEn: 'Pushing a stalled car, kicking a football, pulling a drawer open.',
    exampleTe: 'ఆగిపోయిన కారును నెట్టడం, ఫుట్‌బాల్‌ను తన్నడం, డ్రాయర్‌ను లాగడం.',
    explanationEn: `### What is Force?
A **push or a pull** acting upon an object as a result of its interaction with another object is called a **Force**. Force is a vector quantity having both magnitude and direction.

#### Effects of Force:
1. Can change the state of rest or motion of an object.
2. Can change the speed of a moving object.
3. Can change the direction of motion.
4. Can alter the shape or size of an object.

#### Types of Force:
- **Contact Forces:** Muscular Force, Frictional Force, Normal Force, Tension.
- **Non-Contact Forces:** Gravitational Force, Electrostatic Force, Magnetic Force.`,
    explanationTe: `### బలం అంటే ఏమిటి?
వస్తువును **నెట్టడం లేదా లాగడాన్ని** బలం (Force) అంటారు. బలము పరిమాణం మరియు దిశ రెండూ కలిగిన సదిశ రాశి.

#### బలం వల్ల కలిగే ఫలితాలు:
1. నిశ్చల స్థితిలో ఉన్న వస్తువును కదిలిస్తుంది లేదా చలనంలో ఉన్న వస్తువును ఆపుతుంది.
2. వస్తువు వేగాన్ని మారుస్తుంది.
3. వస్తువు కదిలే దిశను మారుస్తుంది.
4. వస్తువు ఆకారాన్ని లేదా పరిమాణాన్ని మారుస్తుంది.

#### బలాల రకాలు:
- **స్పర్శ బలాలు:** కండర బలం, ఘర్షణ బలం, అభిలంబ బలం.
- **క్షేత్ర బలాలు (స్పర్శలేని బలాలు):** గురుత్వాకర్షణ బలం, అయస్కాంత బలం, స్థిర విద్యుత్ బలం.`
  },
  {
    id: 'pressure_definition',
    topic: 'Pressure',
    topicTelugu: 'పీడనం',
    classGrade: 8,
    subject: 'Physical Science',
    subjectTelugu: 'భౌతిక రసాయన శాస్త్రం',
    source: 'AP State Board Class 8 Physical Science - Chapter 11 (Force & Pressure)',
    keywords: ['pressure', 'formula for pressure', 'unit of pressure', 'pascal', 'knife', 'camel', 'పీడనం', 'పీడన సూత్రం', 'పాస్కల్', 'పీడన ప్రమాణం'],
    formula: 'Pressure (P) = Force (F) / Area (A)',
    unit: 'Pascal (Pa) or N/m²',
    exampleEn: 'A sharp knife cuts easily due to smaller contact area, creating higher pressure. Camels walk on sand easily due to wide feet with larger area.',
    exampleTe: 'పదునైన కత్తికి వైశాల్యం తక్కువగా ఉండి ఎక్కువ పీడనం వల్ల కూరగాయలు సులభంగా కోస్తుంది. ఒంటెల వెడల్పాటి పాదాలు ఇసుకపై పీడనాన్ని తగ్గిస్తాయి.',
    explanationEn: `### What is Pressure?
**Pressure** is defined as the physical force exerted perpendicular per unit surface area of an object.

- **Formula:** $P = \\frac{F}{A}$
- **SI Unit:** **Pascal (Pa)**, where $1\\text{ Pa} = 1\\text{ N/m}^2$.

#### Key Principles:
- If Area decreases, Pressure **increases** for the same force (e.g., sharp needle, nail tip, knife edge).
- If Area increases, Pressure **decreases** (e.g., wide shoulder straps of bags, broad tractor tires).`,
    explanationTe: `### పీడనం అంటే ఏమిటి?
ప్రమాణ వైశాల్యం గల తలంపై లంబంగా పనిచేసే బలాన్ని **పీడనం (Pressure)** అంటారు.

- **సూత్రం:** పీడనం (P) = బలం (F) / వైశాల్యం (A)
- **SI ప్రమాణం:** **పాస్కల్ (Pa)** లేదా న్యూటన్/మీటర్² (N/m²).

#### ముఖ్య అంశాలు:
- తల వైశాల్యం తగ్గేకొద్దీ పీడనం **పెరుగుతుంది** (ఉదాహరణ: పదునైన సూది, కత్తి అంచు).
- తల వైశాల్యం పెరిగేకొద్దీ పీడనం **తగ్గుతుంది** (ఉదాహరణ: బ్యాగులకు ఉండే వెడల్పాటి పట్టీలు, ట్రాక్టర్ పెద్ద చక్రాలు).`
  },
  {
    id: 'friction_definition',
    topic: 'Friction',
    topicTelugu: 'ఘర్షణ',
    classGrade: 8,
    subject: 'Physical Science',
    subjectTelugu: 'భౌతిక రసాయన శాస్త్రం',
    source: 'AP State Board Class 8 Physical Science - Chapter 12 (Friction)',
    keywords: ['friction', 'types of friction', 'reduce friction', 'lubricant', 'ఘర్షణ', 'ఘర్షణ రకాలు', 'ఘర్షణ తగ్గించడం', 'లూబ్రికెంట్లు'],
    formula: 'F_friction = μ × N',
    unit: 'Newton (N)',
    exampleEn: 'Writing with a pen, walking without slipping, applying vehicle brakes.',
    exampleTe: 'పెన్నుతో కాగితంపై రాయడం, జారకుండా నడవడం, వాహనాల బ్రేకులు పనిచేయడం.',
    explanationEn: `### What is Friction?
**Friction** is the opposing force that comes into play whenever two surfaces in contact move or tend to move across each other.

#### Types of Friction:
1. **Static Friction:** Opposes the start of motion between stationary surfaces. (Strongest)
2. **Sliding Friction:** Acts when an object slides over another surface.
3. **Rolling Friction:** Acts when an object rolls over a surface. (Weakest: Rolling < Sliding < Static)

#### Methods to Reduce Friction:
- Using lubricants (oil, grease).
- Using ball bearings in machines.
- Streamlining body shapes in airplanes and boats.`,
    explanationTe: `### ఘర్షణ అంటే ఏమిటి?
స్పర్శలో ఉన్న రెండు తలాల సాపేక్ష చలనాన్ని వ్యతిరేకించే బలాన్ని **ఘర్షణ (Friction)** అంటారు.

#### ఘర్షణ రకాలు:
1. **స్థితిక ఘర్షణ (Static Friction):** నిశ్చల స్థితిలో ఉన్న వస్తువు కదలడానికి ప్రయత్నించినప్పుడు ఏర్పడేది (అత్యధికం).
2. **జారుడు ఘర్షణ (Sliding Friction):** ఒక తలంపై మరొకటి జారుతున్నప్పుడు ఏర్పడేది.
3. **దొర్లుడు ఘర్షణ (Rolling Friction):** చక్రాలు లేదా గుండ్రని వస్తువులు దొర్లుతున్నప్పుడు ఏర్పడేది (అత్యల్పం).

#### ఘర్షణను తగ్గించే పద్ధతులు:
- లూబ్రికెంట్లు (నూనె, గ్రీజు) వాడడం.
- బాల్ బేరింగ్స్ ఉపయోగించడం.
- విమానాలు మరియు కార్లకు ఏరోడైనమిక్ క్రమబద్ధ ఆకారాన్ని ఇవ్వడం.`
  },

  // -------------------------------------------------------------
  // CLASS 9: NEWTON'S LAWS OF MOTION
  // -------------------------------------------------------------
  {
    id: 'newton_laws',
    topic: 'Newton Laws of Motion',
    topicTelugu: 'న్యూటన్ చలన నియమాలు',
    classGrade: 9,
    subject: 'Physical Science',
    subjectTelugu: 'భౌతిక రసాయన శాస్త్రం',
    source: 'AP State Board Class 9 Physical Science - Chapter 2 (Laws of Motion)',
    keywords: ['newton', 'newton laws', 'laws of motion', 'inertia', 'f=ma', 'action reaction', 'momentum', 'న్యూటన్', 'చలన నియమాలు', 'జడత్వం', 'ద్రవ్యవేగం'],
    formula: 'First: Inertia | Second: F = ma | Third: F_AB = -F_BA',
    unit: 'Force: Newton (N), Momentum: kg·m/s',
    exampleEn: 'Recoil of gun, passenger leaning forward when bus stops, rocket launch.',
    exampleTe: 'బస్సు సడెన్‌గా ఆగినప్పుడు ముందుకు వంగడం, తుపాకీ కాల్చినప్పుడు వెనక్కి నెట్టడం, రాకెట్ ప్రయోగం.',
    explanationEn: `### Newton's Three Laws of Motion:

#### 1. First Law (Law of Inertia):
An object remains at rest or in uniform motion in a straight line unless acted upon by a net external unbalanced force.
- **Inertia:** The inherent property of a body to resist changes in its state of rest or motion.

#### 2. Second Law (Momentum & Force):
The rate of change of momentum of a body is directly proportional to the applied unbalanced force and takes place in the direction of the force.
- **Formula:** **F = m × a** (Force = mass × acceleration)
- Momentum: **p = m × v**

#### 3. Third Law (Action and Reaction):
To every action, there is an **equal and opposite reaction**.
- Examples: Rocket propulsion, walking on the ground, swimming.`,
    explanationTe: `### న్యూటన్ మూడు చలన నియమాలు:

#### 1. ప్రథమ చలన నియమం (జడత్వ నియమం):
బాహ్య బలం పనిచేయనంత వరకు ఏ వస్తువైనా తన నిశ్చల స్థితిలో లేదా సరళరేఖ మార్గంలోని సమచలనంలో ఉంటుంది.
- **జడత్వం:** వస్తువు తన స్థితిలో మార్పును వ్యతిరేకించే సహజ లక్షణం.

#### 2. ద్వితీయ చలన నియమం:
వస్తువు ద్రవ్యవేగంలోని మార్పు రేటు, దానిపై ప్రయోగించిన బలానికి అనులోమానుపాతంలో ఉంటుంది మరియు బలం దిశలోనే జరుగుతుంది.
- **సూత్రం:** **F = m × a** (బలం = ద్రవ్యరాశి × త్వరణం)
- ద్రవ్యవేగం: **p = m × v**

#### 3. తృతీయ చలన నియమం:
ప్రతి చర్యకు సమానమైన మరియు వ్యతిరేకమైన ప్రతిచర్య ఉంటుంది.
- ఉదాహరణలు: రాకెట్ నింగిలోకి దూసుకెళ్లడం, ఈత కొట్టడం, తుపాకీ రీకాయిల్.`
  },

  // -------------------------------------------------------------
  // CLASS 10: ELECTRIC CURRENT AND OHM'S LAW
  // -------------------------------------------------------------
  {
    id: 'electric_current_ohm',
    topic: 'Electric Current and Ohm Law',
    topicTelugu: 'విద్యుత్ ప్రవాహం మరియు ఓమ్ నియమం',
    classGrade: 10,
    subject: 'Physical Science',
    subjectTelugu: 'భౌతిక రసాయన శాస్త్రం',
    source: 'AP State Board Class 10 (SSC) Physical Science - Chapter 9 (Electric Current)',
    keywords: ['electric current', 'ohm law', 'resistance', 'voltage', 'potential difference', 'ampere', 'volt', 'ohm', 'విద్యుత్ ప్రవాహం', 'ఓమ్ నియమం', 'నిరోధం', 'వోల్టేజ్', 'ఆంపియర్'],
    formula: 'V = I × R | I = Q / t | Series: R = R1+R2 | Parallel: 1/R = 1/R1+1/R2',
    unit: 'Current: Ampere (A), Potential: Volt (V), Resistance: Ohm (Ω)',
    exampleEn: 'Domestic household appliances connected in parallel so each receives full 230V.',
    exampleTe: 'ఇళ్లలోని విద్యుత్ ఉపకరణాలను సమాంతరంగా సంధానం చేస్తారు, తద్వారా ప్రతిదానికీ 230V అందుతుంది.',
    explanationEn: `### Electric Current and Ohm's Law:

#### 1. Electric Current (I):
The rate of flow of electric charges through a conductor cross-section.
- **Formula:** $I = \\frac{Q}{t}$ (Charge / Time)
- **SI Unit:** **Ampere (A)**

#### 2. Potential Difference (V):
Work done to move a unit positive charge from one point to another.
- **Formula:** $V = \\frac{W}{Q}$ (Work / Charge)
- **SI Unit:** **Volt (V)**

#### 3. Ohm's Law:
At constant temperature, the electric current passing through a metallic conductor is directly proportional to the potential difference across its terminals.
- **Formula:** **V = I × R** (where R is Resistance)
- **SI Unit of Resistance:** **Ohm (Ω)**

#### Resistor Connections:
- **Series:** $R_{\\text{eq}} = R_1 + R_2 + R_3$ (Current is same, Voltage divides)
- **Parallel:** $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$ (Voltage is same, Current divides)`,
    explanationTe: `### విద్యుత్ ప్రవాహం మరియు ఓమ్ నియమం:

#### 1. విద్యుత్ ప్రవాహం (I):
ఏదైనా వాహకం యొక్క మధ్యచ్ఛేదం గుండా ప్రమాణ కాలంలో ప్రవహించే ఆవేశాల పరిమాణం.
- **సూత్రం:** $I = \\frac{Q}{t}$ (ఆవేశం / కాలం)
- **SI ప్రమాణం:** **ఆంపియర్ (A)**

#### 2. పొటెన్షియల్ భేదం (V):
ఏకాంక ధనావేశాన్ని ఒక బిందువు నుండి మరొక బిందువుకు తరలించడానికి జరిగిన పని.
- **సూత్రం:** $V = \\frac{W}{Q}$
- **SI ప్రమాణం:** **వోల్ట్ (V)**

#### 3. ఓమ్ నియమం (Ohm's Law):
స్థిర ఉష్ణోగ్రత వద్ద ఒక లోహ వాహకం గుండా ప్రవహించే విద్యుత్ ప్రవాహం (I), దాని రెండు చివర్ల మధ్య గల పొటెన్షియల్ భేదానికి (V) అనులోమానుపాతంలో ఉంటుంది.
- **సూత్రం:** **V = I × R** (ఇక్కడ R అనేది నిరోధం)
- **నిరోధ ప్రమాణం:** **ఓమ్ (Ω)**

#### నిరోధాల సంధానం:
- **శ్రేణి సంధానం:** $R = R_1 + R_2 + R_3$ (విద్యుత్ సమానం)
- **సమాంతర సంధానం:** $\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$ (వోల్టేజ్ సమానం)`
  },

  // -------------------------------------------------------------
  // CLASS 10: TRIGONOMETRY
  // -------------------------------------------------------------
  {
    id: 'trigonometry_basics',
    topic: 'Introduction to Trigonometry',
    topicTelugu: 'త్రికోణమితి పరిచయం',
    classGrade: 10,
    subject: 'Mathematics',
    subjectTelugu: 'గణిత శాస్త్రం',
    source: 'AP State Board Class 10 (SSC) Mathematics - Chapter 11 (Trigonometry)',
    keywords: ['trigonometry', 'sin', 'cos', 'tan', 'cosec', 'sec', 'cot', 'trigonometric ratios', 'identities', 'త్రికోణమితి', 'సైన్', 'కాస్', 'టాన్', 'సర్వసమీకరణాలు'],
    formula: 'sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ',
    exampleEn: 'Calculating heights of towers and mountains using angle of elevation.',
    exampleTe: 'ఉన్నత కోణం సహాయంతో టవర్లు మరియు కొండల ఎత్తులను కొలవడం.',
    explanationEn: `### Trigonometric Ratios (Right-Angled Triangle with acute angle θ):

1. **$\\sin \\theta$** = Opposite Side / Hypotenuse
2. **$\\cos \\theta$** = Adjacent Side / Hypotenuse
3. **$\\tan \\theta$** = Opposite Side / Adjacent Side = $\\frac{\\sin \\theta}{\\cos \\theta}$
4. **$\\text{cosec } \\theta$** = $\\frac{1}{\\sin \\theta}$ = Hypotenuse / Opposite Side
5. **$\\sec \\theta$** = $\\frac{1}{\\cos \\theta}$ = Hypotenuse / Adjacent Side
6. **$\\cot \\theta$** = $\\frac{1}{\\tan \\theta}$ = Adjacent Side / Opposite Side

#### Fundamental Trigonometric Identities:
1. **$\\sin^2\\theta + \\cos^2\\theta = 1$**
2. **$1 + \\tan^2\\theta = \\sec^2\\theta$** (or $\\sec^2\\theta - \\tan^2\\theta = 1$)
3. **$1 + \\cot^2\\theta = \\text{cosec}^2\\theta$** (or $\\text{cosec}^2\\theta - \\cot^2\\theta = 1$)

#### Standard Values:
- $\\sin 0^\\circ = 0, \\sin 30^\\circ = 1/2, \\sin 45^\\circ = 1/\\sqrt{2}, \\sin 60^\\circ = \\sqrt{3}/2, \\sin 90^\\circ = 1$
- $\\tan 45^\\circ = 1$`,
    explanationTe: `### త్రికోణమితి నిష్పత్తులు (లంబకోణ త్రిభుజం, అల్పకోణం θ):

1. **$\\sin \\theta$** = ఎదుటి భుజం / కర్ణం
2. **$\\cos \\theta$** = ఆసన్న భుజం / కర్ణం
3. **$\\tan \\theta$** = ఎదుటి భుజం / ఆసన్న భుజం = $\\frac{\\sin \\theta}{\\cos \\theta}$
4. **$\\text{cosec } \\theta$** = $\\frac{1}{\\sin \\theta}$ = కర్ణం / ఎదుటి భుజం
5. **$\\sec \\theta$** = $\\frac{1}{\\cos \\theta}$ = కర్ణం / ఆసన్న భుజం
6. **$\\cot \\theta$** = $\\frac{1}{\\tan \\theta}$ = ఆసన్న భుజం / ఎదుటి భుజం

#### ప్రాథమిక త్రికోణమితి సర్వసమీకరణాలు:
1. **$\\sin^2\\theta + \\cos^2\\theta = 1$**
2. **$1 + \\tan^2\\theta = \\sec^2\\theta$** (లేదా $\\sec^2\\theta - \\tan^2\\theta = 1$)
3. **$1 + \\cot^2\\theta = \\text{cosec}^2\\theta$** (లేదా $\\text{cosec}^2\\theta - \\cot^2\\theta = 1$)

#### ప్రామాణిక కోణాల విలువలు:
- $\\sin 0^\\circ = 0, \\sin 30^\\circ = 1/2, \\sin 45^\\circ = 1/\\sqrt{2}, \\sin 60^\\circ = \\sqrt{3}/2, \\sin 90^\\circ = 1$
- $\\tan 45^\\circ = 1$`
  },

  // -------------------------------------------------------------
  // CLASS 8 & 10: BIOLOGY - NUTRITION & PHOTOSYNTHESIS
  // -------------------------------------------------------------
  {
    id: 'photosynthesis_nutrition',
    topic: 'Photosynthesis and Plant Nutrition',
    topicTelugu: 'కిరణజన్య సంయోగక్రియ మరియు పోషణ',
    classGrade: 10,
    subject: 'Biological Science',
    subjectTelugu: 'జీవ శాస్త్రం',
    source: 'AP State Board Class 10 Biological Science - Chapter 1 (Nutrition)',
    keywords: ['photosynthesis', 'nutrition', 'autotrophic', 'chlorophyll', 'stomata', 'glucose', 'oxygen', 'కిరణజన్య సంయోగక్రియ', 'హరితరేణువు', 'పత్రరంధ్రాలు', 'గ్లూకోజ్', 'ఆక్సిజన్'],
    formula: '6CO₂ + 12H₂O ──(Light & Chlorophyll)──► C₆H₁₂O₆ + 6H₂O + 6O₂',
    exampleEn: 'Green leaves producing starch during daylight, absorbing CO2 and releasing O2.',
    exampleTe: 'పగటి వేళల్లో ఆకుపచ్చని ఆకులు కార్బన్ డై ఆక్సైడ్‌ను గ్రహించి గ్లూకోజ్ మరియు ఆక్సిజన్‌ను విడుదల చేయడం.',
    explanationEn: `### What is Photosynthesis?
**Photosynthesis** is the fundamental biochemical process by which autotrophic plants synthesize organic food (carbohydrates like glucose) from carbon dioxide and water using sunlight energy trapped by chlorophyll pigments.

#### Chemical Equation:
$$6\\text{CO}_2 + 12\\text{H}_2\\text{O} \\xrightarrow[\\text{Chlorophyll}]{\\text{Light}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{H}_2\\text{O} + 6\\text{O}_2\\uparrow$$

#### Essential Factors:
1. **Light:** Radiant energy from the Sun.
2. **Chlorophyll:** Green pigment located inside chloroplast thylakoids.
3. **Carbon Dioxide ($CO_2$):** Absorbed from the atmosphere through **stomata**.
4. **Water ($H_2O$):** Absorbed from soil by roots through xylem vessels.

#### By-product:
- **Oxygen ($O_2$)** is released into the atmosphere as an essential life-supporting by-product.`,
    explanationTe: `### కిరణజన్య సంయోగక్రియ అంటే ఏమిటి?
ఆకుపచ్చని మొక్కలు సూర్యకాంతి మరియు క్లోరోఫిల్ (హరితరేణువు) సమక్షంలో కార్బన్ డై ఆక్సైడ్ ($CO_2$) మరియు నీటిని ($H_2O$) ఉపయోగించి పిండి పదార్థాలను (గ్లూకోజ్) తయారుచేసుకునే ప్రక్రియను **కిరణజన్య సంయోగక్రియ (Photosynthesis)** అంటారు.

#### రసాయన సమీకరణం:
$$6\\text{CO}_2 + 12\\text{H}_2\\text{O} \\xrightarrow[\\text{క్లోరోఫిల్}]{\\text{సూర్యకాంతి}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{H}_2\\text{O} + 6\\text{O}_2\\uparrow$$

#### అవసరమైన కారకాలు:
1. **సూర్యకాంతి:** శక్తి మూలం.
2. **క్లోరోఫిల్ (పత్రహరితం):** ఆకుపచ్చని వర్ణద్రవ్యం.
3. **కార్బన్ డై ఆక్సైడ్ ($CO_2$):** పత్రరంధ్రాల ద్వారా వాతావరణం నుండి గ్రహింపబడుతుంది.
4. **నీరు ($H_2O$):** వేర్ల ద్వారా నేల నుండి పీల్చుకోబడుతుంది.

#### ఉప ఉత్పత్తి:
- ప్రాణవాయువు అయిన **ఆక్సిజన్ ($O_2$)** వాతావరణంలోకి విడుదలవుతుంది.`
  },

  // -------------------------------------------------------------
  // CLASS 8: MICROORGANISMS
  // -------------------------------------------------------------
  {
    id: 'microorganisms_friend_foe',
    topic: 'Microorganisms: Friend and Foe',
    topicTelugu: 'సూక్ష్మజీవులు: మిత్రులు మరియు శత్రువులు',
    classGrade: 8,
    subject: 'Biological Science',
    subjectTelugu: 'జీవ శాస్త్రం',
    source: 'AP State Board Class 8 Biological Science - Chapter 2 (Microorganisms)',
    keywords: ['microorganism', 'bacteria', 'fungi', 'virus', 'lactobacillus', 'penicillin', 'pathogen', 'malaria', 'సూక్ష్మజీవులు', 'బాక్టీరియా', 'వైరస్', 'లాక్టోబాసిల్లస్', 'పెన్సిలిన్', 'మలేరియా'],
    exampleEn: 'Lactobacillus turns milk to curd; Yeast ferments bread dough; Anopheles mosquito transmits malaria.',
    exampleTe: 'లాక్టోబాసిల్లస్ పాలను పెరుగుగా మారుస్తుంది; ఈస్ట్ పిండిని పులియబెడుతుంది; ఆడ అనాఫిలిస్ దోమ మలేరియాను వ్యాపింపజేస్తుంది.',
    explanationEn: `### Microorganisms: Overview
Microorganisms are microscopic single-celled or multi-celled organisms that cannot be seen with the naked human eye.

#### Four Major Groups:
1. **Bacteria:** Single-celled prokaryotes (e.g., *Lactobacillus*, *Rhizobium*).
2. **Fungi:** Multicellular or unicellular saprophytes (e.g., Yeast, Bread Mold, *Penicillium*).
3. **Protozoa:** Unicellular eukaryotes (e.g., *Amoeba*, *Paramecium*, *Plasmodium*).
4. **Algae:** Photosynthetic aquatic organisms (e.g., *Spirogyra*, *Chlamydomonas*).
- **Viruses:** Borderline living beings that only reproduce inside host cells.

#### Friendly Uses:
- *Lactobacillus* converts milk into curd.
- *Yeast* produces alcohol and aerates bakery dough via fermentation.
- *Penicillin* (first antibiotic) discovered by Alexander Fleming from *Penicillium notatum*.
- *Rhizobium* fixes atmospheric nitrogen in legume root nodules.

#### Harmful Effects (Pathogens):
- Female *Anopheles* mosquito carries *Plasmodium* causing Malaria.
- Female *Aedes* mosquito carries Dengue virus.`,
    explanationTe: `### సూక్ష్మజీవులు: సమగ్ర వివరణ
మానవ కంటికి నేరుగా కనిపించక కేవలం మైక్రోస్కోప్ ద్వారా మాత్రమే కనిపించే జీవులను **సూక్ష్మజీవులు (Microorganisms)** అంటారు.

#### నాలుగు ప్రధాన వర్గాలు:
1. **బాక్టీరియా (Bacteria):** ఏకకణ కేంద్రకపూర్వ జీవులు (ఉదా: లాక్టోబాసిల్లస్, రైజోబియం).
2. **శిలీంధ్రాలు (Fungi):** ఉదా: ఈస్ట్, బ్రెడ్ మోల్డ్, పెన్సిలియం.
3. **ప్రోటోజోవా (Protozoa):** ఉదా: అమీబా, పారామీషియం, ప్లాస్మోడియం.
4. **శైవలాలు / ఆల్గే (Algae):** ఉదా: స్పైరోగైరా, క్లామిడోమోనాస్.
- **వైరస్‌లు (Viruses):** కేవలం అతిథేయి కణాలలో మాత్రమే వృద్ధి చెందుతాయి.

#### ఉపయోగకరమైన సూక్ష్మజీవులు (మిత్రులు):
- **లాక్టోబాసిల్లస్:** పాలను గడ్డ పెరుగుగా మారుస్తుంది.
- **ఈస్ట్:** బ్రెడ్, కేకుల తయారీలో పులియబెట్టడానికి (Fermentation) తోడ్పడుతుంది.
- **పెన్సిలిన్:** అలెగ్జాండర్ ఫ్లెమింగ్ కనుగొన్న మొదటి యాంటీబయాటిక్.
- **రైజోబియం:** లెగ్యూమ్ మొక్కల వేరుబొడిపెలలో నత్రజని స్థాపన చేస్తుంది.

#### హానికరమైన సూక్ష్మజీవులు (శత్రువులు):
- ఆడ **అనాఫిలిస్** దోమ మలేరియా పరాన్నజీవిని వ్యాపింపజేస్తుంది.
- ఆడ **ఎడిస్** దోమ డెంగ్యూ వైరస్‌ను వ్యాపింపజేస్తుంది.`
  },

  // -------------------------------------------------------------
  // CLASS 6: NUMBER SYSTEM
  // -------------------------------------------------------------
  {
    id: 'number_system_class6',
    topic: 'Knowing Our Numbers',
    topicTelugu: 'సంఖ్యలను తెలుసుకుందాం',
    classGrade: 6,
    subject: 'Mathematics',
    subjectTelugu: 'గణిత శాస్త్రం',
    source: 'AP State Board Class 6 Mathematics - Chapter 1',
    keywords: ['numbers', 'place value', 'indian system', 'international system', 'lakh', 'million', 'crore', 'సంఖ్యలు', 'స్థాన విలువ', 'భారతీయ సంఖ్యామానం', 'అంతర్జాతీయ సంఖ్యామానం', 'లక్ష', 'మిలియన్'],
    exampleEn: '1 Million = 10 Lakhs; 10 Millions = 1 Crore; 1 Billion = 100 Crores.',
    exampleTe: '1 మిలియన్ = 10 లక్షలు; 10 మిలియన్లు = 1 కోటి; 1 బిలియన్ = 100 కోట్లు.',
    explanationEn: `### Place Value and Numeral Systems:

#### 1. Indian System of Numeration:
- Ones, Tens, Hundreds, Thousands, Ten Thousands, Lakhs, Ten Lakhs, Crores, Ten Crores.
- Comma rule: $3, 2, 2$ digits (e.g., $5,43,21,000$ = Five Crore Forty-Three Lakh Twenty-One Thousand).

#### 2. International System of Numeration:
- Ones, Tens, Hundreds, Thousands, Ten Thousands, Hundred Thousands, Millions, Ten Millions, Hundred Millions, Billions.
- Comma rule: Every $3$ digits (e.g., $54,321,000$ = Fifty-Four Million Three Hundred Twenty-One Thousand).

#### Quick Conversions:
- **1 Million** = 1,000,000 = **10 Lakhs**
- **10 Millions** = **1 Crore**
- **1 Billion** = 1,000 Millions = **100 Crores**`,
    explanationTe: `### స్థాన విలువలు మరియు సంఖ్యా మానాలు:

#### 1. భారతీయ సంఖ్యామానం:
- ఒకట్లు, పదులు, వందలు, వేలు, పదివేలు, లక్షలు, పదిలక్షలు, కోట్లు, పదికోట్లు.
- కామాల పద్ధతి: మొదట 3 అంకెలు, ఆపై ప్రతి 2 అంకెల తర్వాత (ఉదా: 5,43,21,000 = ఐదు కోట్ల నలభై మూడు లక్షల ఇరవై ఒక వేయి).

#### 2. అంతర్జాతీయ సంఖ్యామానం:
- ఒకట్లు, పదులు, వందలు, వేలు, పదివేలు, వందవేలు, మిలియన్లు, పదిమిలియన్లు, వందమిలియన్లు, బిలియన్లు.
- కామాల పద్ధతి: ప్రతి 3 అంకెల తర్వాత (ఉదా: 54,321,000 = యాభై నాలుగు మిలియన్ల మూడు వందల ఇరవై ఒక వేయి).

#### మార్పిడి నియమాలు:
- **1 మిలియన్** = 1,000,000 = **10 లక్షలు**
- **10 మిలియన్లు** = **1 కోటి**
- **1 బిలియన్** = **100 కోట్లు**`
  },

  // -------------------------------------------------------------
  // CLASS 7: HEAT AND TEMPERATURE
  // -------------------------------------------------------------
  {
    id: 'heat_temperature_class7',
    topic: 'Heat and Temperature',
    topicTelugu: 'ఉష్ణం మరియు ఉష్ణోగ్రత',
    classGrade: 7,
    subject: 'General Science',
    subjectTelugu: 'సాధారణ శాస్త్రం',
    source: 'AP State Board Class 7 Science - Chapter 2 (Heat and Temperature)',
    keywords: ['heat', 'temperature', 'conduction', 'convection', 'radiation', 'thermometer', 'kelvin', 'celsius', 'ఉష్ణం', 'ఉష్ణోగ్రత', 'ఉష్ణ వాహనం', 'ఉష్ణ సంవహనం', 'వికిరణం', 'థర్మామీటర్'],
    formula: 'C/100 = (F-32)/180 | K = °C + 273.15',
    unit: 'Heat: Joule (J), Temperature: Kelvin (K) or °C',
    exampleEn: 'Heating a metal spoon (conduction), boiling water (convection), sunlight warming Earth (radiation).',
    exampleTe: 'లోహపు చెంచా వేడెక్కడం (వాహనం), నీరు మరగడం (సంవహనం), సూర్యరశ్మి భూమిని చేరడం (వికిరణం).',
    explanationEn: `### Heat vs. Temperature:
- **Heat:** A form of thermal energy that transfers spontaneously from a hotter body to a colder body. Measured in **Joules (J)**.
- **Temperature:** The quantitative measure of the degree of hotness or coldness of a body. Standard SI unit is **Kelvin (K)**.

#### Three Modes of Heat Transfer:
1. **Conduction:** Heat transfer in solids by molecular vibration without actual movement of particles.
2. **Convection:** Heat transfer in fluids (liquids and gases) through the actual physical movement of heated molecules.
3. **Radiation:** Heat transfer that occurs directly through electromagnetic waves without requiring any material medium (e.g. Solar energy reaching Earth through vacuum).`,
    explanationTe: `### ఉష్ణం మరియు ఉష్ణోగ్రత:
- **ఉష్ణం (Heat):** అధిక ఉష్ణోగ్రత గల వస్తువు నుండి అల్ప ఉష్ణోగ్రత గల వస్తువుకు ప్రవహించే శక్తి రూపం. ప్రమాణం **జౌల్ (J)**.
- **ఉష్ణోగ్రత (Temperature):** వస్తువు యొక్క వేడి లేదా చల్లదనపు తీవ్రతను తెలిపే కొలత. SI ప్రమాణం **కెల్విన్ (K)**.

#### ఉష్ణ ప్రసార పద్ధతులు:
1. **ఉష్ణ వాహనం (Conduction):** కణాల కదలిక లేకుండా ఘన పదార్థాలలో ఉష్ణం ప్రసరించడం.
2. **ఉష్ణ సంవహనం (Convection):** ద్రవ మరియు వాయు పదార్థాలలో అణువుల ప్రత్యక్ష కదలిక ద్వారా ఉష్ణం వ్యాపించడం.
3. **ఉష్ణ వికిరణం (Radiation):** ఎటువంటి భౌతిక యానకం అవసరం లేకుండా తరంగాల రూపంలో ఉష్ణం ప్రసరించడం (ఉదాహరణ: సూర్యుని ఉష్ణం శూన్యం ద్వారా భూమికి చేరడం).`
  }
];
