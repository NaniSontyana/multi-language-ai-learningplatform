# REST API Documentation
## Multilingual AI Learning Platform for Rural Students

Base URL: `http://localhost:8080/api`

---

## 1. Authentication Endpoints

### 1.1 Register Student / User
- **Method**: `POST`
- **Path**: `/auth/register`
- **Request Body**:
```json
{
  "username": "student_kiran",
  "email": "kiran@student.aplearning.edu.in",
  "password": "password123",
  "fullName": "Kiran Kumar",
  "phone": "9876543210",
  "role": "STUDENT",
  "languagePreference": "TELUGU",
  "classId": 3,
  "schoolName": "ZP High School Guntur",
  "village": "Mangalagiri",
  "district": "Guntur"
}
```
- **Response**: `200 OK`
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsIn...",
    "tokenType": "Bearer",
    "userId": 10,
    "username": "student_kiran",
    "role": "STUDENT",
    "studentId": 6
  }
}
```

### 1.2 User Login
- **Method**: `POST`
- **Path**: `/auth/login`
- **Request Body**:
```json
{
  "usernameOrEmail": "student_arjun",
  "password": "password123"
}
```

---

## 2. Lessons & Syllabus Endpoints

### 2.1 Get Lessons
- **Method**: `GET`
- **Path**: `/lessons?classId=3&subjectId=1&search=rational`
- **Response**: Array of lesson objects with bilingual titles and descriptions.

### 2.2 Get Single Lesson Detail
- **Method**: `GET`
- **Path**: `/lessons/{id}`

### 2.3 Mark Lesson Complete
- **Method**: `POST`
- **Path**: `/lessons/{id}/complete?studentId={studentId}`

---

## 3. Quiz & Assessment Endpoints

### 3.1 Get Quiz Questions
- **Method**: `GET`
- **Path**: `/quizzes/{quizId}/questions`

### 3.2 Submit Quiz Answers
- **Method**: `POST`
- **Path**: `/quizzes/submit`
- **Request Body**:
```json
{
  "quizId": 1,
  "studentId": 1,
  "answers": [
    { "questionId": 1, "selectedOption": "C" },
    { "questionId": 2, "selectedOption": "B" }
  ],
  "timeTakenSeconds": 320,
  "isOfflineAttempt": false
}
```
- **Response**: Returns calculated score percentage, pass/fail result, and triggers recommendation recalculation.

---

## 4. Personalized Recommendation Endpoints

### 4.1 Get Active Recommendations
- **Method**: `GET`
- **Path**: `/recommendations/student/{studentId}`
- **Response**: Array of active recommendations sorted by priority score.

### 4.2 Complete / Dismiss Recommendation
- **Method**: `PATCH`
- **Path**: `/recommendations/{id}/complete` / `/recommendations/{id}/dismiss`

---

## 5. AI Tutor (RAG) Endpoints

### 5.1 Ask Doubt
- **Method**: `POST`
- **Path**: `/ai-tutor/ask`
- **Request Body**:
```json
{
  "question": "What is atmospheric pressure and what is its unit?",
  "language": "TELUGU",
  "studentId": 1
}
```
- **Response**:
```json
{
  "success": true,
  "data": {
    "answer": "వాతావరణ పీడనం అనగా మన చుట్టూ ఉన్న గాలి కలుగజేసే పీడనం. దీని ప్రామాణిక SI యూనిట్ పాస్కల్ (Pa).",
    "language": "TELUGU",
    "sources": [{ "name": "Class 8 Science Chapter 11 Force and Pressure.pdf" }],
    "is_fallback": false
  }
}
```

---

## 6. Teacher & Admin Endpoints

- `GET /teacher/{teacherId}/dashboard`: Class metrics, active student counts, and struggling student list.
- `GET /teacher/{teacherId}/students`: Student roster with average score and weak topics.
- `GET /admin/dashboard`: Platform counts (total users, lessons, quizzes).
- `POST /admin/syllabus/upload`: Multipart upload for syllabus PDFs and TXT files for FAISS vector indexing.
