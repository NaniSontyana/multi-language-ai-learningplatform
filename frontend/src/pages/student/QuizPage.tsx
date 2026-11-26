import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import { quizApi } from '../../services/api';
import { savePendingSync } from '../../utils/indexedDB';
import { isOnline } from '../../utils/offlineSync';

export default function QuizPage() {
  const { id } = useParams();
  const { user, language } = useAuth();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [timer, setTimer] = useState(0);
  const startTimeRef = useRef<number>(Date.now());
  const timerRef = useRef<any>();
  const isTelugu = language === 'TELUGU';

  useEffect(() => {
    const quizId = parseInt(id!);
    Promise.all([
      quizApi.getQuiz(quizId),
      quizApi.getQuestions(quizId)
    ]).then(([quizRes, qRes]) => {
      setQuiz(quizRes.data.data);
      setQuestions(qRes.data.data || []);
      startTimeRef.current = Date.now();
    }).catch(() => {}).finally(() => setLoading(false));

    // Start timer
    timerRef.current = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);

    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [id]);

  const handleSelectAnswer = (questionId: number, option: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length !== questions.length) {
      const unanswered = questions.length - Object.keys(answers).length;
      if (!window.confirm(`${unanswered} question(s) unanswered. Submit anyway?`)) return;
    }

    setSubmitting(true);
    if (timerRef.current) clearInterval(timerRef.current);
    const timeTaken = Math.round((Date.now() - startTimeRef.current) / 1000);

    const submitData = {
      quizId: parseInt(id!),
      studentId: user?.studentId || user?.userId || 1,
      answers: Object.entries(answers).map(([questionId, option]) => ({
        questionId: parseInt(questionId),
        selectedOption: option,
      })),
      timeTakenSeconds: timeTaken,
      isOfflineAttempt: false,
    };

    try {
      const res = await quizApi.submitQuiz(submitData);
      const result = res.data.data;
      navigate(`/student/quiz-result/${result.attemptId}`, { state: { result } });
    } catch (err: any) {
      console.error('Quiz submission error:', err);
      // Fallback: check if we should save offline or calculate locally
      if (!isOnline()) {
        await savePendingSync({
          id: `quiz_${Date.now()}`,
          type: 'QUIZ_ATTEMPT',
          data: submitData,
          createdAt: new Date().toISOString(),
        });
        alert(isTelugu ?
          'క్విజ్ ఆఫ్‌లైన్‌లో సేవ్ చేయబడింది. ఇంటర్నెట్ అందుబాటులోకి వచ్చినప్పుడు సమకాలీకరించబడుతుంది.' :
          'Quiz saved offline. Will sync when internet is available.'
        );
        navigate('/student/dashboard');
      } else {
        const errorMsg = err.response?.data?.message || err.message || 'Error submitting quiz';
        alert(`Failed to submit quiz: ${errorMsg}`);
        setSubmitting(false);
      }
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (loading) return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div className="loading-container"><div className="spinner" /></div>
      </main>
    </div>
  );

  const q = questions[current];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter">
        {/* Quiz Header */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 style={{ fontSize: '1.2rem' }} className={isTelugu ? 'telugu' : ''}>
                {isTelugu && quiz?.quizTitleTelugu ? quiz.quizTitleTelugu : quiz?.quizTitle}
              </h2>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginTop: 4 }}>
                {quiz?.topic?.topicName} •{' '}
                <span className={`badge badge-${(quiz?.difficultyLevel || 'MEDIUM').toLowerCase()}`}>
                  {quiz?.difficultyLevel}
                </span>
              </p>
            </div>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: timer > (quiz?.timeLimitMinutes || 20) * 60 * 0.8 ? 'var(--color-danger)' : 'var(--color-text-primary)' }}>
                  ⏱ {formatTime(timer)}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>Time</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                  {Object.keys(answers).length}/{questions.length}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>Answered</div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="progress-bar" style={{ marginTop: 12 }}>
            <div
              className="progress-fill"
              style={{ width: `${((current + 1) / questions.length) * 100}%` }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: 4 }}>
            <span>Q {current + 1}</span>
            <span>Q {questions.length}</span>
          </div>
        </div>

        {/* Question */}
        {q && (
          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: 8 }}>
                {t('questionOf', language, { current: current + 1, total: questions.length })}
              </div>
              <h3 style={{ fontSize: '1.05rem', lineHeight: 1.6 }} className={isTelugu ? 'telugu' : ''}>
                {isTelugu && q.questionTextTelugu ? q.questionTextTelugu : q.questionText}
              </h3>
            </div>

            <div>
              {['A', 'B', 'C', 'D'].map(opt => {
                const optKey = `option${opt}`;
                const teluguKey = `option${opt}Telugu`;
                const optText = isTelugu && q[teluguKey] ? q[teluguKey] : q[optKey];
                const isSelected = answers[q.id] === opt;

                return (
                  <div
                    key={opt}
                    className={`quiz-option ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleSelectAnswer(q.id, opt)}
                  >
                    <div className={`option-letter ${isSelected ? 'selected' : ''}`}>{opt}</div>
                    <span className={isTelugu ? 'telugu' : ''}>{optText}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            onClick={() => setCurrent(Math.max(0, current - 1))}
            disabled={current === 0}
            className="btn btn-secondary"
          >
            ← {t('prevQuestion', language)}
          </button>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: 32, height: 32, borderRadius: '50%', border: 'none',
                  cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
                  background: i === current ? 'var(--color-primary)' :
                              answers[questions[i]?.id] ? 'var(--color-success)' : 'var(--color-bg)',
                  color: i === current || answers[questions[i]?.id] ? 'white' : 'var(--color-text-secondary)',
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>

          {current < questions.length - 1 ? (
            <button
              onClick={() => setCurrent(Math.min(questions.length - 1, current + 1))}
              className="btn btn-primary"
            >
              {t('nextQuestion', language)} →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="btn btn-success"
            >
              {submitting ? t('loading', language) : `✅ ${t('submitQuiz', language)}`}
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
