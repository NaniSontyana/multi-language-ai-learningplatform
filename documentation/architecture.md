# System Architecture & Diagrams
## Multilingual AI Learning Platform for Rural Students

---

## 1. High-Level Architectural Flow

```mermaid
flowchart TD
    User([Rural Student / Teacher / Admin])
    
    subgraph Frontend [Client Tier - React 18 PWA]
        UI[Responsive UI - Telugu / English]
        IDB[(IndexedDB Offline Store)]
        SW[Service Worker Cache]
        Speech[Web Speech API: te-IN / en-IN]
    end

    subgraph BackendTier [Application Tier - Spring Boot 3.2]
        Gateway[Spring Security & JWT Filter]
        AuthCtrl[Auth Controller]
        LessonCtrl[Lesson Controller]
        QuizCtrl[Quiz Controller]
        RecCtrl[Recommendation Controller]
        TutorCtrl[AI Tutor Proxy Controller]
        TeacherCtrl[Teacher Analytics Controller]
    end

    subgraph DataTier [Persistence Tier]
        MySQL[(MySQL 8.0 Database)]
    end

    subgraph AIServiceTier [AI Microservice Tier - FastAPI]
        RAG[RAG Query Pipeline]
        FAISS[(FAISS Vector Store)]
        Embed[Multilingual Sentence Transformer]
        RecEngine[Rule-based Recommendation Engine]
        LLM[Configurable LLM API / Fallback]
    end

    User <--> UI
    UI <--> IDB
    UI <--> SW
    UI <--> Speech
    UI <-->|REST API / JSON| Gateway

    Gateway --> AuthCtrl
    Gateway --> LessonCtrl
    Gateway --> QuizCtrl
    Gateway --> RecCtrl
    Gateway --> TutorCtrl
    Gateway --> TeacherCtrl

    AuthCtrl --> MySQL
    LessonCtrl --> MySQL
    QuizCtrl --> MySQL
    RecCtrl --> MySQL
    TeacherCtrl --> MySQL

    QuizCtrl -.->|Post-Quiz Trigger| RecCtrl
    TutorCtrl -->|Internal HTTP| RAG
    RecCtrl -->|Performance Data| RecEngine
    
    RAG --> Embed
    Embed --> FAISS
    RAG --> LLM
```

---

## 2. Quiz Attempt & Recommendation Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant Frontend as React PWA
    participant Backend as Spring Boot
    participant DB as MySQL DB
    participant AI as Python AI Service

    Student->>Frontend: Selects Quiz and submits answers
    alt Device is Online
        Frontend->>Backend: POST /api/quizzes/submit (answers, timeTaken)
        Backend->>DB: Save QuizAttempt & calculate scorePercentage
        Backend->>Backend: Update LearningProgress table
        Backend->>Backend: Trigger RecommendationService.generateRecommendations()
        Backend->>DB: Insert LessonRecommendations (REMEDIAL / REVISION / NEXT_TOPIC)
        Backend-->>Frontend: Return QuizResultResponse (score, feedback, recommendations)
        Frontend-->>Student: Display score, feedback, & recommended topics
    else Device is Offline
        Frontend->>Frontend: Save attempt to IndexedDB (pendingSync)
        Frontend-->>Student: Display "Quiz saved offline. Will sync when connected."
        Note over Frontend,Backend: Internet connection restored
        Frontend->>Backend: POST /api/quizzes/submit (isOfflineAttempt=true)
        Backend->>DB: Process score and update progress safely
    end
```

---

## 3. RAG AI Tutor Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant Frontend as React PWA (Telugu/English)
    participant Backend as Spring Boot
    participant AI as Python AI Service
    participant FAISS as FAISS Vector Index
    participant LLM as Language Model API

    Student->>Frontend: Enters query via voice or text ("What is pressure?")
    Frontend->>Backend: POST /api/ai-tutor/ask (question, language=ENGLISH)
    Backend->>AI: POST /ask (question, language)
    AI->>AI: Embed question with Sentence-Transformers
    AI->>FAISS: Query nearest neighbors (top_k = 3)
    FAISS-->>AI: Return relevant AP State Board textbook chunks
    AI->>LLM: Pass prompt [Question + Retrieved Context + Language]
    LLM-->>AI: Return generated simple explanation
    AI-->>Backend: Return { answer, sources, language }
    Backend-->>Frontend: Forward response payload
    Frontend-->>Student: Display response with textbook source citation
    Student->>Frontend: Clicks "Read Aloud" -> Web Speech TTS speaks answer
```
