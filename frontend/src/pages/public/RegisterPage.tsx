import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi, classApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import LanguageSelector from '../../components/common/LanguageSelector';

export default function RegisterPage() {
  const { login, language } = useAuth();
  const navigate = useNavigate();
  const [classes, setClasses] = useState<any[]>([]);
  const [form, setForm] = useState({
    username: '', email: '', password: '', fullName: '',
    phone: '', classId: '', schoolName: '', village: '',
    district: '', languagePreference: language
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    classApi.getClasses().then(res => setClasses(res.data.data || [])).catch(() => {});
  }, []);

  const districts = [
    'Guntur', 'Krishna', 'Nellore', 'Prakasam', 'Kurnool', 'Kadapa',
    'Chittoor', 'Visakhapatnam', 'Vizianagaram', 'Srikakulam', 'East Godavari',
    'West Godavari', 'Anantapur'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        ...form,
        classId: form.classId ? parseInt(form.classId) : null,
        role: 'STUDENT',
        languagePreference: language,
      };
      const res = await authApi.register(payload);
      const data = res.data.data;
      login(data.token, {
        userId: data.userId, username: data.username, email: data.email,
        fullName: data.fullName, role: data.role,
        languagePreference: data.languagePreference, studentId: data.studentId,
      });
      navigate('/student/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e8f0fe 0%, #f8fafc 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 24px'
    }}>
      <div style={{ width: '100%', maxWidth: 520 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: '2.5rem' }}>🎓</div>
          <h1 style={{ fontSize: '1.4rem', marginTop: 8 }}>AP Learning Platform</h1>
        </div>

        <div className="card" style={{ padding: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h2 style={{ fontSize: '1.2rem' }}>{t('register', language)}</h2>
            <LanguageSelector compact />
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">{t('fullName', language)} *</label>
                <input type="text" className="form-input"
                  placeholder={language === 'TELUGU' ? 'మీ పూర్తి పేరు' : 'Your full name'}
                  value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">{t('username', language)} *</label>
                <input type="text" className="form-input"
                  placeholder="e.g. student_raju"
                  value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{t('email', language)} *</label>
              <input type="email" className="form-input"
                placeholder="your@email.com"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">{t('password', language)} *</label>
                <input type="password" className="form-input"
                  placeholder={language === 'TELUGU' ? 'కనీసం 6 అక్షరాలు' : 'Min 6 characters'}
                  value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required minLength={6} />
              </div>
              <div className="form-group">
                <label className="form-label">{t('phone', language)}</label>
                <input type="tel" className="form-input" placeholder="9876543210"
                  value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">{t('class', language)} *</label>
                <select className="form-select" value={form.classId}
                  onChange={e => setForm({ ...form, classId: e.target.value })} required>
                  <option value="">{t('selectClass', language)}</option>
                  {classes.map((c: any) => (
                    <option key={c.id} value={c.id}>{c.className}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">{t('district', language)}</label>
                <select className="form-select" value={form.district}
                  onChange={e => setForm({ ...form, district: e.target.value })}>
                  <option value="">Select District</option>
                  {districts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">{t('school', language)}</label>
                <input type="text" className="form-input"
                  placeholder={language === 'TELUGU' ? 'పాఠశాల పేరు' : 'School name'}
                  value={form.schoolName} onChange={e => setForm({ ...form, schoolName: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">{t('village', language)}</label>
                <input type="text" className="form-input"
                  placeholder={language === 'TELUGU' ? 'గ్రామం' : 'Village'}
                  value={form.village} onChange={e => setForm({ ...form, village: e.target.value })} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{t('selectLanguage', language)}</label>
              <LanguageSelector />
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading} style={{ marginTop: 8 }}>
              {loading ? t('loading', language) : t('registerBtn', language)}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 16, fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
            {t('alreadyHaveAccount', language)}{' '}
            <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
              {t('loginBtn', language)}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
