import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import { recommendationApi } from '../../services/api';

export default function RecommendationsPage() {
  const { user, language } = useAuth();
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const isTelugu = language === 'TELUGU';

  const loadData = () => {
    if (!user?.studentId) return;
    setLoading(true);
    recommendationApi.getRecommendations(user.studentId)
      .then(res => setRecommendations(res.data.data || []))
      .catch(() => setRecommendations([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, [user?.studentId]);

  const handleComplete = async (id: number) => {
    try {
      await recommendationApi.markComplete(id);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDismiss = async (id: number) => {
    try {
      await recommendationApi.dismiss(id);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'REMEDIAL':
        return <span className="badge badge-danger">🚨 {isTelugu ? 'శ్రద్ధ అవసరం' : 'Remedial Support'}</span>;
      case 'REVISION':
        return <span className="badge badge-warning">📖 {isTelugu ? 'పునఃపఠనం' : 'Revision'}</span>;
      case 'PRACTICE':
        return <span className="badge badge-info">✏️ {isTelugu ? 'అభ్యాసం' : 'Practice'}</span>;
      case 'NEXT_TOPIC':
        return <span className="badge badge-success">🚀 {isTelugu ? 'తదుపరి అంశం' : 'Next Topic'}</span>;
      default:
        return <span className="badge badge-primary">{type}</span>;
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: '1.6rem' }}>⭐ {t('myRecommendations', language)}</h1>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>
            {isTelugu
              ? 'మీ క్విజ్ స్కోర్‌ల ఆధారంగా సిఫార్సు చేయబడిన అనుకూల అభ్యాస ప్రణాళిక'
              : 'Adaptive learning path curated for you based on your quiz performance'}
          </p>
        </div>

        {loading ? (
          <div className="loading-container"><div className="spinner" /><p>{t('loading', language)}</p></div>
        ) : recommendations.length === 0 ? (
          <div className="card empty-state">
            <span style={{ fontSize: '3.5rem', marginBottom: 12 }}>🎉</span>
            <h3>{t('noRecommendations', language)}</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: 6 }}>
              {isTelugu ? 'అన్ని పాఠాలు క్విజ్‌లు బాగా పూర్తి చేశారు!' : 'You are all caught up on your revision topics!'}
            </p>
            <Link to="/student/lessons" className="btn btn-primary btn-sm" style={{ marginTop: 16 }}>
              📚 {t('lessons', language)}
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {recommendations.map((rec: any) => (
              <div key={rec.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 280 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    {getTypeBadge(rec.recommendationType)}
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                      Priority: {Math.round(rec.priorityScore)}/100
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }} className={isTelugu ? 'telugu' : ''}>
                    {isTelugu && rec.topic?.topicNameTelugu ? rec.topic.topicNameTelugu : rec.topic?.topicName}
                  </h3>

                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: 10, lineHeight: 1.6 }} className={isTelugu ? 'telugu' : ''}>
                    💡 {isTelugu && rec.reasonTelugu ? rec.reasonTelugu : rec.reason}
                  </p>

                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                    {rec.lesson && <span>📖 {rec.lesson.lessonTitle}</span>}
                    {rec.quiz && <span>✏️ {rec.quiz.quizTitle}</span>}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  {rec.lesson && (
                    <Link to={`/student/lessons/${rec.lesson.id}`} className="btn btn-primary btn-sm">
                      📖 {t('readLesson', language)}
                    </Link>
                  )}
                  {rec.quiz && (
                    <Link to={`/student/quiz/${rec.quiz.id}`} className="btn btn-secondary btn-sm">
                      ✏️ {t('startQuiz', language)}
                    </Link>
                  )}
                  <button onClick={() => handleComplete(rec.id)} className="btn btn-success btn-sm" title="Mark complete">
                    ✓
                  </button>
                  <button onClick={() => handleDismiss(rec.id)} className="btn btn-secondary btn-sm" title="Dismiss">
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
