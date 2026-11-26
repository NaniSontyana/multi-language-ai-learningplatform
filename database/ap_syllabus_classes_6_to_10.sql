-- ============================================================
-- Complete Andhra Pradesh State Board Syllabus (Classes 6 to 10)
-- All Subjects: Mathematics, Science, Social Studies, English
-- Bilingual: English and Telugu
-- ============================================================

USE learning_platform;

-- Disable foreign key checks for clean insertion
SET FOREIGN_KEY_CHECKS = 0;

-- 1. Ensure Classes 6 to 10 exist
INSERT INTO classes (id, class_name, class_grade, description) VALUES
(1, 'Class 6', 6, 'Andhra Pradesh State Board - Class 6 (ఆరవ తరగతి)'),
(2, 'Class 7', 7, 'Andhra Pradesh State Board - Class 7 (ఏడవ తరగతి)'),
(3, 'Class 8', 8, 'Andhra Pradesh State Board - Class 8 (ఎనిమిదవ తరగతి)'),
(4, 'Class 9', 9, 'Andhra Pradesh State Board - Class 9 (తొమ్మిదవ తరగతి)'),
(5, 'Class 10', 10, 'Andhra Pradesh State Board - Class 10 SSC (పదవ తరగతి)')
ON DUPLICATE KEY UPDATE class_name=VALUES(class_name), description=VALUES(description);

-- 2. Subjects across all classes (6 to 10)
-- Class 6 (id: 1)
INSERT INTO subjects (id, subject_name, subject_name_telugu, class_id, description, description_telugu) VALUES
(101, 'Mathematics', 'గణితం', 1, 'Class 6 Mathematics - AP State Board', 'తరగతి 6 గణిత శాస్త్రం'),
(102, 'General Science', 'సాధారణ శాస్త్రం', 1, 'Class 6 General Science - AP State Board', 'తరగతి 6 సాధారణ శాస్త్రం'),
(103, 'Social Studies', 'సాంఘిక శాస్త్రం', 1, 'Class 6 Social Studies - AP State Board', 'తరగతి 6 సాంఘిక శాస్త్రం'),
(104, 'English', 'ఇంగ్లీషు', 1, 'Class 6 English - AP State Board', 'తరగతి 6 ఆంగ్ల భాష');

-- Class 7 (id: 2)
INSERT INTO subjects (id, subject_name, subject_name_telugu, class_id, description, description_telugu) VALUES
(201, 'Mathematics', 'గణితం', 2, 'Class 7 Mathematics - AP State Board', 'తరగతి 7 గణిత శాస్త్రం'),
(202, 'General Science', 'సాధారణ శాస్త్రం', 2, 'Class 7 General Science - AP State Board', 'తరగతి 7 సాధారణ శాస్త్రం'),
(203, 'Social Studies', 'సాంఘిక శాస్త్రం', 2, 'Class 7 Social Studies - AP State Board', 'తరగతి 7 సాంఘిక శాస్త్రం'),
(204, 'English', 'ఇంగ్లీషు', 2, 'Class 7 English - AP State Board', 'తరగతి 7 ఆంగ్ల భాష');

-- Class 8 (id: 3)
INSERT INTO subjects (id, subject_name, subject_name_telugu, class_id, description, description_telugu) VALUES
(301, 'Mathematics', 'గణితం', 3, 'Class 8 Mathematics - AP State Board', 'తరగతి 8 గణిత శాస్త్రం'),
(302, 'Physical Science', 'భౌతిక రసాయన శాస్త్రం', 3, 'Class 8 Physical Science - AP State Board', 'తరగతి 8 భౌతిక రసాయన శాస్త్రం'),
(303, 'Biological Science', 'జీవ శాస్త్రం', 3, 'Class 8 Biological Science - AP State Board', 'తరగతి 8 జీవ శాస్త్రం'),
(304, 'Social Studies', 'సాంఘిక శాస్త్రం', 3, 'Class 8 Social Studies - AP State Board', 'తరగతి 8 సాంఘిక శాస్త్రం'),
(305, 'English', 'ఇంగ్లీషు', 3, 'Class 8 English - AP State Board', 'తరగతి 8 ఆంగ్ల భాష');

