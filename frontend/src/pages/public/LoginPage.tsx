import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import LanguageSelector from '../../components/common/LanguageSelector';

export default function LoginPage() {
  const { login, language } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ usernameOrEmail: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await authApi.login(form);
      const data = res.data.data;
      login(data.token, {
        userId: data.userId,
        username: data.username,
        email: data.email,
        fullName: data.fullName,
        role: data.role,
        languagePreference: data.languagePreference,
        studentId: data.studentId,
        teacherId: data.teacherId,
      });

      // Redirect based on role
      if (data.role === 'STUDENT') navigate('/student/dashboard');
      else if (data.role === 'TEACHER') navigate('/teacher/dashboard');
      else navigate('/admin/dashboard');

    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e8f0fe 0%, #f8fafc 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24
    }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>🎓</div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: 4 }}>AP Learning Platform</h1>
          <div style={{ color: 'var(--color-text-secondary)', fontFamily: 'Noto Sans Telugu', fontSize: '0.9rem' }}>
            ఆంధ్రప్రదేశ్ విద్యా వేదిక
          </div>
        </div>

        <div className="card" style={{ padding: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h2 style={{ fontSize: '1.3rem' }}>{t('login', language)}</h2>
            <LanguageSelector compact />
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">{t('username', language)} / {t('email', language)}</label>
              <input
                type="text"
                className="form-input"
                placeholder={language === 'TELUGU' ? 'యూజర్ నేమ్ లేదా ఇమెయిల్' : 'Username or Email'}
                value={form.usernameOrEmail}
                onChange={e => setForm({ ...form, usernameOrEmail: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('password', language)}</label>
              <input
                type="password"
                className="form-input"
                placeholder={language === 'TELUGU' ? 'పాస్‌వర్డ్ నమోదు చేయండి' : 'Enter password'}
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading} style={{ marginTop: 8 }}>
              {loading ? (language === 'TELUGU' ? 'లోడ్ అవుతోంది...' : 'Signing in...') : t('loginBtn', language)}
            </button>
          </form>

          {/* Demo credentials */}
          <div style={{ marginTop: 20, padding: 14, background: '#f8fafc', borderRadius: 8, fontSize: '0.8rem' }}>
            <div style={{ fontWeight: 600, marginBottom: 8, color: 'var(--color-text-primary)' }}>
              🧪 Demo Credentials:
            </div>
            <div style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
              <div>Student: <code>student_arjun</code> / <code>password123</code></div>
              <div>Teacher: <code>teacher_ravi</code> / <code>password123</code></div>
              <div>Admin: <code>admin</code> / <code>password123</code></div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 20, fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
            {t('noAccount', language)}{' '}
            <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
              {t('register', language)}
            </Link>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <Link to="/" style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            ← {language === 'TELUGU' ? 'హోమ్ పేజ్‌కి వెళ్ళు' : 'Back to Home'}
          </Link>
        </div>
      </div>
    </div>
  );
}
