-- ============================================================
-- Sample Data for Multilingual AI Learning Platform
-- Andhra Pradesh State Board - Class 8 Science & Mathematics
-- ============================================================

USE learning_platform;

-- ============================================================
-- Classes (AP State Board - Class 6 to 10)
-- ============================================================
INSERT INTO classes (class_name, class_grade, description) VALUES
('Class 6', 6, 'Andhra Pradesh State Board - Class 6'),
('Class 7', 7, 'Andhra Pradesh State Board - Class 7'),
('Class 8', 8, 'Andhra Pradesh State Board - Class 8'),
('Class 9', 9, 'Andhra Pradesh State Board - Class 9'),
('Class 10', 10, 'Andhra Pradesh State Board - Class 10');

-- ============================================================
-- Subjects for Class 8 (Demo Focus)
-- ============================================================
INSERT INTO subjects (subject_name, subject_name_telugu, class_id, description, description_telugu) VALUES
('Mathematics', 'గణితం', 3, 'Class 8 Mathematics - AP State Board', 'తరగతి 8 గణితం - AP స్టేట్ బోర్డు'),
('Science', 'విజ్ఞానశాస్త్రం', 3, 'Class 8 Science - AP State Board', 'తరగతి 8 విజ్ఞానశాస్త్రం - AP స్టేట్ బోర్డు'),
('Social Studies', 'సాంఘిక శాస్త్రం', 3, 'Class 8 Social Studies - AP State Board', 'తరగతి 8 సాంఘిక శాస్త్రం - AP స్టేట్ బోర్డు'),
('English', 'ఇంగ్లీషు', 3, 'Class 8 English - AP State Board', 'తరగతి 8 ఇంగ్లీషు - AP స్టేట్ బోర్డు');