-- Class 9 (id: 4)
INSERT INTO subjects (id, subject_name, subject_name_telugu, class_id, description, description_telugu) VALUES
(401, 'Mathematics', 'గణితం', 4, 'Class 9 Mathematics - AP State Board', 'తరగతి 9 గణిత శాస్త్రం'),
(402, 'Physical Science', 'భౌతిక రసాయన శాస్త్రం', 4, 'Class 9 Physical Science - AP State Board', 'తరగతి 9 భౌతిక రసాయన శాస్త్రం'),
(403, 'Biological Science', 'జీవ శాస్త్రం', 4, 'Class 9 Biological Science - AP State Board', 'తరగతి 9 జీవ శాస్త్రం'),
(404, 'Social Studies', 'సాంఘిక శాస్త్రం', 4, 'Class 9 Social Studies - AP State Board', 'తరగతి 9 సాంఘిక శాస్త్రం'),
(405, 'English', 'ఇంగ్లీషు', 4, 'Class 9 English - AP State Board', 'తరగతి 9 ఆంగ్ల భాష');

-- Class 10 (id: 5 - SSC)
INSERT INTO subjects (id, subject_name, subject_name_telugu, class_id, description, description_telugu) VALUES
(501, 'Mathematics', 'గణితం', 5, 'Class 10 Mathematics - AP SSC Board', 'తరగతి 10 గణిత శాస్త్రం (SSC)'),
(502, 'Physical Science', 'భౌతిక రసాయన శాస్త్రం', 5, 'Class 10 Physical Science - AP SSC Board', 'తరగతి 10 భౌతిక రసాయన శాస్త్రం'),
(503, 'Biological Science', 'జీవ శాస్త్రం', 5, 'Class 10 Biological Science - AP SSC Board', 'తరగతి 10 జీవ శాస్త్రం'),
(504, 'Social Studies', 'సాంఘిక శాస్త్రం', 5, 'Class 10 Social Studies - AP SSC Board', 'తరగతి 10 సాంఘిక శాస్త్రం'),
(505, 'English', 'ఇంగ్లీషు', 5, 'Class 10 English - AP SSC Board', 'తరగతి 10 ఆంగ్ల భాష')
ON DUPLICATE KEY UPDATE subject_name=VALUES(subject_name), subject_name_telugu=VALUES(subject_name_telugu);

-- ============================================================
-- 3. Topics for All Classes (6 to 10) - AP State Board Syllabus
-- ============================================================

-- CLASS 6 TOPICS
-- Class 6 Mathematics (101)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(1011, 'Knowing Our Numbers', 'సంఖ్యలను తెలుసుకుందాం', 101, 1, 1, 'Number System', 'EASY', 1),
(1012, 'Whole Numbers', 'పూర్ణ సంఖ్యలు', 101, 1, 2, 'Number System', 'EASY', 2),
(1013, 'Playing with Numbers', 'సంఖ్యలతో ఆడుకుందాం (క.సా.గు & గ.సా.భా)', 101, 1, 3, 'Factors and Multiples', 'MEDIUM', 3),
(1014, 'Basic Geometrical Ideas', 'ప్రాథమిక జ్యామితీయ భావనలు', 101, 1, 4, 'Geometry', 'EASY', 4),
(1015, 'Integers', 'పూర్ణాంకాలు', 101, 1, 5, 'Integers', 'MEDIUM', 5),
(1016, 'Fractions and Decimals', 'భిన్నాలు మరియు దశాంశాలు', 101, 1, 6, 'Fractions', 'MEDIUM', 6);

-- Class 6 General Science (102)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(1021, 'Our Food', 'మన ఆహారం', 102, 1, 1, 'Food and Nutrition', 'EASY', 1),
(1022, 'Components of Food', 'ఆహారంలోని అంశాలు', 102, 1, 2, 'Nutrition', 'EASY', 2),
(1023, 'Separation of Substances', 'పదార్థాలను వేరుచేసే పద్ధతులు', 102, 1, 3, 'Chemistry', 'MEDIUM', 3),
(1024, 'Getting to Know Plants', 'మొక్కల గురించి తెలుసుకుందాం', 102, 1, 4, 'Botany', 'EASY', 4),
(1025, 'Body Movements', 'శరీరంలో కదలికలు', 102, 1, 5, 'Human Anatomy', 'MEDIUM', 5),
(1026, 'Light, Shadows and Reflections', 'కాంతి, నీడలు మరియు పరావర్తనాలు', 102, 1, 6, 'Physics', 'MEDIUM', 6);

