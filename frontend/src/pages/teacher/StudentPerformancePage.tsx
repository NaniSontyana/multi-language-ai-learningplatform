import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import { teacherApi } from '../../services/api';

export default function StudentPerformancePage() {
  const { user, language } = useAuth();
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const isTelugu = language === 'TELUGU';

  useEffect(() => {
    const teacherId = user?.teacherId || 1;
    teacherApi.getStudents(teacherId)
      .then(res => setStudents(res.data.data || []))
      .catch(() => setStudents([]))
      .finally(() => setLoading(false));
  }, [user?.teacherId]);

  const filtered = students.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.village?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: '1.6rem' }}>👥 {t('myStudents', language)}</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>
              {isTelugu ? 'తరగతి విద్యార్థుల విద్యా పురోగతి మరియు బలహీన అంశాల విశ్లేషణ' : 'Monitor student scores, weak topics, and active participation'}
            </p>
          </div>
          <input
            type="text"
            className="form-input"
            style={{ width: 240 }}
            placeholder={isTelugu ? 'విద్యార్థి పేరు / ఊరు వెతకండి' : 'Search student or village...'}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="loading-container"><div className="spinner" /><p>{t('loading', language)}</p></div>
        ) : filtered.length === 0 ? (
          <div className="card empty-state">
            <span style={{ fontSize: '3rem', marginBottom: 12 }}>👥</span>
            <h3>{t('noDataFound', language)}</h3>
          </div>
        ) : (
          <div className="card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
                  <th style={{ padding: '12px' }}>Name</th>
                  <th style={{ padding: '12px' }}>Location</th>
                  <th style={{ padding: '12px' }}>Average Score</th>
                  <th style={{ padding: '12px' }}>Completed Lessons</th>
                  <th style={{ padding: '12px' }}>Weak Topics</th>
                  <th style={{ padding: '12px' }}>Status</th>
                  <th style={{ padding: '12px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.studentId} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '12px', fontWeight: 600 }}>{s.name}</td>
                    <td style={{ padding: '12px', color: 'var(--color-text-secondary)' }}>
                      {s.village ? `${s.village}, ${s.district}` : s.schoolName || 'AP'}
                    </td>
                    <td style={{ padding: '12px', fontWeight: 700, color: s.averageScore < 50 ? 'var(--color-danger)' : s.averageScore >= 75 ? 'var(--color-success)' : 'var(--color-warning)' }}>
                      {Math.round(s.averageScore || 0)}%
                    </td>
                    <td style={{ padding: '12px' }}>{s.completedLessons || 0}</td>
                    <td style={{ padding: '12px' }}>
                      {s.weakTopicsCount > 0 ? (
                        <span className="badge badge-danger">{s.weakTopicsCount} topics</span>
                      ) : (
                        <span className="badge badge-success">None</span>
                      )}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span className={`badge ${s.isInactive ? 'badge-danger' : 'badge-success'}`}>
                        {s.isInactive ? 'Inactive' : 'Active'}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <Link to={`/teacher/student/${s.studentId}`} className="btn btn-secondary btn-sm">
                        {t('viewDetails', language)}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
