-- ============================================================
-- Detailed Lessons and Sample Quizzes for AP Classes 6 to 10
-- Covers Mathematics, Physical Science, and Biological Science
-- ============================================================

USE learning_platform;

-- Disable FK checks during mass insertion
SET FOREIGN_KEY_CHECKS = 0;

-- 1. Class 6 Lessons
INSERT INTO lessons (id, lesson_title, lesson_title_telugu, class_id, subject_id, topic_id, lesson_description, lesson_description_telugu, lesson_content, lesson_content_telugu, language, difficulty_level, duration_minutes, is_active) VALUES
(10111, 'Knowing Our Numbers', 'సంఖ్యలను తెలుసుకుందాం', 1, 101, 1011,
 'Introduction to place values, Indian and International numeral systems', 'స్థాన విలువలు మరియు సంఖ్యా మానాల పరిచయం',
 '## Knowing Our Numbers\n\nNumbers help us count objects, compare quantities, and represent arrangements.\n\n### Indian System of Numeration:\n- Ones, Tens, Hundreds, Thousands, Ten Thousands, Lakhs, Ten Lakhs, Crores.\n- Example: 5,43,21,000 is Five Crore Forty-Three Lakh Twenty-One Thousand.\n\n### International System of Numeration:\n- Ones, Tens, Hundreds, Thousands, Ten Thousands, Hundred Thousands, Millions, Ten Millions, Hundred Millions, Billions.\n- Example: 54,321,000 is Fifty-Four Million Three Hundred Twenty-One Thousand.\n\n### Comparing Numbers:\n- The number with more digits is always greater.\n- If digits are equal, compare from the leftmost digit.',
 '## సంఖ్యలను తెలుసుకుందాం\n\nసంఖ్యలు వస్తువులను లెక్కించడానికి మరియు పరిమాణాలను పోల్చడానికి ఉపయోగపడతాయి.\n\n### భారతీయ సంఖ్యామానం:\n- ఒకట్లు, పదులు, వందలు, వేలు, పదివేలు, లక్షలు, పదిలక్షలు, కోట్లు.\n\n### అంతర్జాతీయ సంఖ్యామానం:\n- ఒకట్లు, పదులు, వందలు, వేలు, పదివేలు, వందవేలు, మిలియన్లు, పదిమిలియన్లు.\n\n### సంఖ్యలను పోల్చడం:\n- ఎక్కువ అంకెలు ఉన్న సంఖ్య ఎల్లప్పుడూ పెద్దది.',
 'BILINGUAL', 'EASY', 35, TRUE),

(10211, 'Our Food and Nutrition', 'మన ఆహారం మరియు పోషణ', 1, 102, 1021,
 'Where food comes from and essential nutrients', 'ఆహార పదార్థాల మూలాలు మరియు పోషకాలు',
 '## Our Food\n\nAll living beings need food to get energy, grow, and repair damaged tissues.\n\n### Sources of Food:\n1. **Plant Sources**: Grains, vegetables, fruits, pulses, nuts, and spices.\n2. **Animal Sources**: Milk, eggs, meat, fish, and honey.\n\n### Essential Food Components:\n- Carbohydrates (energy giving)\n- Fats (stored energy)\n- Proteins (body building and growth)\n- Vitamins & Minerals (protective foods)\n- Roughage (dietary fibre for digestion)\n- Water (transportation and temperature regulation)',
 '## మన ఆహారం\n\nజీవులన్నింటికీ శక్తి, పెరుగుదల మరియు ఆరోగ్యం కోసం ఆహారం అవసరం.\n\n### ఆహార మూలాలు:\n1. **మొక్కల మూలాలు**: ధాన్యాలు, కూరగాయలు, పండ్లు, పప్పులు.\n2. **జంతు మూలాలు**: పాలు, గుడ్లు, మాంసం, చేపలు, తేనె.\n\n### ప్రధాన పోషకాలు:\n- కార్బోహైడ్రేట్లు (శక్తినిచ్చేవి)\n- ప్రొటీన్లు (శరీర నిర్మాణకారులు)\n- కొవ్వులు, విటమిన్లు మరియు ఖనిజ లవణాలు.',
 'BILINGUAL', 'EASY', 30, TRUE);

