import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import LanguageSelector from './LanguageSelector';

interface NavItem {
  label: string;
  path: string;
  icon: string;
}

const studentNav: NavItem[] = [
  { label: 'dashboard', path: '/student/dashboard', icon: '🏠' },
  { label: 'lessons', path: '/student/lessons', icon: '📚' },
  { label: 'quizzes', path: '/student/lessons', icon: '✏️' },
  { label: 'aiTutor', path: '/student/ai-tutor', icon: '🤖' },
  { label: 'recommendations', path: '/student/recommendations', icon: '⭐' },
  { label: 'progress', path: '/student/progress', icon: '📊' },
  { label: 'downloads', path: '/student/downloads', icon: '📥' },
];

const teacherNav: NavItem[] = [
  { label: 'dashboard', path: '/teacher/dashboard', icon: '🏠' },
  { label: 'students', path: '/teacher/students', icon: '👥' },
  { label: 'lessons', path: '/student/lessons', icon: '📚' },
  { label: 'quizzes', path: '/student/lessons', icon: '✏️' },
];

const adminNav: NavItem[] = [
  { label: 'dashboard', path: '/admin/dashboard', icon: '🏠' },
  { label: 'manageUsers', path: '/admin/users', icon: '👥' },
  { label: 'lessons', path: '/student/lessons', icon: '📚' },
  { label: 'quizzes', path: '/student/lessons', icon: '✏️' },
  { label: 'uploadSyllabus', path: '/admin/syllabus', icon: '📄' },
];

export default function Sidebar() {
  const { user, logout, language } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = user?.role === 'STUDENT' ? studentNav :
                   user?.role === 'TEACHER' ? teacherNav : adminNav;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      {/* Logo */}
      <div style={{
        padding: '20px 16px',
        borderBottom: '1px solid var(--color-border)',
        background: 'linear-gradient(135deg, #1a56db 0%, #1e429f 100%)'
      }}>
        <div style={{ color: 'white', fontWeight: 700, fontSize: '1.1rem' }}>
          AP Learning Platform
        </div>
        <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.75rem', marginTop: 4 }}>
          ఆంధ్రప్రదేశ్ విద్యా వేదిక
        </div>
      </div>

      {/* User Info */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border)', background: '#f8fafc' }}>
        <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-primary)' }}>
          {user?.fullName}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
          {user?.role}
        </div>
      </div>

      {/* Language Selector */}
      <div style={{ padding: '10px 16px', borderBottom: '1px solid var(--color-border)' }}>
        <LanguageSelector compact />
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '8px 0', overflowY: 'auto' }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path + item.label}
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 16px',
                color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                background: isActive ? 'var(--color-primary-light)' : 'transparent',
                borderRight: isActive ? '3px solid var(--color-primary)' : '3px solid transparent',
                fontWeight: isActive ? 600 : 400,
                fontSize: '0.9rem',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
            >
              <span>{item.icon}</span>
              <span className={language === 'TELUGU' ? 'telugu' : ''}>
                {t(item.label as any, language)}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--color-border)' }}>
        <button
          onClick={handleLogout}
          className="btn btn-secondary btn-full btn-sm"
          style={{ justifyContent: 'flex-start' }}
        >
          🚪 <span className={language === 'TELUGU' ? 'telugu' : ''}>{t('logout', language)}</span>
        </button>
      </div>
    </div>
  );
}
