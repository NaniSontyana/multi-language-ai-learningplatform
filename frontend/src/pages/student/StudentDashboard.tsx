import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import { progressApi, recommendationApi, quizApi } from '../../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function StudentDashboard() {
  const { user, language } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [topicPerformance, setTopicPerformance] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.studentId) return;

    Promise.all([
      progressApi.getStats(user.studentId).catch(() => ({ data: { data: {} } })),
      recommendationApi.getRecommendations(user.studentId).catch(() => ({ data: { data: [] } })),
      quizApi.getTopicWisePerformance(user.studentId).catch(() => ({ data: { data: [] } })),
    ]).then(([statsRes, recRes, perfRes]) => {
      setStats(statsRes.data.data);
      setRecommendations(recRes.data.data || []);

      // Format topic performance for chart
      const perfData = (perfRes.data.data || []).slice(0, 6).map((row: any[]) => ({
        topic: row[1] ? String(row[1]).substring(0, 15) + '...' : 'Topic',
        score: row[2] ? Math.round(Number(row[2])) : 0,
      }));
      setTopicPerformance(perfData);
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

  const isTelugu = language === 'TELUGU';

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: '1.6rem' }}>
            {t('welcomeBack', language)}, <span style={{ color: 'var(--color-primary)' }}>{user?.fullName.split(' ')[0]}</span>! 👋
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>
            {isTelugu ? 'ఈరోజు ఏమి నేర్చుకుంటారు?' : "What will you learn today?"}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-4" style={{ marginBottom: 24 }}>
          {[
            { icon: '📚', label: t('completedLessons', language), value: stats?.completedLessons || 0, color: '#e8f0fe', iconColor: 'var(--color-primary)' },
            { icon: '📊', label: isTelugu ? 'చదివిన అంశాలు' : 'Topics Studied', value: stats?.totalTopicsStudied || 0, color: '#dcfce7', iconColor: 'var(--color-success)' },
            { icon: '⚠️', label: t('weakTopics', language), value: stats?.weakTopicsCount || 0, color: '#fef3c7', iconColor: 'var(--color-warning)' },
            { icon: '🔄', label: isTelugu ? 'అభ్యాసంలో ఉన్న అంశాలు' : 'In Progress', value: stats?.inProgressTopics || 0, color: '#e0f2fe', iconColor: 'var(--color-info)' },
          ].map((stat, i) => (
            <div key={i} className="stat-card">
              <div className="stat-icon" style={{ background: stat.color, color: stat.iconColor }}>
                {stat.icon}
              </div>
              <div className="stat-info">
                <h3>{stat.value}</h3>
                <p className={isTelugu ? 'telugu' : ''}>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {/* Recommendations */}
          <div className="card">
            <div className="card-header">
              <h3 style={{ fontSize: '1rem' }}>
                ⭐ {t('myRecommendations', language)}
              </h3>
              <Link to="/student/recommendations" style={{ fontSize: '0.8rem' }}>
                {isTelugu ? 'అన్నీ చూడు' : 'View All'}
              </Link>
            </div>
            {recommendations.length === 0 ? (
              <div className="empty-state" style={{ padding: 24 }}>
                <p>{t('noRecommendations', language)}</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {recommendations.slice(0, 4).map((rec: any) => (
                  <div key={rec.id} style={{
                    padding: '10px 14px',
                    borderRadius: 8,
                    background: rec.recommendationType === 'REMEDIAL' ? '#fef2f2' :
                               rec.recommendationType === 'REVISION' ? '#fffbeb' :
                               rec.recommendationType === 'NEXT_TOPIC' ? '#f0fdf4' : '#e0f2fe',
                    border: '1px solid',
                    borderColor: rec.recommendationType === 'REMEDIAL' ? '#fecaca' :
                                rec.recommendationType === 'REVISION' ? '#fde68a' :
                                rec.recommendationType === 'NEXT_TOPIC' ? '#bbf7d0' : '#bae6fd',
                    fontSize: '0.85rem',
                  }}>
                    <div style={{ fontWeight: 600, marginBottom: 2 }}>
                      {rec.recommendationType === 'REMEDIAL' ? '🚨' :
                       rec.recommendationType === 'REVISION' ? '📖' :
                       rec.recommendationType === 'NEXT_TOPIC' ? '🚀' : '✏️'}{' '}
                      {rec.topic?.topicName}
                    </div>
                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.78rem' }} className={isTelugu ? 'telugu' : ''}>
                      {isTelugu ? rec.reasonTelugu : rec.reason}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
              <Link to="/student/lessons" className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
                📚 {isTelugu ? 'పాఠాలు' : 'Lessons'}
              </Link>
              <Link to="/student/ai-tutor" className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
                🤖 AI Tutor
              </Link>
            </div>
          </div>

          {/* Topic Performance Chart */}
          <div className="card">
            <div className="card-header">
              <h3 style={{ fontSize: '1rem' }}>
                📊 {isTelugu ? 'అంశాల వారీ పనితీరు' : 'Topic-wise Performance'}
              </h3>
            </div>
            {topicPerformance.length === 0 ? (
              <div className="empty-state" style={{ padding: 24 }}>
                <p style={{ fontSize: '0.85rem' }}>{isTelugu ? 'ఇంకా క్విజ్ ప్రయత్నాలు లేవు' : 'No quiz attempts yet'}</p>
                <Link to="/student/lessons" className="btn btn-primary btn-sm" style={{ marginTop: 12 }}>
                  {isTelugu ? 'పాఠాలు చదవడం ప్రారంభించండి' : 'Start Learning'}
                </Link>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={topicPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="topic" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(val) => [`${val}%`, 'Score']} />
                  <Bar dataKey="score" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card" style={{ marginTop: 24 }}>
          <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>
            🎯 {isTelugu ? 'త్వరిత చర్యలు' : 'Quick Actions'}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
            {[
              { icon: '📚', label: isTelugu ? 'పాఠాలు చదవు' : 'Read Lessons', path: '/student/lessons' },
              { icon: '✏️', label: isTelugu ? 'క్విజ్ చేయి' : 'Take a Quiz', path: '/student/lessons' },
              { icon: '🤖', label: 'AI Tutor', path: '/student/ai-tutor' },
              { icon: '📥', label: isTelugu ? 'డౌన్‌లోడ్లు' : 'Downloads', path: '/student/downloads' },
              { icon: '📊', label: isTelugu ? 'పురోగతి' : 'My Progress', path: '/student/progress' },
            ].map((action, i) => (
              <Link key={i} to={action.path} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                padding: '20px 12px', border: '1.5px solid var(--color-border)', borderRadius: 10,
                textDecoration: 'none', color: 'var(--color-text-primary)', gap: 8,
                transition: 'all 0.2s', background: 'white', fontSize: '0.85rem', fontWeight: 500,
                textAlign: 'center'
              }}
                onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.background = 'var(--color-primary-light)'; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.background = 'white'; }}
              >
                <span style={{ fontSize: '1.6rem' }}>{action.icon}</span>
                <span className={isTelugu ? 'telugu' : ''}>{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
