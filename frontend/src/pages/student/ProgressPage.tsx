import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import { progressApi, quizApi } from '../../services/api';

export default function ProgressPage() {
  const { user, language } = useAuth();
  const [progressList, setProgressList] = useState<any[]>([]);
  const [quizAttempts, setQuizAttempts] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const isTelugu = language === 'TELUGU';

  useEffect(() => {
    if (!user?.studentId) return;

    Promise.all([
      progressApi.getProgress(user.studentId).catch(() => ({ data: { data: [] } })),
      quizApi.getAttempts(user.studentId).catch(() => ({ data: { data: [] } })),
      progressApi.getStats(user.studentId).catch(() => ({ data: { data: {} } })),
    ]).then(([pRes, qRes, sRes]) => {
      setProgressList(pRes.data.data || []);
      setQuizAttempts(qRes.data.data || []);
      setStats(sRes.data.data || {});
    }).finally(() => setLoading(false));
  }, [user?.studentId]);

  if (loading) return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div className="loading-container"><div className="spinner" /><p>{t('loading', language)}</p></div>
      </main>
    </div>
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: '1.6rem' }}>📊 {t('myProgress', language)}</h1>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>
            {isTelugu ? 'మీ అభ్యాస ప్రయాణం మరియు క్విజ్ విజయాల విశ్లేషణ' : 'Overview of your completed lessons, quiz scores, and weak topics'}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-4" style={{ marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#dcfce7', color: 'var(--color-success)' }}>✅</div>
            <div className="stat-info">
              <h3>{stats?.completedLessons || 0}</h3>
              <p>{t('completedLessons', language)}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#e8f0fe', color: 'var(--color-primary)' }}>📚</div>
            <div className="stat-info">
              <h3>{stats?.totalTopicsStudied || 0}</h3>
              <p>{isTelugu ? 'మొత్తం అంశాలు' : 'Topics Explored'}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#fef3c7', color: 'var(--color-warning)' }}>⚠️</div>
            <div className="stat-info">
              <h3>{stats?.weakTopicsCount || 0}</h3>
              <p>{t('weakTopics', language)}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#f3e8ff', color: '#9333ea' }}>📝</div>
            <div className="stat-info">
              <h3>{quizAttempts.length}</h3>
              <p>{isTelugu ? 'క్విజ్ ప్రయత్నాలు' : 'Quiz Attempts'}</p>
            </div>
          </div>
        </div>

        {/* Topic-wise Progress Table */}
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: 16 }}>
            📖 {isTelugu ? 'అంశాల వారీ పురోగతి' : 'Topic-wise Learning Status'}
          </h3>
          {progressList.length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)' }}>{t('noDataFound', language)}</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
                    <th style={{ padding: '10px 12px' }}>{t('topic', language)}</th>
                    <th style={{ padding: '10px 12px' }}>Status</th>
                    <th style={{ padding: '10px 12px' }}>Lesson</th>
                    <th style={{ padding: '10px 12px' }}>Best Score</th>
                    <th style={{ padding: '10px 12px' }}>Attempts</th>
                  </tr>
                </thead>
                <tbody>
                  {progressList.map((p: any) => (
                    <tr key={p.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                      <td style={{ padding: '12px', fontWeight: 500 }} className={isTelugu ? 'telugu' : ''}>
                        {isTelugu && p.topic?.topicNameTelugu ? p.topic.topicNameTelugu : p.topic?.topicName}
                      </td>
                      <td style={{ padding: '12px' }}>
                        <span className={`badge badge-${p.status === 'COMPLETED' ? 'success' : p.status === 'IN_PROGRESS' ? 'warning' : 'info'}`}>
                          {p.status}
                        </span>
                      </td>
                      <td style={{ padding: '12px' }}>{p.lessonCompleted ? '✅ Completed' : '⏳ Incomplete'}</td>
                      <td style={{ padding: '12px', fontWeight: 600 }}>{p.bestQuizScore ? `${p.bestQuizScore}%` : '-'}</td>
                      <td style={{ padding: '12px' }}>{p.attemptsCount || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quiz Attempts History */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: 16 }}>
            ✏️ {t('quizHistory', language)}
          </h3>
          {quizAttempts.length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)' }}>{t('noQuizAttempts', language)}</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
                    <th style={{ padding: '10px 12px' }}>Quiz</th>
                    <th style={{ padding: '10px 12px' }}>Topic</th>
                    <th style={{ padding: '10px 12px' }}>Score</th>
                    <th style={{ padding: '10px 12px' }}>Result</th>
                    <th style={{ padding: '10px 12px' }}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {quizAttempts.map((qa: any) => (
                    <tr key={qa.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                      <td style={{ padding: '12px', fontWeight: 500 }}>{qa.quiz?.quizTitle || 'Quiz'}</td>
                      <td style={{ padding: '12px' }}>{qa.topic?.topicName}</td>
                      <td style={{ padding: '12px', fontWeight: 700, color: qa.isPassed ? 'var(--color-success)' : 'var(--color-danger)' }}>
                        {Math.round(qa.scorePercentage)}% ({qa.correctAnswers}/{qa.totalQuestions})
                      </td>
                      <td style={{ padding: '12px' }}>
                        <span className={`badge badge-${qa.isPassed ? 'success' : 'danger'}`}>
                          {qa.isPassed ? 'PASSED' : 'RETRY'}
                        </span>
                      </td>
                      <td style={{ padding: '12px', color: 'var(--color-text-secondary)' }}>
                        {qa.startedAt ? new Date(qa.startedAt).toLocaleDateString() : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