-- 2. Class 7 Lessons
INSERT INTO lessons (id, lesson_title, lesson_title_telugu, class_id, subject_id, topic_id, lesson_description, lesson_description_telugu, lesson_content, lesson_content_telugu, language, difficulty_level, duration_minutes, is_active) VALUES
(20111, 'Integers and Operations', 'పూర్ణాంకాలు మరియు వాటి పరిక్రియలు', 2, 201, 2011,
 'Positive and negative numbers with addition and multiplication rules', 'ధన మరియు ఋణ సంఖ్యల కూడిక మరియు గుణకార నియమాలు',
 '## Integers\n\nIntegers are the collection of whole numbers and negative numbers: {..., -3, -2, -1, 0, 1, 2, 3, ...}.\n\n### Rules for Multiplication of Integers:\n- Positive × Positive = Positive  (e.g., 3 × 4 = 12)\n- Negative × Negative = Positive  (e.g., -3 × -4 = 12)\n- Positive × Negative = Negative  (e.g., 3 × -4 = -12)\n- Negative × Positive = Negative  (e.g., -3 × 4 = -12)',
 '## పూర్ణాంకాలు\n\nపూర్ణాంకాలు అనగా ధన సంఖ్యలు, ఋణ సంఖ్యలు మరియు సున్నాల సమాహారం.\n\n### పూర్ణాంకాల గుణకార నియమాలు:\n- (+a) × (+b) = +ab\n- (-a) × (-b) = +ab\n- (+a) × (-b) = -ab\n- (-a) × (+b) = -ab',
 'BILINGUAL', 'MEDIUM', 40, TRUE),

(20221, 'Heat and Temperature', 'ఉష్ణం మరియు ఉష్ణోగ్రత', 2, 202, 2022,
 'Measurement of heat, thermometers, and modes of heat transfer', 'ఉష్ణోగ్రత కొలతలు, థర్మామీటర్ మరియు ఉష్ణ ప్రసార పద్ధతులు',
 '## Heat and Temperature\n\n- **Heat** is a form of thermal energy that flows from a hot object to a colder object.\n- **Temperature** is the degree of hotness or coldness of an object, measured in Celsius (°C), Fahrenheit (°F), or Kelvin (K).\n\n### Modes of Heat Transfer:\n1. **Conduction**: Transfer of heat in solids through direct atomic vibration.\n2. **Convection**: Transfer of heat in fluids (liquids/gases) by movement of heated molecules.\n3. **Radiation**: Transfer of heat without any physical medium (e.g., solar energy reaching Earth).',
 '## ఉష్ణం మరియు ఉష్ణోగ్రత\n\n- **ఉష్ణం** అనేది ఒక శక్తి స్వరూపం, ఇది వేడి వస్తువు నుండి చల్లని వస్తువుకు ప్రవహిస్తుంది.\n- **ఉష్ణోగ్రత** అనేది వస్తువు యొక్క వేడి లేదా చల్లదనం తీవ్రత.\n\n### ఉష్ణ ప్రసార పద్ధతులు:\n1. **ఉష్ణ వాహనం**: ఘన పదార్థాలలో ఉష్ణం ప్రసరించడం.\n2. **ఉష్ణ సంవహనం**: ద్రవ మరియు వాయు పదార్థాలలో ఉష్ణ ప్రసారం.\n3. **ఉష్ణ వికిరణం**: ఎటువంటి యానకం లేకుండా ఉష్ణ ప్రసారం (సూర్యుని నుండి భూమికి చేరే ఉష్ణం).',
 'BILINGUAL', 'MEDIUM', 35, TRUE);

-- 3. Class 9 Lessons
INSERT INTO lessons (id, lesson_title, lesson_title_telugu, class_id, subject_id, topic_id, lesson_description, lesson_description_telugu, lesson_content, lesson_content_telugu, language, difficulty_level, duration_minutes, is_active) VALUES
(40111, 'Real Numbers and Irrational Numbers', 'వాస్తవ సంఖ్యలు మరియు అకరణీయ సంఖ్యలు', 4, 401, 4011,
 'Concept of irrational numbers, decimal expansions, and rationalization', 'కరణీయ సంఖ్యలు మరియు అకరణీయ సంఖ్యల భావన',
 '## Real Numbers\n\nThe collection of all rational and irrational numbers together forms the set of Real Numbers (R).\n\n### Irrational Numbers:\nA number that cannot be written in the form p/q (where p, q are integers and q ≠ 0) is called an irrational number.\n- Examples: √2, √3, √5, π, 0.1010010001...\n- The decimal expansion of an irrational number is non-terminating and non-recurring.',
 '## వాస్తవ సంఖ్యలు\n\nఅకరణీయ సంఖ్యలు మరియు కరణీయ సంఖ్యలను కలిపి వాస్తవ సంఖ్యలు అంటారు.\n\n### కరణీయ సంఖ్యలు:\np/q రూపంలో రాయలేని సంఖ్యలను కరణీయ సంఖ్యలు అంటారు.\n- ఉదాహరణ: √2, √3, π.\n- కరణీయ సంఖ్యల దశాంశ రూపం అంతం కానిది మరియు ఆవర్తనం కానిది.',
 'BILINGUAL', 'MEDIUM', 45, TRUE),

