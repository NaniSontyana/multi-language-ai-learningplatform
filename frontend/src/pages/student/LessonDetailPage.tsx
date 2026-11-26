import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import { lessonApi, quizApi } from '../../services/api';
import { getOfflineLesson } from '../../utils/indexedDB';
import { isOnline } from '../../utils/offlineSync';

export default function LessonDetailPage() {
  const { id } = useParams();
  const { user, language } = useAuth();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState<any>(null);
  const [relatedQuizzes, setRelatedQuizzes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);
  const isTelugu = language === 'TELUGU';

  useEffect(() => {
    const lessonId = parseInt(id!);

    if (isOnline()) {
      lessonApi.getLesson(lessonId)
        .then(async res => {
          const l = res.data.data;
          setLesson(l);
          // Load related quizzes
          if (l.topic?.id) {
            quizApi.getQuizzes({ topicId: l.topic.id })
              .then(qRes => setRelatedQuizzes(qRes.data.data || []))
              .catch(() => {});
          }
        })
        .catch(async () => {
          // Try offline
          const offline = await getOfflineLesson(lessonId);
          if (offline) setLesson(offline);
        })
        .finally(() => setLoading(false));
    } else {
      getOfflineLesson(lessonId).then(offline => {
        if (offline) setLesson(offline);
        setLoading(false);
      });
    }
  }, [id]);

  const handleMarkComplete = async () => {
    if (!user?.studentId || !lesson) return;
    try {
      await lessonApi.markComplete(lesson.id, user.studentId);
      setCompleted(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleReadAloud = () => {
    const content = isTelugu && lesson.lessonContentTelugu ?
      lesson.lessonContentTelugu : lesson.lessonContent || '';
    const cleanText = content.replace(/#+\s/g, '').replace(/\*\*/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText.substring(0, 1000));
    utterance.lang = isTelugu ? 'te-IN' : 'en-IN';
    utterance.rate = 0.9;
    speechSynthesis.speak(utterance);
  };

  if (loading) return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div className="loading-container"><div className="spinner" /></div>
      </main>
    </div>
  );

  if (!lesson) return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div className="empty-state">
          <span style={{ fontSize: '3rem' }}>📚</span>
          <h3>Lesson not found</h3>
          <Link to="/student/lessons" className="btn btn-primary btn-sm" style={{ marginTop: 16 }}>
            Back to Lessons
          </Link>
        </div>
      </main>
    </div>
  );

  const content = isTelugu && lesson.lessonContentTelugu ?
    lesson.lessonContentTelugu : lesson.lessonContent;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter">
        {/* Back button */}
        <Link to="/student/lessons" className="btn btn-secondary btn-sm" style={{ marginBottom: 20 }}>
          ← {t('back', language)}
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24, alignItems: 'flex-start' }}>
          {/* Main Lesson Content */}
          <div>
            <div className="card">
              {/* Lesson Header */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                  <span className={`badge badge-${(lesson.difficultyLevel || 'MEDIUM').toLowerCase()}`}>
                    {isTelugu ?
                      (lesson.difficultyLevel === 'EASY' ? 'సులభం' :
                       lesson.difficultyLevel === 'MEDIUM' ? 'మధ్యస్థం' : 'కష్టం') :
                      lesson.difficultyLevel}
                  </span>
                  {!isOnline() && <span className="badge" style={{ background: '#fef3c7', color: '#b45309' }}>📶 Offline</span>}
                </div>
                <h1 style={{ fontSize: '1.4rem' }} className={isTelugu ? 'telugu' : ''}>
                  {isTelugu && lesson.lessonTitleTelugu ? lesson.lessonTitleTelugu : lesson.lessonTitle}
                </h1>
                {lesson.topic && (
                  <div style={{ color: 'var(--color-text-secondary)', marginTop: 6, fontSize: '0.9rem' }}>
                    📖 {isTelugu && lesson.topic.topicNameTelugu ?
                      lesson.topic.topicNameTelugu : lesson.topic.topicName}
                  </div>
                )}
              </div>

              {/* Learning Objectives */}
              {lesson.learningObjectives && (
                <div style={{ padding: 14, background: '#e8f0fe', borderRadius: 8, marginBottom: 20 }}>
                  <div style={{ fontWeight: 600, color: 'var(--color-primary)', marginBottom: 6 }}>
                    🎯 {t('learningObjectives', language)}
                  </div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
                    {isTelugu && lesson.learningObjectivesTelugu ?
                      lesson.learningObjectivesTelugu : lesson.learningObjectives}
                  </div>
                </div>
              )}

              {/* Controls */}
              <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
                <button onClick={handleReadAloud} className="btn btn-secondary btn-sm">
                  🔊 {t('readAloud', language)}
                </button>
                {!completed ? (
                  <button onClick={handleMarkComplete} className="btn btn-success btn-sm">
                    ✅ {t('markComplete', language)}
                  </button>
                ) : (
                  <span className="badge badge-success" style={{ padding: '8px 14px' }}>
                    ✅ {t('lessonComplete', language)}
                  </span>
                )}
              </div>

              {/* Lesson Content */}
              <div style={{
                lineHeight: 1.9,
                fontSize: '0.95rem',
                color: 'var(--color-text-primary)',
              }} className={isTelugu ? 'telugu' : ''}>
                <ReactMarkdown
                  components={{
                    h2: ({ children }) => <h2 style={{ marginTop: 24, marginBottom: 12, color: 'var(--color-primary)', borderBottom: '2px solid var(--color-primary-light)', paddingBottom: 6 }}>{children}</h2>,
                    h3: ({ children }) => <h3 style={{ marginTop: 18, marginBottom: 8, color: 'var(--color-text-primary)' }}>{children}</h3>,
                    p: ({ children }) => <p style={{ marginBottom: 14 }}>{children}</p>,
                    strong: ({ children }) => <strong style={{ color: 'var(--color-text-primary)' }}>{children}</strong>,
                    ul: ({ children }) => <ul style={{ paddingLeft: 20, marginBottom: 14 }}>{children}</ul>,
                    li: ({ children }) => <li style={{ marginBottom: 4 }}>{children}</li>,
                    code: ({ children }) => <code style={{ background: '#f1f5f9', padding: '2px 6px', borderRadius: 4, fontFamily: 'monospace', fontSize: '0.9em' }}>{children}</code>,
                  }}
                >
                  {content}
                </ReactMarkdown>
              </div>
            </div>
          </div>

          {/* Sidebar Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* AI Tutor */}
            <div className="card" style={{ background: 'linear-gradient(135deg, #e8f0fe 0%, #f8fafc 100%)' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>🤖</div>
              <h4 style={{ marginBottom: 8 }}>AI Tutor</h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginBottom: 12 }} className={isTelugu ? 'telugu' : ''}>
                {isTelugu ? 'ఈ పాఠంపై ప్రశ్నలు అడగండి' : 'Ask questions about this lesson'}
              </p>
              <Link to="/student/ai-tutor" className="btn btn-primary btn-sm btn-full">
                Ask AI Tutor
              </Link>
            </div>

            {/* Related Quizzes */}
            {relatedQuizzes.length > 0 && (
              <div className="card">
                <h4 style={{ marginBottom: 12 }}>✏️ {isTelugu ? 'క్విజ్‌లు' : 'Quizzes'}</h4>
                {relatedQuizzes.map((quiz: any) => (
                  <Link
                    key={quiz.id}
                    to={`/student/quiz/${quiz.id}`}
                    className="btn btn-primary btn-sm btn-full"
                    style={{ marginBottom: 8 }}
                  >
                    {isTelugu && quiz.quizTitleTelugu ? quiz.quizTitleTelugu : quiz.quizTitle}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