-- CLASS 7 TOPICS
-- Class 7 Mathematics (201)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(2011, 'Integers and Operations', 'పూర్ణాంకాలు మరియు వాటి పరిక్రియలు', 201, 2, 1, 'Number System', 'MEDIUM', 1),
(2012, 'Fractions, Decimals and Rational Numbers', 'భిన్నాలు, దశాంశాలు మరియు భిన్నాంకాలు', 201, 2, 2, 'Fractions', 'MEDIUM', 2),
(2013, 'Simple Equations', 'సాధారణ సమీకరణాలు', 201, 2, 3, 'Algebra', 'MEDIUM', 3),
(2014, 'Lines and Angles', 'రేఖలు మరియు కోణాలు', 201, 2, 4, 'Geometry', 'EASY', 4),
(2015, 'The Triangle and Its Properties', 'త్రిభుజాలు మరియు వాటి ధర్మాలు', 201, 2, 5, 'Geometry', 'HARD', 5);

-- Class 7 Science (202)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(2021, 'Nutrition in Plants and Animals', 'మొక్కలు మరియు జంతువులలో పోషణ', 202, 2, 1, 'Biology', 'EASY', 1),
(2022, 'Heat, Temperature and Measurement', 'ఉష్ణం మరియు ఉష్ణోగ్రత కొలతలు', 202, 2, 2, 'Physics', 'MEDIUM', 2),
(2023, 'Acids, Bases and Salts', 'ఆమ్లాలు, క్షారాలు మరియు లవణాలు', 202, 2, 3, 'Chemistry', 'MEDIUM', 3),
(2024, 'Physical and Chemical Changes', 'భౌతిక మరియు రసాయన మార్పులు', 202, 2, 4, 'Chemistry', 'EASY', 4),
(2025, 'Motion and Time', 'చలనం మరియు కాలం', 202, 2, 5, 'Physics', 'MEDIUM', 5);

-- CLASS 8 TOPICS
-- Class 8 Mathematics (301)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(3011, 'Rational Numbers', 'భిన్నాంక సంఖ్యలు', 301, 3, 1, 'Number System', 'EASY', 1),
(3012, 'Linear Equations in One Variable', 'ఒకే చరరాశిలో రేఖీయ సమీకరణాలు', 301, 3, 2, 'Algebra', 'MEDIUM', 2),
(3013, 'Understanding Quadrilaterals', 'చతుర్భుజాలను అర్థం చేసుకోవడం', 301, 3, 3, 'Geometry', 'MEDIUM', 3),
(3014, 'Squares and Square Roots', 'వర్గాలు మరియు వర్గమూలాలు', 301, 3, 4, 'Arithmetic', 'MEDIUM', 4),
(3015, 'Cubes and Cube Roots', 'ఘనాలు మరియు ఘనమూలాలు', 301, 3, 5, 'Arithmetic', 'MEDIUM', 5),
(3016, 'Algebraic Expressions and Identities', 'బీజగణిత సమాసాలు మరియు సర్వసమీకరణాలు', 301, 3, 6, 'Algebra', 'HARD', 6);

-- Class 8 Physical Science (302)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(3021, 'Force and Pressure', 'బలం మరియు పీడనం', 302, 3, 1, 'Physics', 'MEDIUM', 1),
(3022, 'Friction', 'ఘర్షణ', 302, 3, 2, 'Physics', 'EASY', 2),
(3023, 'Synthetic Fibres and Plastics', 'సంశ్లేషిత దారాలు మరియు ప్లాస్టిక్‌లు', 302, 3, 3, 'Chemistry', 'EASY', 3),
(3024, 'Metals and Non-Metals', 'లోహాలు మరియు అలోహాలు', 302, 3, 4, 'Chemistry', 'MEDIUM', 4),
(3025, 'Sound and Wave Motion', 'ధ్వని మరియు తరంగ చలనం', 302, 3, 5, 'Physics', 'HARD', 5);

-- Class 8 Biological Science (303)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(3031, 'Crop Production and Management', 'పంటల ఉత్పత్తి మరియు యాజమాన్యం', 303, 3, 1, 'Agriculture', 'EASY', 1),
(3032, 'Microorganisms: Friend and Foe', 'సూక్ష్మజీవులు: మిత్రులు మరియు శత్రువులు', 303, 3, 2, 'Microbiology', 'MEDIUM', 2),
(3033, 'Cell - Structure and Functions', 'కణం - నిర్మాణం మరియు విధులు', 303, 3, 3, 'Cytology', 'MEDIUM', 3),
(3034, 'Conservation of Plants and Animals', 'మొక్కలు మరియు జంతువుల సంరక్షణ', 303, 3, 4, 'Ecology', 'EASY', 4);