(40231, 'Newton Laws of Motion', 'న్యూటన్ చలన నియమాలు', 4, 402, 4023,
 'Newton First, Second, and Third laws of motion with momentum', 'న్యూటన్ ప్రథమ, ద్వితీయ మరియు తృతీయ చలన నియమాలు',
 '## Newton Laws of Motion\n\n### First Law (Law of Inertia):\nAn object continues in its state of rest or uniform motion in a straight line unless acted upon by an external net force.\n\n### Second Law:\nThe rate of change of momentum of an object is proportional to the applied unbalanced force.\n**Formula: F = ma** (Force = mass × acceleration)\n\n### Third Law (Action & Reaction):\nFor every action, there is an equal and opposite reaction.\nExamples: Recoil of a gun, rocket propulsion, swimming.',
 '## న్యూటన్ చలన నియమాలు\n\n### ప్రథమ చలన నియమం (జడత్వ నియమం):\nబాహ్య బలం పనిచేయనంత వరకు ప్రతి వస్తువు తన నిశ్చల స్థితిలో లేదా సరళరేఖ మార్గంలో సమచలనంలో ఉంటుంది.\n\n### ద్వితీయ చలన నియమం:\nవస్తువు ద్రవ్యవేగంలోని మార్పు రేటు ప్రయోగించిన బలానికి అనులోమానుపాతంలో ఉంటుంది.\n**సూత్రం: F = ma** (బలం = ద్రవ్యరాశి × త్వరణం)\n\n### తృతీయ చలన నియమం:\nప్రతి చర్యకూ సమానమైన మరియు వ్యతిరేకమైన ప్రతిచర్య ఉంటుంది.',
 'BILINGUAL', 'HARD', 50, TRUE);

-- 4. Class 10 (AP SSC Board) Lessons
INSERT INTO lessons (id, lesson_title, lesson_title_telugu, class_id, subject_id, topic_id, lesson_description, lesson_description_telugu, lesson_content, lesson_content_telugu, language, difficulty_level, duration_minutes, is_active) VALUES
(50191, 'Introduction to Trigonometry', 'త్రికోణమితి పరిచయం', 5, 501, 5019,
 'Trigonometric ratios, values of standard angles, and fundamental identities', 'త్రికోణమితి నిష్పత్తులు మరియు సర్వసమీకరణాలు',
 '## Trigonometry\n\nTrigonometry is the study of relationships between side lengths and angles of right-angled triangles.\n\n### The Six Trigonometric Ratios:\nIn a right triangle with acute angle θ:\n1. sin θ = Opposite / Hypotenuse\n2. cos θ = Adjacent / Hypotenuse\n3. tan θ = Opposite / Adjacent = sin θ / cos θ\n4. cosec θ = 1 / sin θ\n5. sec θ = 1 / cos θ\n6. cot θ = 1 / tan θ\n\n### Fundamental Trigonometric Identities:\n1. **sin²θ + cos²θ = 1**\n2. **1 + tan²θ = sec²θ**\n3. **1 + cot²θ = cosec²θ**',
 '## త్రికోణమితి\n\nలంబకోణ త్రిభుజంలోని భుజాలు మరియు కోణాల మధ్య సంబంధాలను అధ్యయనం చేసే గణిత విభాగం.\n\n### ఆరు త్రికోణమితి నిష్పత్తులు:\n1. sin θ = ఎదుటి భుజం / కర్ణం\n2. cos θ = ఆసన్న భుజం / కర్ణం\n3. tan θ = ఎదుటి భుజం / ఆసన్న భుజం\n\n### ప్రాథమిక సర్వసమీకరణాలు:\n1. sin²θ + cos²θ = 1\n2. 1 + tan²θ = sec²θ\n3. 1 + cot²θ = cosec²θ',
 'BILINGUAL', 'HARD', 55, TRUE),

