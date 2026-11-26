# Multilingual AI Learning Platform for Rural Students
## Andhra Pradesh State Board Education

[![Java 17](https://img.shields.io/badge/Java-17-orange.svg)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.109-teal.svg)](https://fastapi.tiangolo.com/)
[![FAISS](https://img.shields.io/badge/FAISS-CPU-lightgrey.svg)](https://github.com/facebookresearch/faiss)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-blue.svg)](https://www.mysql.com/)

A comprehensive, production-ready, final-year engineering project built to empower rural students in **Andhra Pradesh** through personalized multilingual education (Telugu and English), adaptive learning recommendations, offline PWA capability, textbook-grounded AI tutoring via RAG, and actionable teacher analytics.

---

## 🌟 Key Features

1. **Multilingual Interface & Content (Telugu & English)**
   - Instant language switching between Telugu (తెలుగు) and English across all UI elements, lessons, quizzes, and AI tutor answers.
   - High-fidelity Telugu Unicode rendering with Noto Sans Telugu typography.
2. **Personalized Learning Recommendation Engine**
   - Transparent rule-based diagnostic algorithm classifying performance into `REMEDIAL` (&lt;40%), `REVISION` (40–59%), `PRACTICE` (60–74%), and `NEXT_TOPIC` (≥75%).
   - Automatic generation of prioritized revision lessons and quizzes after each assessment.
3. **AI Tutor with RAG (Retrieval-Augmented Generation)**
   - Grounded strictly in approved **Andhra Pradesh State Board** syllabus materials.
   - Embeddings created via multilingual Sentence Transformers and indexed in FAISS vector store.
   - Explains academic doubts in simple student-friendly Telugu or English with verified textbook citations.
4. **Voice Interaction (Speech-to-Text & Text-to-Speech)**
   - Speech recognition for Telugu (`te-IN`) and English (`en-IN`) voice queries.
   - Text-to-speech voice narration for lesson reading and doubt responses.
5. **Offline Learning (PWA + IndexedDB)**
   - Installable Progressive Web App.
   - Offline lesson and quiz caching in browser IndexedDB.
   - Automatic background conflict-free synchronization when connectivity is restored.
6. **Teacher & Admin Dashboards**
   - Real-time alerts for struggling students (&lt;50% average score).
   - Topic-wise mastery charts, inactive student tracking, and syllabus document uploading.

---

## 🏗️ System Architecture

```
                    +---------------------------+
                    |    React.js 18 PWA        |
                    | (TypeScript, IndexedDB,   |
                    |  Telugu/English i18n)     |
                    +-------------+-------------+
                                  |
                                  | REST / JSON
                                  v
                    +-------------+-------------+
                    |  Spring Boot 3.2 Backend  |
                    | (Security, JWT, JPA, REST)|
                    +-------+-------------+-----+
                            |             |
           +----------------+             +----------------+
           |                                               |
           v                                               v
+----------+------------+                    +-------------+-------------+
|    MySQL 8 Database   |                    |   Python FastAPI Service  |
| (16 Normalized Tables)|                    | (RAG, FAISS, Sentence-    |
+-----------------------+                    |  Transformers, Recommender|
                                             +---------------------------+
```

---

## 📁 Project Directory Structure

```
multilingual-ai-learning-platform/
├── frontend/                     # React + TypeScript + PWA
│   ├── src/
│   │   ├── components/          # Common, student, teacher, admin UI
│   │   ├── context/             # AuthContext with language toggle
│   │   ├── i18n/                # Complete Telugu/English translation maps
│   │   ├── pages/               # Public, Student, Teacher, Admin pages
│   │   ├── services/            # Axios API clients
│   │   ├── utils/               # IndexedDB offline storage & sync
│   │   └── tests/               # Vitest component tests
│   ├── vite.config.ts           # PWA configuration and proxy
│   └── package.json
│
├── backend/                      # Java 17 + Spring Boot
│   ├── src/main/java/com/learningplatform/
│   │   ├── config/              # Security and App configuration
│   │   ├── controller/          # REST endpoints (Auth, Lesson, Quiz, Rec, Tutor)
│   │   ├── dto/                 # Request and Response DTOs
│   │   ├── entity/              # JPA entity classes
│   │   ├── repository/          # Spring Data JPA repositories
│   │   ├── security/            # JWT Token Provider and Filters
│   │   ├── service/             # Business logic & recommendation engine
│   │   └── exception/           # Global exception handler
│   ├── src/main/resources/      # application.properties
│   ├── src/test/java/           # JUnit 5 & Mockito test suite
│   └── pom.xml
│
├── ai-service/                   # Python FastAPI + RAG + FAISS
│   ├── app/
│   │   ├── api/                 # Endpoints (Tutor, Indexing, Recommendations)
│   │   └── services/            # FAISS vector store, text extraction, LLM client
│   ├── tests/                   # Pytest test suite
│   ├── main.py                  # FastAPI app entry
│   └── requirements.txt
│
├── database/
│   ├── schema.sql               # MySQL database schema (16 tables)
│   └── sample_data.sql          # AP Board Class 8 Science & Math sample data
│
└── documentation/
    ├── project_report.md        # Complete academic engineering project report
    ├── architecture.md          # Detailed architecture & sequence diagrams
    ├── database_design.md       # ER diagram & schema dictionary
    └── api_documentation.md     # OpenAPI / Swagger specification
```

---

## 🚀 Quick Setup & Installation

### Prerequisites
- Java JDK 17 or higher
- Node.js 18+ and npm
- Python 3.10+
- MySQL Server 8.0+

### Step 1: Database Setup
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/sample_data.sql
```

### Step 2: Run Python AI Service
```bash
cd ai-service
python -m venv venv
# On Windows:
.\venv\Scripts\activate
# On Linux/macOS:
# source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
# Edit .env and supply your GOOGLE_API_KEY or OPENAI_API_KEY (or use fallback)
uvicorn main:app --host 0.0.0.0 --port 8001 --reload
```

### Step 3: Run Spring Boot Backend
```bash
cd backend
# Edit src/main/resources/application.properties with your MySQL username/password
mvn clean spring-boot:run
```
Backend runs at `http://localhost:8080/api`

### Step 4: Run React Frontend
```bash
cd frontend
npm install
npm run dev
```
Access the application at `http://localhost:3000`

---

## 👥 Demo User Credentials

All sample accounts use the password: `password123`

| Role | Username | Full Name | Focus |
|---|---|---|---|
| **Student** | `student_arjun` | Arjun Reddy | Class 8, AP Guntur (Telugu) |
| **Student** | `student_priya` | Priya Sharma | Class 8, AP Nellore (English) |
| **Teacher** | `teacher_ravi` | Ravi Kumar | Class 8 Mathematics Teacher |
| **Admin** | `admin` | Platform Admin | Full Platform Management |

---

## 🧪 Testing

### Backend JUnit Tests
```bash
cd backend
mvn test
```

### AI Service Tests
```bash
cd ai-service
pytest tests/
```

### Frontend Tests
```bash
cd frontend
npm run test
```

---

## 📜 License
This project is open-source educational software created for final-year engineering demonstration.
