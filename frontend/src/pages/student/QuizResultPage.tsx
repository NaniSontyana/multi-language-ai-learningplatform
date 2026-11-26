import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';

export default function QuizResultPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { language } = useAuth();
  const result = state?.result;
  const isTelugu = language === 'TELUGU';

  if (!result) {
    return (
      <div className="dashboard-layout">
        <Sidebar />
        <main className="main-content">
          <div className="empty-state">
            <h3>Result not found</h3>
            <Link to="/student/dashboard" className="btn btn-primary btn-sm" style={{ marginTop: 16 }}>
              Go to Dashboard
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const scoreColor = result.scorePercentage >= 75 ? 'var(--color-success)' :
                     result.scorePercentage >= result.passingScore ? 'var(--color-warning)' :
                     'var(--color-danger)';

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter">
        {/* Score Summary */}
        <div className="card" style={{ textAlign: 'center', marginBottom: 24, padding: 40 }}>
          <div style={{ fontSize: '4rem', marginBottom: 12 }}>
            {result.isPassed ? '🎉' : '📖'}
          </div>
          <h1 style={{ fontSize: '1.4rem', marginBottom: 8 }}>
            {result.isPassed ? t('passed', language) : t('failed', language)}
          </h1>
          <div style={{ fontSize: '3rem', fontWeight: 800, color: scoreColor, marginBottom: 8 }}>
            {Math.round(result.scorePercentage)}%
          </div>
          <div style={{ color: 'var(--color-text-secondary)', marginBottom: 20 }}>
            {result.correctAnswers} / {result.totalQuestions} {isTelugu ? 'సరైనవి' : 'correct'}
          </div>

          <div style={{ padding: 14, background: result.isPassed ? '#f0fdf4' : '#fef2f2', borderRadius: 10, marginBottom: 20 }}>
            <p style={{ color: result.isPassed ? '#166534' : '#991b1b', fontWeight: 500 }}
              className={isTelugu ? 'telugu' : ''}>
              {isTelugu ? result.performanceFeedbackTelugu : result.performanceFeedback}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/student/recommendations" className="btn btn-primary">
              ⭐ {t('myRecommendations', language)}
            </Link>
            <Link to="/student/lessons" className="btn btn-secondary">
              📚 {t('lessons', language)}
            </Link>
          </div>
        </div>

        {/* Detailed Results */}
        <div className="card">
          <h3 style={{ marginBottom: 20 }}>{t('reviewAnswers', language)}</h3>
          {(result.questionResults || []).map((qr: any, i: number) => (
            <div key={qr.questionId} style={{
              padding: 16, borderRadius: 8, marginBottom: 12,
              background: qr.isCorrect ? '#f0fdf4' : '#fef2f2',
              border: `1px solid ${qr.isCorrect ? '#bbf7d0' : '#fecaca'}`,
            }}>
              <div style={{ marginBottom: 10, fontWeight: 500 }}>
                Q{i + 1}. {qr.questionText}
              </div>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 8 }}>
                <div style={{ fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--color-text-secondary)' }}>{t('yourAnswer', language)}: </span>
                  <span style={{ fontWeight: 600, color: qr.isCorrect ? 'var(--color-success)' : 'var(--color-danger)' }}>
                    {qr.selectedOption || 'Not answered'}
                  </span>
                </div>
                {!qr.isCorrect && (
                  <div style={{ fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--color-text-secondary)' }}>{t('correctAnswer', language)}: </span>
                    <span style={{ fontWeight: 600, color: 'var(--color-success)' }}>{qr.correctOption}</span>
                  </div>
                )}
                <span style={{ marginLeft: 'auto', fontWeight: 700, color: qr.isCorrect ? 'var(--color-success)' : 'var(--color-danger)' }}>
                  {qr.isCorrect ? '✅' : '❌'}
                </span>
              </div>
              {qr.explanation && (
                <div style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.7)', borderRadius: 6, fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                  💡 {isTelugu && qr.explanationTelugu ? qr.explanationTelugu : qr.explanation}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