(50311, 'Electric Current and Ohm Law', 'విద్యుత్ ప్రవాహం మరియు ఓమ్ నియమం', 5, 502, 5031,
 'Electric current, potential difference, Ohm law, and resistance in series and parallel', 'విద్యుత్ ప్రవాహం, పొటెన్షియల్ భేదం మరియు ఓమ్ నియమం',
 '## Electric Current and Ohm Law\n\n- **Electric Current (I)**: The rate of flow of electric charges across any cross section of a conductor.\n  **Formula: I = Q / t** (Unit: Ampere, A)\n- **Potential Difference (V)**: The work done per unit charge in moving it between two points.\n  **Formula: V = W / Q** (Unit: Volt, V)\n\n### Ohm Law:\nAt constant temperature, the current (I) flowing through a conductor is directly proportional to the potential difference (V) across its ends.\n**Formula: V = IR** (where R is Resistance, measured in Ohms, Ω)\n\n### Resistors in Series and Parallel:\n- **Series**: R_eq = R1 + R2 + R3\n- **Parallel**: 1/R_eq = 1/R1 + 1/R2 + 1/R3',
 '## విద్యుత్ ప్రవాహం మరియు ఓమ్ నియమం\n\n- **విద్యుత్ ప్రవాహం (I)**: వాహకం గుండా ఆవేశాల ప్రవాహ రేటు. **I = Q / t** (ప్రమాణం: ఆంపియర్, A).\n- **పొటెన్షియల్ భేదం (V)**: ఏకాంక ధనావేశాన్ని ఒక బిందువు నుండి మరొక బిందువుకు తరలించడానికి జరిగిన పని. **V = W / Q** (ప్రమాణం: వోల్ట్, V).\n\n### ఓమ్ నియమం:\nస్థిర ఉష్ణోగ్రత వద్ద వాహకం రెండు చివర్ల మధ్య ఉన్న పొటెన్షియల్ భేదం (V), దాని గుండా ప్రవహించే విద్యుత్ ప్రవాహానికి (I) అనులోమానుపాతంలో ఉంటుంది.\n**సూత్రం: V = IR** (ఇక్కడ R అనేది నిరోధం, ప్రమాణం: ఓమ్, Ω).',
 'BILINGUAL', 'HARD', 50, TRUE);

-- 5. Quizzes for New Classes
INSERT INTO quizzes (id, quiz_title, quiz_title_telugu, class_id, subject_id, topic_id, lesson_id, description, difficulty_level, total_questions, passing_score, time_limit_minutes) VALUES
(101, 'Class 6 Numbers Quiz', 'తరగతి 6 సంఖ్యల క్విజ్', 1, 101, 1011, 10111, 'Basic place values and numeration systems', 'EASY', 3, 50, 10),
(201, 'Class 7 Heat and Temperature Quiz', 'తరగతి 7 ఉష్ణం మరియు ఉష్ణోగ్రత క్విజ్', 2, 202, 2022, 20221, 'Heat transfer modes and thermometers', 'MEDIUM', 3, 50, 10),
(401, 'Class 9 Laws of Motion Quiz', 'తరగతి 9 న్యూటన్ చలన నియమాల క్విజ్', 4, 402, 4023, 40231, 'Inertia, F=ma, and action-reaction', 'HARD', 3, 50, 15),
(501, 'Class 10 Trigonometry Quiz', 'తరగతి 10 త్రికోణమితి క్విజ్', 5, 501, 5019, 50191, 'Trigonometric ratios and identities', 'HARD', 3, 60, 15)
ON DUPLICATE KEY UPDATE quiz_title=VALUES(quiz_title);

-- 6. Questions for New Quizzes
INSERT INTO questions (quiz_id, topic_id, question_text, question_text_telugu, option_a, option_b, option_c, option_d, correct_option, explanation, explanation_telugu, difficulty_level, marks) VALUES
-- Class 6 Questions
(101, 1011, '1 Million in the International System is equal to how many Lakhs in the Indian System?', 'అంతర్జాతీయ పద్ధతిలో 1 మిలియన్ భారతీయ పద్ధతిలో ఎన్ని లక్షలకు సమానం?', '1 Lakh', '10 Lakhs', '100 Lakhs', '1 Crore', 'B', '1 Million = 1,000,000 = 10 Lakhs', '1 మిలియన్ = 10 లక్షలు', 'EASY', 1),
(101, 1011, 'Which is the smallest natural number?', 'అతి చిన్న సహజ సంఖ్య ఏది?', '0', '1', '2', '-1', 'B', 'Natural numbers start from 1', 'సహజ సంఖ్యలు 1 నుండి ప్రారంభమవుతాయి', 'EASY', 1),
(101, 1011, 'What is the sum of any number and 0?', 'ఏదైనా సంఖ్యకు 0 కలిపితే వచ్చే ఫలితం?', '0', 'The same number', 'Cannot be found', 'Infinity', 'B', '0 is the additive identity', '0 అనేది సంకలన తత్సమం', 'EASY', 1),

