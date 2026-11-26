# Database Design & Schema Dictionary
## Multilingual AI Learning Platform for Rural Students

---

## 1. Entity-Relationship Overview

```mermaid
erDiagram
    users ||--o| students : "has profile"
    users ||--o| teachers : "has profile"
    classes ||--o{ subjects : "contains"
    subjects ||--o{ topics : "contains"
    topics ||--o{ topic_prerequisites : "has"
    topics ||--o{ lessons : "contains"
    topics ||--o{ quizzes : "assessed by"
    quizzes ||--o{ questions : "contains"
    students ||--o{ quiz_attempts : "attempts"
    quiz_attempts ||--o{ student_answers : "details"
    students ||--o{ learning_progress : "tracks"
    students ||--o{ lesson_recommendations : "receives"
    teachers ||--o{ teacher_assignments : "assigned to"
    classes ||--o{ teacher_assignments : "teaches in"
    subjects ||--o{ teacher_assignments : "teaches"
    students ||--o{ offline_sync_records : "syncs"
```

---

## 2. Table Data Dictionary

### 2.1 `users`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | BIGINT | PK, AUTO_INCREMENT | Unique user identifier |
| `username` | VARCHAR(50) | UNIQUE, NOT NULL | Account login handle |
| `email` | VARCHAR(100) | UNIQUE, NOT NULL | User email address |
| `password` | VARCHAR(255) | NOT NULL | BCrypt hashed password |
| `role` | ENUM | NOT NULL | `STUDENT`, `TEACHER`, or `ADMIN` |
| `full_name` | VARCHAR(100) | NOT NULL | User's full display name |
| `phone` | VARCHAR(15) | NULL | Contact mobile number |
| `is_active` | BOOLEAN | DEFAULT TRUE | Active account flag |
| `language_preference` | ENUM | DEFAULT 'ENGLISH' | `TELUGU` or `ENGLISH` |

### 2.2 `students`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | BIGINT | PK, AUTO_INCREMENT | Student identifier |
| `user_id` | BIGINT | FK -> users(id), UNIQUE | Linked user account |
| `class_id` | BIGINT | FK -> classes(id) | Current enrolled class |
| `school_name` | VARCHAR(200)| NULL | School in Andhra Pradesh |
| `village` | VARCHAR(100)| NULL | Village location |
| `district` | VARCHAR(100)| NULL | AP District (e.g., Guntur, Nellore) |

### 2.3 `lessons`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | BIGINT | PK, AUTO_INCREMENT | Lesson identifier |
| `lesson_title` | VARCHAR(300)| NOT NULL | Title in English |
| `lesson_title_telugu` | VARCHAR(600)| NULL | Title in Telugu Unicode |
| `class_id` | BIGINT | FK -> classes(id) | Associated class |
| `subject_id` | BIGINT | FK -> subjects(id) | Associated subject |
| `topic_id` | BIGINT | FK -> topics(id) | Associated syllabus topic |
| `lesson_content` | LONGTEXT | NOT NULL | English Markdown content |
| `lesson_content_telugu`| LONGTEXT | NULL | Telugu Markdown content |
| `difficulty_level` | ENUM | `EASY`,`MEDIUM`,`HARD`| Complexity rating |

### 2.4 `quizzes` & `questions`
- `quizzes`: Stores title, topic association, total question count, passing score percentage (default 50%), and time limit.
- `questions`: Holds bilingual multiple-choice options (`option_a`, `option_a_telugu`, etc.), `correct_option` (`A`,`B`,`C`,`D`), and bilingual explanations.

### 2.5 `quiz_attempts` & `learning_progress`
- `quiz_attempts`: Tracks `student_id`, `score_percentage`, `time_taken_seconds`, and `is_offline_attempt`.
- `learning_progress`: Tracks cumulative completion status per student per topic, best score, and attempt counts.

### 2.6 `lesson_recommendations`
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | BIGINT | PK, AUTO_INCREMENT | Recommendation identifier |
| `student_id` | BIGINT | FK -> students(id) | Target student |
| `topic_id` | BIGINT | FK -> topics(id) | Recommended topic |
| `recommendation_type` | ENUM | NOT NULL | `REMEDIAL`, `REVISION`, `PRACTICE`, `NEXT_TOPIC` |
| `reason` | TEXT | NOT NULL | English explanation for recommendation |
| `reason_telugu` | TEXT | NULL | Telugu explanation for recommendation |
| `priority_score` | DECIMAL(5,2)| DEFAULT 0.00 | Sorting weight (0–100) |
| `is_completed` | BOOLEAN | DEFAULT FALSE | Completion status |