-- ============================================================
-- Topics for Mathematics Class 8
-- ============================================================
INSERT INTO topics (topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
('Rational Numbers', 'భిన్నాంక సంఖ్యలు', 1, 3, 1, 'Rational Numbers', 'EASY', 1),
('Linear Equations in One Variable', 'ఒకే చరరాశిలో రేఖీయ సమీకరణాలు', 1, 3, 2, 'Linear Equations', 'MEDIUM', 2),
('Understanding Quadrilaterals', 'చతుర్భుజాలను అర్థం చేసుకోవడం', 1, 3, 3, 'Quadrilaterals', 'MEDIUM', 3),
('Practical Geometry', 'ప్రాయోగిక జ్యామితి', 1, 3, 4, 'Geometry', 'MEDIUM', 4),
('Data Handling', 'సమాచార నిర్వహణ', 1, 3, 5, 'Statistics', 'EASY', 5),
('Squares and Square Roots', 'వర్గాలు మరియు వర్గమూలాలు', 1, 3, 6, 'Squares', 'MEDIUM', 6),
('Cubes and Cube Roots', 'ఘనాలు మరియు ఘన మూలాలు', 1, 3, 7, 'Cubes', 'MEDIUM', 7),
('Comparing Quantities', 'పరిమాణాల పోలిక', 1, 3, 8, 'Percentages', 'EASY', 8),
('Algebraic Expressions and Identities', 'బీజగణిత వ్యక్తీకరణలు మరియు తత్సమానత్వాలు', 1, 3, 9, 'Algebra', 'HARD', 9),
('Fractions and Decimals', 'భిన్నాలు మరియు దశాంశాలు', 1, 3, 0, 'Fractions', 'EASY', 0);

-- ============================================================
-- Topics for Science Class 8
-- ============================================================
INSERT INTO topics (topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
('Crop Production and Management', 'పంట ఉత్పత్తి మరియు నిర్వహణ', 2, 3, 1, 'Agriculture', 'EASY', 1),
('Microorganisms: Friend and Foe', 'సూక్ష్మజీవులు: మిత్రులు మరియు శత్రువులు', 2, 3, 2, 'Microorganisms', 'MEDIUM', 2),
('Synthetic Fibres and Plastics', 'సంశ్లేషిత నారలు మరియు ప్లాస్టిక్స్', 2, 3, 3, 'Materials', 'EASY', 3),
('Materials: Metals and Non-Metals', 'పదార్థాలు: లోహాలు మరియు అలోహాలు', 2, 3, 4, 'Materials', 'MEDIUM', 4),
('Coal and Petroleum', 'బొగ్గు మరియు పెట్రోలియం', 2, 3, 5, 'Energy', 'EASY', 5),
('Combustion and Flame', 'దహనం మరియు జ్వాల', 2, 3, 6, 'Chemistry', 'MEDIUM', 6),
('Conservation of Plants and Animals', 'మొక్కలు మరియు జంతువుల పరిరక్షణ', 2, 3, 7, 'Environment', 'EASY', 7),
('Cell Structure and Functions', 'కణ నిర్మాణం మరియు విధులు', 2, 3, 8, 'Biology', 'MEDIUM', 8),
('Reproduction in Animals', 'జంతువులలో పునరుత్పత్తి', 2, 3, 9, 'Biology', 'MEDIUM', 9),
('Force and Pressure', 'బలం మరియు పీడనం', 2, 3, 11, 'Physics', 'MEDIUM', 11);

-- ============================================================
-- Topic Prerequisites
-- ============================================================
INSERT INTO topic_prerequisites (topic_id, prerequisite_topic_id) VALUES
(2, 1),  -- Linear Equations requires Rational Numbers
(6, 1),  -- Squares requires Rational Numbers
(7, 6),  -- Cubes requires Squares
(9, 2),  -- Algebra requires Linear Equations
(3, 1);  -- Quadrilaterals requires Rational Numbers (basic)

-- ============================================================
-- Admin User
-- ============================================================
INSERT INTO users (username, email, password, role, full_name, phone, language_preference) VALUES
('admin', 'admin@aplearning.edu.in', '$2a$10$rDkPvvAFV6GIXCNFhkBCLuKjJhpNQPKJaEIjHE8tCkpK5vNPiGvFm', 'ADMIN', 'Platform Administrator', '9999900000', 'ENGLISH');

-- ============================================================
-- Teacher Users
-- ============================================================
INSERT INTO users (username, email, password, role, full_name, phone, language_preference) VALUES
('teacher_ravi', 'ravi.kumar@aplearning.edu.in', '$2a$10$rDkPvvAFV6GIXCNFhkBCLuKjJhpNQPKJaEIjHE8tCkpK5vNPiGvFm', 'TEACHER', 'Ravi Kumar', '9876543210', 'TELUGU'),
('teacher_lakshmi', 'lakshmi.devi@aplearning.edu.in', '$2a$10$rDkPvvAFV6GIXCNFhkBCLuKjJhpNQPKJaEIjHE8tCkpK5vNPiGvFm', 'TEACHER', 'Lakshmi Devi', '9876543211', 'TELUGU'),
('teacher_suresh', 'suresh.babu@aplearning.edu.in', '$2a$10$rDkPvvAFV6GIXCNFhkBCLuKjJhpNQPKJaEIjHE8tCkpK5vNPiGvFm', 'TEACHER', 'Suresh Babu', '9876543212', 'ENGLISH');

-- ============================================================
-- Teacher Profiles
-- ============================================================
INSERT INTO teachers (user_id, employee_id, school_name, qualification, subjects_taught, experience_years) VALUES
(2, 'TCH001', 'ZP High School Guntur', 'M.Sc, B.Ed', 'Mathematics', 8),
(3, 'TCH002', 'ZP High School Nellore', 'M.Sc, B.Ed', 'Science', 6),
(4, 'TCH003', 'Government High School Kurnool', 'M.A, B.Ed', 'Social Studies', 10);

-- ============================================================
-- Teacher Assignments
-- ============================================================
INSERT INTO teacher_assignments (teacher_id, class_id, subject_id) VALUES
(1, 3, 1),  -- Ravi Kumar teaches Mathematics Class 8
(2, 3, 2),  -- Lakshmi Devi teaches Science Class 8
(3, 3, 3);  -- Suresh Babu teaches Social Studies Class 8

-- ============================================================
-- Student Users
-- ============================================================
INSERT INTO users (username, email, password, role, full_name, phone, language_preference) VALUES
('student_arjun', 'arjun.reddy@student.aplearning.edu.in', '$2a$10$rDkPvvAFV6GIXCNFhkBCLuKjJhpNQPKJaEIjHE8tCkpK5vNPiGvFm', 'STUDENT', 'Arjun Reddy', '9123456781', 'TELUGU'),
('student_priya', 'priya.sharma@student.aplearning.edu.in', '$2a$10$rDkPvvAFV6GIXCNFhkBCLuKjJhpNQPKJaEIjHE8tCkpK5vNPiGvFm', 'STUDENT', 'Priya Sharma', '9123456782', 'ENGLISH'),
('student_venkat', 'venkat.rao@student.aplearning.edu.in', '$2a$10$rDkPvvAFV6GIXCNFhkBCLuKjJhpNQPKJaEIjHE8tCkpK5vNPiGvFm', 'STUDENT', 'Venkat Rao', '9123456783', 'TELUGU'),
('student_kavitha', 'kavitha.nair@student.aplearning.edu.in', '$2a$10$rDkPvvAFV6GIXCNFhkBCLuKjJhpNQPKJaEIjHE8tCkpK5vNPiGvFm', 'STUDENT', 'Kavitha Nair', '9123456784', 'ENGLISH'),
('student_sai', 'sai.krishna@student.aplearning.edu.in', '$2a$10$rDkPvvAFV6GIXCNFhkBCLuKjJhpNQPKJaEIjHE8tCkpK5vNPiGvFm', 'STUDENT', 'Sai Krishna', '9123456785', 'TELUGU');

-- ============================================================
-- Student Profiles
-- ============================================================
INSERT INTO students (user_id, class_id, school_name, village, district, admission_number, gender) VALUES
(5, 3, 'ZP High School Guntur', 'Mangalagiri', 'Guntur', 'STU2024001', 'MALE'),
(6, 3, 'ZP High School Nellore', 'Kavali', 'Nellore', 'STU2024002', 'FEMALE'),
(7, 3, 'Government High School Kurnool', 'Adoni', 'Kurnool', 'STU2024003', 'MALE'),
(8, 3, 'Government High School Vizag', 'Bheemunipatnam', 'Visakhapatnam', 'STU2024004', 'FEMALE'),
(9, 3, 'ZP High School Guntur', 'Tenali', 'Guntur', 'STU2024005', 'MALE');

-- ============================================================
-- Sample Lessons - Mathematics Class 8
-- ============================================================
INSERT INTO lessons (lesson_title, lesson_title_telugu, class_id, subject_id, topic_id, lesson_description, lesson_description_telugu, lesson_content, lesson_content_telugu, language, difficulty_level, learning_objectives, duration_minutes, sequence_order, created_by) VALUES
(
  'Introduction to Rational Numbers',
  'భిన్నాంక సంఖ్యలకు పరిచయం',
  3, 1, 1,
  'Learn what rational numbers are and their properties',
  'భిన్నాంక సంఖ్యలు అంటే ఏమిటో మరియు వాటి లక్షణాలు తెలుసుకోండి',
  '## What are Rational Numbers?\n\nA rational number is any number that can be expressed as a fraction p/q, where p and q are integers and q ≠ 0.\n\n### Examples:\n- 1/2 (one-half)\n- 3/4 (three-quarters)\n- -5/3 (negative five-thirds)\n- 7 (can be written as 7/1)\n- 0 (can be written as 0/1)\n\n### Properties of Rational Numbers:\n\n**1. Closure Property:**\nIf we add, subtract, or multiply two rational numbers, the result is always a rational number.\n- Example: 1/2 + 1/3 = 5/6 (rational)\n- Example: 3/4 × 2/5 = 6/20 = 3/10 (rational)\n\n**2. Commutative Property:**\nFor addition: a/b + c/d = c/d + a/b\nFor multiplication: a/b × c/d = c/d × a/b\n\n**3. Associative Property:**\nFor addition: (a/b + c/d) + e/f = a/b + (c/d + e/f)\n\n**4. Distributive Property:**\na/b × (c/d + e/f) = a/b × c/d + a/b × e/f\n\n### Number Line Representation:\nRational numbers can be represented on a number line. Between any two rational numbers, there are infinitely many rational numbers.\n\n### Practice Problems:\n1. Is 5/0 a rational number? Why or why not?\n2. Express 0.75 as a rational number in p/q form.\n3. Find three rational numbers between 1/4 and 1/2.',
  '## భిన్నాంక సంఖ్యలు అంటే ఏమిటి?\n\nభిన్నాంక సంఖ్య అంటే p/q రూపంలో వ్యక్తం చేయగలిగే ఏదైనా సంఖ్య, ఇక్కడ p మరియు q పూర్ణాంకాలు మరియు q ≠ 0.\n\n### ఉదాహరణలు:\n- 1/2 (సగం)\n- 3/4 (మూడు వంతులు)\n- -5/3 (ప్రతికూల అయిదు-మూడవ వంతు)\n- 7 (7/1 గా రాయవచ్చు)\n- 0 (0/1 గా రాయవచ్చు)\n\n### భిన్నాంక సంఖ్యల లక్షణాలు:\n\n**1. సంవృత లక్షణం:**\nరెండు భిన్నాంక సంఖ్యలను కలిపినా, తీసినా లేదా హెచ్చించినా, ఫలితం ఎల్లప్పుడూ భిన్నాంక సంఖ్యే అవుతుంది.\n- ఉదాహరణ: 1/2 + 1/3 = 5/6 (భిన్నాంకం)\n\n**2. వినిమయ లక్షణం:**\nకూడికకు: a/b + c/d = c/d + a/b\nహెచ్చింతకు: a/b × c/d = c/d × a/b\n\n**3. సహచర లక్షణం:**\nకూడికకు: (a/b + c/d) + e/f = a/b + (c/d + e/f)\n\n### సంఖ్యా రేఖపై సూచన:\nభిన్నాంక సంఖ్యలను సంఖ్యా రేఖపై చూపవచ్చు. ఏదైనా రెండు భిన్నాంక సంఖ్యల మధ్య అసంఖ్యాక భిన్నాంక సంఖ్యలు ఉంటాయి.\n\n### అభ్యాస ప్రశ్నలు:\n1. 5/0 భిన్నాంక సంఖ్య అవుతుందా? ఎందుకు లేదా ఎందుకు కాదు?\n2. 0.75ని p/q రూపంలో భిన్నాంక సంఖ్యగా వ్యక్తం చేయండి.\n3. 1/4 మరియు 1/2 మధ్య మూడు భిన్నాంక సంఖ్యలు కనుగొనండి.',
  'BILINGUAL', 'EASY',
  'Understand the definition of rational numbers; Identify rational numbers; Apply properties of rational numbers',
  45, 1, 1
),
(
  'Linear Equations in One Variable',
  'ఒకే చరరాశిలో రేఖీయ సమీకరణాలు',
  3, 1, 2,
  'Solving linear equations with one variable',
  'ఒకే చరరాశి ఉన్న రేఖీయ సమీకరణాలను సాధించడం',
  '## Linear Equations in One Variable\n\nA linear equation in one variable is an equation that can be written in the form:\n**ax + b = c**, where a, b, and c are real numbers and a ≠ 0.\n\n### Solving Linear Equations:\n\n**Step-by-Step Method:**\n1. Identify the variable (usually x)\n2. Use inverse operations to isolate the variable\n3. Perform the same operation on both sides\n4. Verify your answer\n\n### Example 1:\nSolve: 2x + 5 = 13\n\nStep 1: Subtract 5 from both sides\n2x + 5 - 5 = 13 - 5\n2x = 8\n\nStep 2: Divide both sides by 2\n2x/2 = 8/2\nx = 4\n\n**Check:** 2(4) + 5 = 8 + 5 = 13 ✓\n\n### Example 2:\nSolve: 3x - 7 = 2x + 4\n\nStep 1: Move variable terms to left\n3x - 2x - 7 = 4\nx - 7 = 4\n\nStep 2: Add 7 to both sides\nx = 11\n\n**Check:** 3(11) - 7 = 33 - 7 = 26 and 2(11) + 4 = 22 + 4 = 26 ✓\n\n### Word Problems:\nIf a number is multiplied by 3 and then 4 is added, the result is 19. Find the number.\n\nLet the number be x\n3x + 4 = 19\n3x = 15\nx = 5',
  '## ఒకే చరరాశిలో రేఖీయ సమీకరణాలు\n\nఒకే చరరాశి ఉన్న రేఖీయ సమీకరణం అనేది **ax + b = c** రూపంలో రాయగలిగే సమీకరణం.\n\n### రేఖీయ సమీకరణాలను సాధించడం:\n\n**దశల వారీ పద్ధతి:**\n1. చరరాశిని గుర్తించండి (సాధారణంగా x)\n2. చరరాశిని వేరుచేయడానికి విలోమ క్రియలు వాడండి\n3. రెండు వైపులా అదే క్రియ చేయండి\n4. మీ సమాధానాన్ని నిరూపించండి\n\n### ఉదాహరణ 1:\nసాధించండి: 2x + 5 = 13\n\nదశ 1: రెండు వైపుల నుండి 5 తీయండి\n2x = 8\n\nదశ 2: రెండు వైపులను 2 తో భాగించండి\nx = 4\n\n**తనిఖీ:** 2(4) + 5 = 13 ✓',
  'BILINGUAL', 'MEDIUM',
  'Solve linear equations in one variable; Apply equations to solve word problems',
  50, 2, 1
),
(
  'Force and Pressure',
  'బలం మరియు పీడనం',
  3, 2, 20,
  'Understanding force, pressure and their applications',
  'బలం, పీడనం మరియు వాటి అనువర్తనాలను అర్థం చేసుకోవడం',
  '## Force and Pressure\n\n### What is Force?\nA force is a push or pull that can:\n- Change the state of motion of an object\n- Change the shape of an object\n- Change the direction of motion\n\n**Unit of Force:** Newton (N)\n\n### Types of Forces:\n1. **Contact Forces** - require physical contact (friction, normal force)\n2. **Non-Contact Forces** - act at a distance (gravity, magnetic force)\n\n### Effects of Force:\n- A stationary ball moves when kicked (force changes state of rest)\n- A moving ball stops when you catch it (force changes state of motion)\n- Clay changes shape when pressed (force changes shape)\n\n### What is Pressure?\nPressure is the force acting per unit area.\n\n**Formula:** Pressure = Force / Area\n**P = F/A**\n\n**Unit of Pressure:** Pascal (Pa) = N/m²\n\n### Examples:\n1. A sharp knife cuts better than a blunt one - same force over smaller area = more pressure\n2. Camels have flat feet - large area = less pressure on sand\n3. Nails have sharp points - small area = more pressure to enter wood\n\n### Atmospheric Pressure:\nThe air around us exerts pressure called atmospheric pressure.\n1 atm = 101,325 Pa\n\n### Liquid Pressure:\nLiquids exert pressure on the walls of container and objects submerged in them.',
  '## బలం మరియు పీడనం\n\n### బలం అంటే ఏమిటి?\nబలం అనేది ఒక నెట్టడం లేదా లాగడం, ఇది:\n- వస్తువు యొక్క చలన స్థితిని మార్చగలదు\n- వస్తువు యొక్క ఆకారాన్ని మార్చగలదు\n- చలన దిశను మార్చగలదు\n\n**బల ప్రమాణం:** న్యూటన్ (N)\n\n### పీడనం అంటే ఏమిటి?\nపీడనం అంటే ప్రతి యూనిట్ వైశాల్యంపై పనిచేసే బలం.\n\n**సూత్రం:** పీడనం = బలం / వైశాల్యం\n**P = F/A**\n\n**పీడన ప్రమాణం:** పాస్కల్ (Pa) = N/m²\n\n### ఉదాహరణలు:\n1. పదునైన కత్తి మొద్దుబారిన దానికంటే బాగా కోస్తుంది - తక్కువ వైశాల్యంలో అదే బలం = ఎక్కువ పీడనం\n2. ఒంటెలకు చదునైన పాదాలు ఉంటాయి - పెద్ద వైశాల్యం = ఇసుకపై తక్కువ పీడనం\n3. గోళ్ళకు పదునైన చివరలు ఉంటాయి - చిన్న వైశాల్యం = కలపలోకి వెళ్ళడానికి ఎక్కువ పీడనం',
  'BILINGUAL', 'MEDIUM',
  'Define force and its effects; Calculate pressure using formula; Apply pressure concepts to daily life',
  45, 1, 1
);

-- ============================================================
-- Sample Quizzes
-- ============================================================
INSERT INTO quizzes (quiz_title, quiz_title_telugu, class_id, subject_id, topic_id, lesson_id, description, difficulty_level, total_questions, passing_score, time_limit_minutes, created_by) VALUES
('Rational Numbers Quiz', 'భిన్నాంక సంఖ్యల క్విజ్', 3, 1, 1, 1, 'Test your understanding of rational numbers', 'EASY', 5, 60, 10, 1),
('Linear Equations Quiz', 'రేఖీయ సమీకరణాల క్విజ్', 3, 1, 2, 2, 'Test your understanding of linear equations', 'MEDIUM', 5, 60, 15, 1),
('Force and Pressure Quiz', 'బలం మరియు పీడనం క్విజ్', 3, 2, 20, 3, 'Test your understanding of force and pressure', 'MEDIUM', 5, 60, 10, 1);

-- ============================================================
-- Sample Questions - Rational Numbers Quiz
-- ============================================================
INSERT INTO questions (quiz_id, topic_id, question_text, question_text_telugu, option_a, option_b, option_c, option_d, option_a_telugu, option_b_telugu, option_c_telugu, option_d_telugu, correct_option, explanation, explanation_telugu, difficulty_level, marks) VALUES
(1, 1, 'Which of the following is a rational number?', 'కింది వాటిలో భిన్నాంక సంఖ్య ఏది?', '√2', '√3', '3/4', 'π', '√2', '√3', '3/4', 'π', 'C', '3/4 is rational because it can be written as p/q where p=3, q=4', '3/4 భిన్నాంకం ఎందుకంటే దాన్ని p/q రూపంలో రాయవచ్చు (p=3, q=4)', 'EASY', 1),
(1, 1, 'What is the additive inverse of -3/5?', '-3/5 యొక్క సంకలన విలోమం ఏమిటి?', '-3/5', '3/5', '5/3', '-5/3', '-3/5', '3/5', '5/3', '-5/3', 'B', 'The additive inverse of -3/5 is 3/5 because (-3/5) + (3/5) = 0', '-3/5 యొక్క సంకలన విలోమం 3/5 ఎందుకంటే (-3/5) + (3/5) = 0', 'EASY', 1),
(1, 1, 'Which property is shown: 1/2 + 1/3 = 1/3 + 1/2?', '1/2 + 1/3 = 1/3 + 1/2 ఏ లక్షణాన్ని చూపిస్తుంది?', 'Associative', 'Distributive', 'Commutative', 'Closure', 'సహచర', 'పంచక', 'వినిమయ', 'సంవృత', 'C', 'This shows the commutative property: a + b = b + a', 'ఇది వినిమయ లక్షణాన్ని చూపిస్తుంది: a + b = b + a', 'EASY', 1),
(1, 1, 'Is 0 a rational number?', '0 భిన్నాంక సంఖ్య అవుతుందా?', 'Yes, 0 = 0/1', 'No, 0 is natural', 'No, 0 is irrational', 'Cannot determine', 'అవును, 0 = 0/1', 'కాదు, 0 సహజ సంఖ్య', 'కాదు, 0 అకరణీయం', 'నిర్ణయించలేము', 'A', '0 is rational because it can be written as 0/1', '0 భిన్నాంకం ఎందుకంటే దాన్ని 0/1 గా రాయవచ్చు', 'EASY', 1),
(1, 1, 'Between any two rational numbers, how many rational numbers exist?', 'ఏదైనా రెండు భిన్నాంక సంఖ్యల మధ్య ఎన్ని భిన్నాంక సంఖ్యలు ఉంటాయి?', 'None', 'Finite number', 'Exactly one', 'Infinitely many', 'ఏమీ ఉండవు', 'పరిమిత సంఖ్య', 'సరిగ్గా ఒకటి', 'అనంతం', 'D', 'Between any two rational numbers, there are infinitely many rational numbers', 'ఏదైనా రెండు భిన్నాంక సంఖ్యల మధ్య అనంతమైన భిన్నాంక సంఖ్యలు ఉంటాయి', 'EASY', 1);

-- ============================================================
-- Linear Equations Questions
-- ============================================================
INSERT INTO questions (quiz_id, topic_id, question_text, question_text_telugu, option_a, option_b, option_c, option_d, correct_option, explanation, difficulty_level, marks) VALUES
(2, 2, 'Solve: 2x + 5 = 13. Find x.', '2x + 5 = 13ని సాధించండి. x విలువ ఏమిటి?', 'x = 3', 'x = 4', 'x = 5', 'x = 6', 'B', '2x = 13 - 5 = 8, so x = 4', 'MEDIUM', 1),
(2, 2, 'Solve: 3x - 7 = 14. Find x.', '3x - 7 = 14ని సాధించండి.', 'x = 5', 'x = 7', 'x = 9', 'x = 11', 'B', '3x = 14 + 7 = 21, so x = 7', 'MEDIUM', 1),
(2, 2, 'If 5x + 3 = 23, what is the value of x?', '5x + 3 = 23 అయితే x విలువ ఏమిటి?', 'x = 3', 'x = 4', 'x = 5', 'x = 6', 'B', '5x = 23 - 3 = 20, so x = 4', 'MEDIUM', 1),
(2, 2, 'Which equation has solution x = 3?', 'x = 3 సమాధానం ఉన్న సమీకరణం ఏది?', '2x + 1 = 5', '3x - 2 = 7', '4x + 1 = 13', 'x + 5 = 9', 'C', '4(3) + 1 = 12 + 1 = 13 ✓', 'MEDIUM', 1),
(2, 2, 'A number multiplied by 4 gives 28. The linear equation is:', 'ఒక సంఖ్యను 4తో హెచ్చించగా 28 వస్తుంది. రేఖీయ సమీకరణం:', '4 + x = 28', '4x = 28', 'x/4 = 28', '4 - x = 28', 'B', 'Let number be x: 4x = 28, so x = 7', 'MEDIUM', 1);

-- ============================================================
-- Force and Pressure Questions
-- ============================================================
INSERT INTO questions (quiz_id, topic_id, question_text, question_text_telugu, option_a, option_b, option_c, option_d, correct_option, explanation, difficulty_level, marks) VALUES
(3, 20, 'What is the SI unit of pressure?', 'పీడనం యొక్క SI ప్రమాణం ఏమిటి?', 'Newton', 'Pascal', 'Joule', 'Watt', 'B', 'The SI unit of pressure is Pascal (Pa)', 'EASY', 1),
(3, 20, 'Pressure = Force / ?', 'పీడనం = బలం / ?', 'Mass', 'Volume', 'Area', 'Density', 'C', 'Pressure = Force / Area (P = F/A)', 'EASY', 1),
(3, 20, 'Why does a sharp knife cut better than a blunt one?', 'పదునైన కత్తి మొద్దుబారిన దానికంటే ఎందుకు బాగా కోస్తుంది?', 'More force', 'Smaller area, more pressure', 'Larger area, less pressure', 'Different material', 'B', 'Sharp knife has smaller contact area, creating more pressure for same force', 'MEDIUM', 1),
(3, 20, 'Atmospheric pressure at sea level is approximately:', 'సముద్ర మట్టంలో వాయుమండల పీడనం సుమారుగా:', '101 Pa', '1013 Pa', '101325 Pa', '10132500 Pa', 'C', 'Standard atmospheric pressure is 101,325 Pa or 1 atm', 'MEDIUM', 1),
(3, 20, 'Camels can walk easily on sand because they have:', 'ఒంటెలు ఇసుకపై సులభంగా నడవగలవు ఎందుకంటే వాటికి:', 'Sharp nails', 'Large flat feet', 'Small feet', 'Heavy body', 'B', 'Large flat feet distribute weight over larger area, reducing pressure on sand', 'EASY', 1);

-- ============================================================
-- Sample Learning Progress
-- ============================================================
INSERT INTO learning_progress (student_id, topic_id, lesson_id, status, lesson_completed, quiz_attempted, best_quiz_score, attempts_count, last_accessed_at, lesson_completed_at) VALUES
(1, 1, 1, 'COMPLETED', TRUE, TRUE, 80.00, 2, NOW(), NOW()),
(1, 2, 2, 'IN_PROGRESS', TRUE, TRUE, 60.00, 1, NOW(), NOW()),
(2, 1, 1, 'COMPLETED', TRUE, TRUE, 100.00, 1, NOW(), NOW()),
(2, 2, 2, 'COMPLETED', TRUE, TRUE, 80.00, 2, NOW(), NOW()),
(3, 1, 1, 'IN_PROGRESS', TRUE, TRUE, 40.00, 3, NOW(), NULL),
(4, 1, 1, 'NOT_STARTED', FALSE, FALSE, 0.00, 0, NOW(), NULL),
(5, 20, 3, 'COMPLETED', TRUE, TRUE, 60.00, 1, NOW(), NOW());

-- ============================================================
-- Sample Quiz Attempts
-- ============================================================
INSERT INTO quiz_attempts (student_id, quiz_id, topic_id, total_questions, correct_answers, score_percentage, time_taken_seconds, is_passed, started_at, completed_at) VALUES
(1, 1, 1, 5, 4, 80.00, 420, TRUE, DATE_SUB(NOW(), INTERVAL 7 DAY), DATE_SUB(NOW(), INTERVAL 7 DAY)),
(1, 2, 2, 5, 3, 60.00, 600, TRUE, DATE_SUB(NOW(), INTERVAL 3 DAY), DATE_SUB(NOW(), INTERVAL 3 DAY)),
(2, 1, 1, 5, 5, 100.00, 300, TRUE, DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 5 DAY)),
(2, 2, 2, 5, 4, 80.00, 500, TRUE, DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY)),
(3, 1, 1, 5, 2, 40.00, 720, FALSE, DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),
(5, 3, 20, 5, 3, 60.00, 450, TRUE, DATE_SUB(NOW(), INTERVAL 4 DAY), DATE_SUB(NOW(), INTERVAL 4 DAY));