-- Class 7 Questions
(201, 2022, 'What is the standard unit of temperature?', 'ఉష్ణోగ్రత ప్రామాణిక ప్రమాణం ఏమిటి?', 'Joule', 'Kelvin', 'Pascal', 'Calorie', 'B', 'SI unit of temperature is Kelvin (K)', 'ఉష్ణోగ్రత యొక్క SI ప్రమాణం కెల్విన్ (K)', 'MEDIUM', 1),
(201, 2022, 'Solar energy reaches Earth through which mode of heat transfer?', 'సూర్యుని ఉష్ణం భూమికి ఏ పద్ధతి ద్వారా చేరుతుంది?', 'Conduction', 'Convection', 'Radiation', 'Evaporation', 'C', 'Radiation does not need a material medium', 'వికిరణానికి ఎటువంటి యానకం అవసరం లేదు', 'MEDIUM', 1),
(201, 2022, 'Which thermometer is used to measure human body temperature?', 'మానవ శరీర ఉష్ణోగ్రతను కొలవడానికి ఏ థర్మామీటర్ వాడుతారు?', 'Laboratory Thermometer', 'Clinical Thermometer', 'Infrared only', 'Maximum-Minimum Thermometer', 'B', 'Clinical thermometer has a kink preventing backflow', 'క్లినికల్ థర్మామీటర్‌ను మానవ శరీర ఉష్ణోగ్రత కొలవడానికి వాడుతారు', 'EASY', 1),

-- Class 9 Questions
(401, 4023, 'Newton First Law of Motion is also known as:', 'న్యూటన్ ప్రథమ చలన నియమాన్ని ఏమని కూడా పిలుస్తారు?', 'Law of Conservation', 'Law of Inertia', 'Law of Acceleration', 'Law of Gravity', 'B', 'First law defines inertia', 'ప్రథమ నియమం జడత్వాన్ని నిర్వచిస్తుంది', 'MEDIUM', 1),
(401, 4023, 'What is the formula representing Newton Second Law of Motion?', 'న్యూటన్ ద్వితీయ చలన నియమం సూత్రం ఏది?', 'F = m / a', 'F = m × a', 'F = v / t', 'F = m × v', 'B', 'Force equals mass times acceleration (F = ma)', 'బలం = ద్రవ్యరాశి × త్వరణం (F = ma)', 'MEDIUM', 1),
(401, 4023, 'Rocket propulsion is an application of which law?', 'రాకెట్ ప్రయోగం ఏ నియమానికి అనువర్తనం?', 'Newton First Law', 'Newton Second Law', 'Newton Third Law', 'Ohm Law', 'C', 'Hot gas expels backward (action), rocket moves forward (reaction)', 'చర్య మరియు ప్రతిచర్య నియమం', 'HARD', 1),

-- Class 10 Questions
(501, 5019, 'What is the value of sin²θ + cos²θ for any angle θ?', 'ఏదైనా కోణం θ కి sin²θ + cos²θ విలువ ఎంత?', '0', '1', '2', 'tan θ', 'B', 'Fundamental Pythagorean Trigonometric Identity', 'ప్రాథమిక త్రికోణమితి సర్వసమీకరణం sin²θ + cos²θ = 1', 'EASY', 1),
(501, 5019, 'If tan θ = 1, what is the value of acute angle θ?', 'tan θ = 1 అయితే అల్పకోణం θ విలువ ఎంత?', '30°', '45°', '60°', '90°', 'B', 'tan 45° = 1', 'tan 45° = 1', 'MEDIUM', 1),
(501, 5019, 'Which of the following is equivalent to 1 + tan²θ?', 'కింది వాటిలో 1 + tan²θ కి సమానమైనది ఏది?', 'sin²θ', 'cos²θ', 'sec²θ', 'cosec²θ', 'C', '1 + tan²θ = sec²θ', '1 + tan²θ = sec²θ', 'HARD', 1);

-- Re-enable FK checks
SET FOREIGN_KEY_CHECKS = 1;