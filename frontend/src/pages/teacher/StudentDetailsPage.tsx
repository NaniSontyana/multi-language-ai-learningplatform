import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import { teacherApi } from '../../services/api';

export default function StudentDetailsPage() {
  const { id } = useParams();
  const { language } = useAuth();
  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const isTelugu = language === 'TELUGU';

  useEffect(() => {
    teacherApi.getStudentDetails(parseInt(id!))
      .then(res => setDetails(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div className="loading-container"><div className="spinner" /></div>
      </main>
    </div>
  );

  if (!details) return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div className="empty-state"><h3>Student record not found</h3></div>
      </main>
    </div>
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter">
        <Link to="/teacher/students" className="btn btn-secondary btn-sm" style={{ marginBottom: 16 }}>
          ← {t('back', language)}
        </Link>

        {/* Profile Card */}
        <div className="card" style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>{details.name}</h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem' }}>
              📧 {details.email} | 📍 {details.village}, {details.district} | 🏫 {details.schoolName}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: details.averageScore < 50 ? 'var(--color-danger)' : 'var(--color-success)' }}>
              {Math.round(details.averageScore)}%
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>Overall Average</div>
          </div>
        </div>

        {/* Weak Topics */}
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: 12, color: 'var(--color-danger)' }}>
            ⚠️ {t('weakTopics', language)}
          </h3>
          {(details.weakTopics || []).length === 0 ? (
            <p style={{ color: 'var(--color-success)' }}>No weak topics identified! Solid grasp of syllabus.</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
              {details.weakTopics.map((w: any) => (
                <div key={w.id} style={{ padding: 12, borderRadius: 8, background: '#fef2f2', border: '1px solid #fecaca' }}>
                  <div style={{ fontWeight: 600 }}>{w.topic?.topicName}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginTop: 4 }}>
                    Best score: <span style={{ fontWeight: 700, color: 'var(--color-danger)' }}>{w.bestQuizScore}%</span> ({w.attemptsCount} attempts)
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quiz History */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: 16 }}>✏️ {t('quizHistory', language)}</h3>
          {(details.quizHistory || []).length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)' }}>No quiz attempts yet.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
                    <th style={{ padding: '10px 12px' }}>Quiz</th>
                    <th style={{ padding: '10px 12px' }}>Topic</th>
                    <th style={{ padding: '10px 12px' }}>Score</th>
                    <th style={{ padding: '10px 12px' }}>Status</th>
                    <th style={{ padding: '10px 12px' }}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {details.quizHistory.map((qa: any) => (
                    <tr key={qa.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                      <td style={{ padding: '10px 12px', fontWeight: 500 }}>{qa.quiz?.quizTitle}</td>
                      <td style={{ padding: '10px 12px' }}>{qa.topic?.topicName}</td>
                      <td style={{ padding: '10px 12px', fontWeight: 700, color: qa.isPassed ? 'var(--color-success)' : 'var(--color-danger)' }}>
                        {Math.round(qa.scorePercentage)}%
                      </td>
                      <td style={{ padding: '10px 12px' }}>
                        <span className={`badge badge-${qa.isPassed ? 'success' : 'danger'}`}>
                          {qa.isPassed ? 'PASSED' : 'FAILED'}
                        </span>
                      </td>
                      <td style={{ padding: '10px 12px', color: 'var(--color-text-secondary)' }}>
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
