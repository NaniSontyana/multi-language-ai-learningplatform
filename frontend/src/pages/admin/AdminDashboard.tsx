import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../services/api';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getDashboard()
      .then(res => setStats(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div className="loading-container"><div className="spinner" /><p>Loading platform metrics...</p></div>
      </main>
    </div>
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: '1.6rem' }}>⚙️ Admin Dashboard</h1>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>
            System overview and management console for AP Learning Platform
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-4" style={{ marginBottom: 24 }}>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#e8f0fe', color: 'var(--color-primary)' }}>🎓</div>
            <div className="stat-info">
              <h3>{stats?.totalStudents || 0}</h3>
              <p>Total Students</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#dcfce7', color: 'var(--color-success)' }}>👨‍🏫</div>
            <div className="stat-info">
              <h3>{stats?.totalTeachers || 0}</h3>
              <p>Total Teachers</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#fef3c7', color: 'var(--color-warning)' }}>📚</div>
            <div className="stat-info">
              <h3>{stats?.totalLessons || 0}</h3>
              <p>Published Lessons</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#f3e8ff', color: '#9333ea' }}>✏️</div>
            <div className="stat-info">
              <h3>{stats?.totalQuizzes || 0}</h3>
              <p>Active Quizzes</p>
            </div>
          </div>
        </div>

        {/* Admin Navigation Tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          <Link to="/admin/users" className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: '2.5rem' }}>👥</span>
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>User Management</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                View, activate or deactivate students and teachers.
              </p>
            </div>
          </Link>
          <Link to="/admin/syllabus" className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: '2.5rem' }}>📄</span>
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Upload Syllabus Document</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                Upload official AP State Board textbook PDFs/TXT for RAG indexing.
              </p>
            </div>
          </Link>
          <Link to="/student/lessons" className="card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: '2.5rem' }}>📖</span>
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Lessons & Quizzes Directory</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                Review class content, question banks, and learning modules.
              </p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
