# Project Report: Multilingual AI Learning Platform for Rural Students
## Andhra Pradesh State Board Education

### Bachelor of Technology / Engineering Final Year Project

---

## 1. Abstract

Rural students in Andhra Pradesh often face distinct educational challenges: limited access to experienced tutors, regional language constraints (Telugu medium versus English medium transition), sporadic internet connectivity, and lack of personalized remedial feedback. 

This project presents the **Multilingual AI Learning Platform for Rural Students**, an end-to-end, full-stack educational system designed specifically around the **Andhra Pradesh State Board syllabus**. The platform incorporates:
1. **Bilingual learning support** in **Telugu and English** across the entire UI, textbook materials, and quiz evaluations.
2. A **Personalized Learning Recommendation Engine** that diagnoses knowledge gaps after each quiz and serves targeted remedial or advanced content.
3. A **RAG-based AI Tutor** using Sentence Transformers and FAISS vector indexing, which strictly uses verified AP syllabus texts to answer doubts via text or voice, preventing hallucinations.
4. **Offline learning architecture** using Progressive Web App (PWA) standards and client-side IndexedDB caching, allowing students in low-connectivity areas to study downloaded lessons and take quizzes offline, which automatically sync once connection is restored.
5. A **Teacher Analytics Dashboard** enabling early identification of at-risk students before term examinations.

---

## 2. Problem Statement

1. **Private Tuition Dependency**: Quality after-school tuition is economically inaccessible or unavailable in remote AP villages.
2. **Language Barrier**: Many students educated in Telugu medium struggle when curriculum transitions to technical terminology in English. A bilingual tutor that bridges both languages is essential.
3. **Unreliable Internet**: Rural schools and households suffer frequent power outages and low-bandwidth mobile networks, rendering cloud-only platforms unusable.
4. **Delayed Intervention**: Teachers in large rural classrooms cannot track individual topic-wise weaknesses in time before final exams.

---

## 3. Technology Stack & Justification

| Layer | Technology | Justification |
|---|---|---|
| **Frontend** | React 18, TypeScript, Vite | Single Page Application with strict type safety and fast rendering. |
| **Offline PWA** | Service Workers, IndexedDB | Caches HTML/CSS/JS and syllabus text locally for offline access. |
| **Backend** | Java 17, Spring Boot 3.2 | Enterprise-grade security, robust transaction handling, and JPA integration. |
| **Database** | MySQL 8.0, Hibernate ORM | ACID-compliant relational storage for student records, scores, and syllabus hierarchy. |
| **AI/ML Engine** | Python 3.10+, FastAPI | High-speed microservice for vector search, embeddings, and recommendations. |
| **Vector Store** | FAISS (Facebook AI Similarity Search) | High-performance sub-millisecond semantic retrieval of textbook chunks. |
| **Embeddings** | `paraphrase-multilingual-MiniLM-L12-v2` | Dense multilingual vector embeddings covering both Telugu and English texts. |
| **Voice Interface**| Web Speech API (`te-IN` & `en-IN`) | Native browser speech recognition and synthesis without costly cloud fees. |

---

## 4. Key Modules & Implementation Details

### 4.1 Recommendation Engine Algorithm
The recommendation engine analyzes individual student performance across quiz attempts. The diagnostic breakdown uses clear threshold logic:
- **Score &lt; 40% (`REMEDIAL`)**: Priority 95/100. System recommends re-reading the fundamental concepts and assigns diagnostic practice.
- **Score 40% – 59% (`REVISION`)**: Priority 80/100. System highlights specific missed question concepts for revision.
- **Score 60% – 74% (`PRACTICE`)**: Priority 65/100. Student passed, but further practice tests are recommended.
- **Score ≥ 75% (`NEXT_TOPIC`)**: Priority 70/100. Student has mastered prerequisites; system suggests advancing to the next sequenced syllabus topic.

### 4.2 Retrieval-Augmented Generation (RAG) Pipeline
1. **Document Ingestion**: Admin uploads approved AP State Board textbook chapters (PDF/TXT).
2. **Text Chunking**: Recursive word-boundary chunking with 500-word segments and 50-word overlaps.
3. **Vector Embedding**: Each chunk is encoded into a 384-dimensional dense vector representation.
4. **FAISS Indexing**: Indexed using `IndexFlatL2` for nearest-neighbor semantic search.
5. **Retrieval**: When a student enters a doubt, the question is embedded and top-3 most relevant textbook chunks are retrieved.
6. **Bilingual Synthesis**: Configured language model answers using the retrieved chunks in simple student-friendly language in the user's preferred language.

---

## 5. Experimental Results & Verification

- **Offline Capability**: Verified that downloaded lessons load in airplane mode with 0 network latency via IndexedDB.
- **Offline Quiz Sync**: Completed quizzes offline; on reconnecting network, the system synced attempts with no duplicates.
- **Telugu Rendering**: Confirmed standard Unicode display with Noto Sans Telugu font without broken character rendering.
- **RAG Accuracy**: Queries regarding "What is a Rational Number?" and "బలం మరియు పీడనం" returned accurate citations from Class 8 Mathematics and Science textbooks.

---

## 6. Conclusion & Future Enhancements

The Multilingual AI Learning Platform demonstrates that modern AI and PWA techniques can bridge the educational divide for rural students. Future enhancements include:
- Collaborative filtering recommendation model activation once student volume exceeds 100 learners.
- On-device local quantized LLMs (e.g. Gemma 2B) for offline AI tutor queries.
- WhatsApp / SMS bot integration for students lacking smartphone access.