-- CLASS 9 TOPICS
-- Class 9 Mathematics (401)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(4011, 'Real Numbers', 'వాస్తవ సంఖ్యలు', 401, 4, 1, 'Number System', 'MEDIUM', 1),
(4012, 'Polynomials and Factorisation', 'బహుపదులు మరియు కారణాంక విభజన', 401, 4, 2, 'Algebra', 'HARD', 2),
(4013, 'Coordinate Geometry', 'నిరూపక జ్యామితి', 401, 4, 3, 'Coordinate Geometry', 'EASY', 3),
(4014, 'Linear Equations in Two Variables', 'రెండు చరరాశులలో రేఖీయ సమీకరణాలు', 401, 4, 4, 'Algebra', 'MEDIUM', 4),
(4015, 'Triangles and Congruence', 'త్రిభుజాలు మరియు సర్వసమానత్వం', 401, 4, 5, 'Geometry', 'HARD', 5),
(4016, 'Statistics and Probability', 'సాంఖ్యక శాస్త్రం మరియు సంభావ్యత', 401, 4, 6, 'Statistics', 'MEDIUM', 6);

-- Class 9 Physical Science (402)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(4021, 'Matter in Our Surroundings', 'మన చుట్టూ ఉన్న పదార్థం', 402, 4, 1, 'Chemistry', 'EASY', 1),
(4022, 'Motion - Velocity and Acceleration', 'చలనం - వేగం మరియు త్వరణం', 402, 4, 2, 'Physics', 'HARD', 2),
(4023, 'Laws of Motion (Newton Laws)', 'చలన నియమాలు (న్యూటన్ నియమాలు)', 402, 4, 3, 'Physics', 'HARD', 3),
(4024, 'Atoms and Molecules', 'పరమాణువులు మరియు అణువులు', 402, 4, 4, 'Chemistry', 'MEDIUM', 4),
(4025, 'Gravitation and Universal Law', 'గురుత్వాకర్షణ మరియు విశ్వ గురుత్వాకర్షణ నియమం', 402, 4, 5, 'Physics', 'HARD', 5),
(4026, 'Work and Energy', 'పని మరియు శక్తి', 402, 4, 6, 'Physics', 'MEDIUM', 6);

-- Class 9 Biological Science (403)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(4031, 'The Fundamental Unit of Life: Cell', 'జీవుల ప్రాథమిక ప్రమాణం: కణం', 403, 4, 1, 'Cell Biology', 'MEDIUM', 1),
(4032, 'Tissues - Plant and Animal', 'కణజాలాలు - వృక్ష మరియు జంతు', 403, 4, 2, 'Histology', 'MEDIUM', 2),
(4033, 'Diversity in Living Organisms', 'జీవులలో వైవిధ్యం (వర్గీకరణ)', 403, 4, 3, 'Taxonomy', 'HARD', 3),
(4034, 'Why Do We Fall Ill? (Health and Diseases)', 'మనం ఎందుకు అనారోగ్యం పాలవుతాం?', 403, 4, 4, 'Health', 'EASY', 4);

-- CLASS 10 TOPICS (AP SSC BOARD)
-- Class 10 Mathematics (501)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(5011, 'Real Numbers and Euclid Division', 'వాస్తవ సంఖ్యలు మరియు యూక్లిడ్ భాగహార న్యాయం', 501, 5, 1, 'Number System', 'MEDIUM', 1),
(5012, 'Sets and Venn Diagrams', 'సమితులు మరియు వెన్ చిత్రాలు', 501, 5, 2, 'Sets', 'EASY', 2),
(5013, 'Polynomials', 'బహుపదులు', 501, 5, 3, 'Algebra', 'MEDIUM', 3),
(5014, 'Pair of Linear Equations in Two Variables', 'రెండు చరరాశులలో రేఖీయ సమీకరణాల జత', 501, 5, 4, 'Algebra', 'HARD', 4),
(5015, 'Quadratic Equations', 'వర్గ సమీకరణాలు', 501, 5, 5, 'Algebra', 'HARD', 5),
(5016, 'Progressions (AP and GP)', 'శ్రేఢులు (అంక మరియు గుణ శ్రేఢులు)', 501, 5, 6, 'Progressions', 'MEDIUM', 6),
(5017, 'Coordinate Geometry', 'నిరూపక జ్యామితి', 501, 5, 7, 'Geometry', 'MEDIUM', 7),
(5018, 'Similar Triangles', 'సరూప త్రిభుజాలు', 501, 5, 8, 'Geometry', 'HARD', 8),
(5019, 'Trigonometry and Identities', 'త్రికోణమితి మరియు సర్వసమీకరణాలు', 501, 5, 9, 'Trigonometry', 'HARD', 9),
(5020, 'Applications of Trigonometry', 'త్రికోణమితి అనువర్తనాలు (ఎత్తులు మరియు దూరాలు)', 501, 5, 10, 'Trigonometry', 'HARD', 10),
(5021, 'Statistics (Mean, Median, Mode)', 'సాంఖ్యక శాస్త్రం (సగటు, మధ్యగతం, బాహుళకం)', 501, 5, 11, 'Statistics', 'MEDIUM', 11),
(5022, 'Probability', 'సంభావ్యత', 501, 5, 12, 'Probability', 'EASY', 12);