-- ============================================================
-- Sample Recommendations
-- ============================================================
INSERT INTO lesson_recommendations (student_id, topic_id, lesson_id, quiz_id, recommendation_type, reason, reason_telugu, priority_score) VALUES
(3, 1, 1, 1, 'REVISION', 'You scored 40% in Rational Numbers quiz. Please revise this topic.', 'మీరు భిన్నాంక సంఖ్యల క్విజ్‌లో 40% స్కోర్ చేశారు. ఈ అంశాన్ని మళ్ళీ చదవండి.', 90.00),
(3, 1, 1, 1, 'PRACTICE', 'Practice more questions on Rational Numbers to improve your score.', 'మీ స్కోర్‌ను మెరుగుపరచుకోవడానికి భిన్నాంక సంఖ్యలపై మరిన్ని ప్రశ్నలు అభ్యసించండి.', 85.00),
(1, 9, NULL, NULL, 'NEXT_TOPIC', 'You have mastered Rational Numbers. Ready to learn Algebraic Expressions!', 'మీరు భిన్నాంక సంఖ్యలు నేర్చుకున్నారు. బీజగణిత వ్యక్తీకరణలు నేర్చుకోవడానికి సిద్ధంగా ఉన్నారు!', 70.00),
(5, 20, 3, 3, 'REVISION', 'Your score of 60% in Force and Pressure needs improvement. Try revising!', 'బలం మరియు పీడనంలో మీ 60% స్కోర్‌ను మెరుగుపరచాలి. మళ్ళీ చదవండి!', 75.00);

-- Note: Default password for all users is 'password123' (BCrypt hashed)
-- To generate BCrypt hash: use Spring Security BCryptPasswordEncoder
-- or online: https://bcrypt-generator.com/ with 10 rounds
