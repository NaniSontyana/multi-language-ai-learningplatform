import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import { teacherApi } from '../../services/api';

export default function TeacherDashboard() {
  const { user, language } = useAuth();
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const isTelugu = language === 'TELUGU';

  useEffect(() => {
    const teacherId = user?.teacherId || 1;
    teacherApi.getDashboard(teacherId)
      .then(res => setDashboardData(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user?.teacherId]);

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
          <h1 style={{ fontSize: '1.6rem' }}>
            👨‍🏫 {isTelugu ? 'ఉపాధ్యాయుల డాష్‌బోర్డ్' : 'Teacher Dashboard'}
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>
            {isTelugu ? `నమస్కారం ${dashboardData?.teacherName || user?.fullName} గారు! మీ తరగతి అభ్యాస స్థితి:` : `Welcome ${dashboardData?.teacherName || user?.fullName}! Monitor student engagement and support needs.`}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-4" style={{ marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#e8f0fe', color: 'var(--color-primary)' }}>👥</div>
            <div className="stat-info">
              <h3>{dashboardData?.totalStudents || 0}</h3>
              <p>{t('totalStudents2', language)}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#dcfce7', color: 'var(--color-success)' }}>🟢</div>
            <div className="stat-info">
              <h3>{dashboardData?.activeStudents || 0}</h3>
              <p>{isTelugu ? 'క్రియాశీల విద్యార్థులు' : 'Active (7 Days)'}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#fee2e2', color: 'var(--color-danger)' }}>⚠️</div>
            <div className="stat-info">
              <h3>{dashboardData?.studentsNeedingSupportCount || 0}</h3>
              <p>{t('needSupport', language)}</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#fef3c7', color: 'var(--color-warning)' }}>📈</div>
            <div className="stat-info">
              <h3>{dashboardData?.classAverageScore || 0}%</h3>
              <p>{t('averageScore', language)}</p>
            </div>
          </div>
        </div>

        {/* Students Needing Support Alert Box */}
        <div className="card" style={{ marginBottom: 24, borderLeft: '4px solid var(--color-danger)' }}>
          <div className="card-header">
            <h3 style={{ fontSize: '1.1rem', color: 'var(--color-danger)' }}>
              🚨 {t('needSupport', language)} (Score &lt; 50%)
            </h3>
            <Link to="/teacher/students" className="btn btn-secondary btn-sm">
              {t('viewDetails', language)}
            </Link>
          </div>
          {(dashboardData?.studentsNeedingSupport || []).length === 0 ? (
            <p style={{ color: 'var(--color-success)', fontWeight: 500 }}>
              🎉 {isTelugu ? 'ప్రస్తుతం అదనపు మద్దతు అవసరమైన విద్యార్థులు ఎవరూ లేరు!' : 'All students are performing above 50%! Great progress.'}
            </p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
              {dashboardData.studentsNeedingSupport.map((s: any) => (
                <div key={s.studentId} style={{ padding: 12, background: '#fef2f2', borderRadius: 8, border: '1px solid #fecaca' }}>
                  <div style={{ fontWeight: 600 }}>{s.name}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginTop: 2 }}>
                    📍 {s.village || 'AP Rural'} • Avg: <span style={{ color: 'var(--color-danger)', fontWeight: 700 }}>{Math.round(s.averageScore)}%</span>
                  </div>
                  <Link to={`/teacher/student/${s.studentId}`} className="btn btn-danger btn-sm" style={{ marginTop: 8, fontSize: '0.75rem', padding: '4px 10px' }}>
                    {isTelugu ? 'సమీక్షించండి' : 'Review Student'}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Link to="/teacher/students" className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: '2.5rem' }}>📋</span>
            <div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>{isTelugu ? 'పూర్తి విద్యార్థుల జాబితా & పనితీరు' : 'Student Performance List'}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                {isTelugu ? 'ప్రతి విద్యార్థి పురోగతి, బలహీనమైన అంశాలు మరియు క్విజ్ స్కోర్‌లు చూడండి' : 'Detailed individual insights, weak topics, and intervention records.'}
              </p>
            </div>
          </Link>
          <Link to="/student/lessons" className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: '2.5rem' }}>📚</span>
            <div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>{isTelugu ? 'పాఠ్యాంశాలు & క్విజ్‌ల సమీక్ష' : 'Manage & View Lessons'}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                {isTelugu ? 'AP స్టేట్ బోర్డు సిలబస్ ఆధారంగా పాఠ్యాంశాలను పరిశీలించండి' : 'Review syllabus modules and learning material available for students.'}
              </p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