-- Class 10 Physical Science (502)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(5023, 'Reflection of Light at Curved Surfaces', 'వక్రతలాల వద్ద కాంతి పరావర్తనం', 502, 5, 1, 'Optics', 'MEDIUM', 1),
(5024, 'Chemical Reactions and Equations', 'రసాయన చర్యలు మరియు సమీకరణాలు', 502, 5, 2, 'Chemistry', 'MEDIUM', 2),
(5025, 'Acids, Bases and Salts', 'ఆమ్లాలు, క్షారాలు మరియు లవణాలు', 502, 5, 3, 'Chemistry', 'MEDIUM', 3),
(5026, 'Refraction of Light at Curved Surfaces', 'వక్రతలాల వద్ద కాంతి వక్రీభవనం', 502, 5, 4, 'Optics', 'HARD', 4),
(5027, 'Human Eye and Colourful World', 'మానవుని కన్ను మరియు రంగుల ప్రపంచం', 502, 5, 5, 'Optics', 'MEDIUM', 5),
(5028, 'Structure of Atom', 'పరమాణు నిర్మాణం', 502, 5, 6, 'Chemistry', 'HARD', 6),
(5029, 'Classification of Elements: Periodic Table', 'మూలకాల వర్గీకరణ: ఆవర్తన పట్టిక', 502, 5, 7, 'Chemistry', 'HARD', 7),
(5030, 'Chemical Bonding', 'రసాయన బంధం', 502, 5, 8, 'Chemistry', 'HARD', 8),
(5031, 'Electric Current and Ohm Law', 'విద్యుత్ ప్రవాహం మరియు ఓమ్ నియమం', 502, 5, 9, 'Electricity', 'HARD', 9),
(5032, 'Electromagnetism', 'విద్యుదయస్కాంతత్వం', 502, 5, 10, 'Electromagnetism', 'HARD', 10),
(5033, 'Principles of Metallurgy', 'లోహ సంగ్రహణ శాస్త్రం', 502, 5, 11, 'Chemistry', 'MEDIUM', 11),
(5034, 'Carbon and Its Compounds', 'కార్బన్ మరియు దాని సమ్మేళనాలు', 502, 5, 12, 'Organic Chemistry', 'HARD', 12);

-- Class 10 Biological Science (503)
INSERT INTO topics (id, topic_name, topic_name_telugu, subject_id, class_id, chapter_number, chapter_name, difficulty_level, sequence_order) VALUES
(5035, 'Nutrition - The Food Supplying System', 'పోషణ - ఆహార సరఫరా వ్యవస్థ', 503, 5, 1, 'Physiology', 'MEDIUM', 1),
(5036, 'Respiration - The Energy Releasing System', 'శ్వాసక్రియ - శక్తి ఉత్పాదక వ్యవస్థ', 503, 5, 2, 'Physiology', 'MEDIUM', 2),
(5037, 'Transportation - The Circulatory System', 'రవాణా - ప్రసరణ వ్యవస్థ', 503, 5, 3, 'Physiology', 'HARD', 3),
(5038, 'Excretion - The Waste Disposing System', 'విసర్జన - వ్యర్థాల తొలగింపు వ్యవస్థ', 503, 5, 4, 'Physiology', 'MEDIUM', 4),
(5039, 'Coordination - The Linking System', 'నియంత్రణ మరియు సమన్వయం', 503, 5, 5, 'Neurology', 'HARD', 5),
(5040, 'Reproduction - The Generating System', 'ప్రత్యుత్పత్తి - పునరుత్పాదక వ్యవస్థ', 503, 5, 6, 'Biology', 'MEDIUM', 6),
(5041, 'Coordination in Life Processes', 'జీవ క్రియలలో సమన్వయం', 503, 5, 7, 'Biology', 'EASY', 7),
(5042, 'Heredity - From Parent to Progeny', 'అనువంశికత - తరతరాల వారసత్వం', 503, 5, 8, 'Genetics', 'HARD', 8),
(5043, 'Our Environment - Our Concern', 'మన పర్యావరణం - మన బాధ్యత', 503, 5, 9, 'Ecology', 'EASY', 9),
(5044, 'Natural Resources', 'సహజ వనరులు', 503, 5, 10, 'Conservation', 'EASY', 10);

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;
