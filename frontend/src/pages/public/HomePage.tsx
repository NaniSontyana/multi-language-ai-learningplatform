import React from 'react';
import { Link } from 'react-router-dom';
import LanguageSelector from '../../components/common/LanguageSelector';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';

export default function HomePage() {
  const { language, isAuthenticated, user } = useAuth();

  const features = [
    { icon: '🤖', en: 'AI Tutor with RAG', te: 'AI ట్యూటర్' },
    { icon: '📚', en: 'Telugu & English Lessons', te: 'తెలుగు & ఇంగ్లీషు పాఠాలు' },
    { icon: '✏️', en: 'Interactive Quizzes', te: 'ఇంటరాక్టివ్ క్విజ్‌లు' },
    { icon: '⭐', en: 'Personalized Recommendations', te: 'వ్యక్తిగత సిఫార్సులు' },
    { icon: '📶', en: 'Offline Learning (PWA)', te: 'ఆఫ్‌లైన్ నేర్చుకోవడం' },
    { icon: '📊', en: 'Teacher Analytics', te: 'ఉపాధ్యాయ విశ్లేషణ' },
    { icon: '🎯', en: 'AP State Board Syllabus', te: 'AP స్టేట్ బోర్డ్ పాఠ్యక్రమం' },
    { icon: '🏫', en: 'Designed for Rural Students', te: 'గ్రామీణ విద్యార్థుల కోసం' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      {/* Header */}
      <header style={{
        background: 'white',
        borderBottom: '1px solid var(--color-border)',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 64,
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-primary)' }}>
            🎓 AP Learning Platform
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)', fontFamily: 'Noto Sans Telugu' }}>
            ఆంధ్రప్రదేశ్ విద్యా వేదిక
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <LanguageSelector />
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn btn-primary btn-sm">
              {language === 'TELUGU' ? 'డాష్‌బోర్డ్' : 'Dashboard'}
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">
                {t('login', language)}
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                {t('register', language)}
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #1a56db 0%, #1e429f 100%)',
        color: 'white',
        padding: '80px 24px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>🎓</div>
          <h1 style={{ color: 'white', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginBottom: 16 }}>
            {language === 'TELUGU'
              ? 'గ్రామీణ విద్యార్థుల కోసం బహుభాషా AI నేర్చుకోవడం'
              : 'Multilingual AI Learning Platform for Rural Students'}
          </h1>
          <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: 12, fontFamily: language === 'TELUGU' ? 'Noto Sans Telugu' : 'Inter' }}>
            {language === 'TELUGU'
              ? 'ఆంధ్రప్రదేశ్ రాష్ట్ర బోర్డు పాఠ్యక్రమం ఆధారంగా, తెలుగు మరియు ఇంగ్లీషులో మీకు నేర్చుకోవడంలో సహాయం చేసే AI వేదిక'
              : 'AI-powered education platform based on Andhra Pradesh State Board syllabus, supporting learning in Telugu and English'}
          </p>
          <p style={{ fontSize: '0.9rem', opacity: 0.75, marginBottom: 32 }}>
            🏫 Class 6-10 | 📍 Andhra Pradesh | 🗣️ Telugu & English
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-lg" style={{ background: 'white', color: 'var(--color-primary)' }}>
              {language === 'TELUGU' ? '🚀 ఇప్పుడే ప్రారంభించండి' : '🚀 Get Started Free'}
            </Link>
            <Link to="/about" className="btn btn-lg" style={{ border: '2px solid white', color: 'white', background: 'transparent' }}>
              {language === 'TELUGU' ? '📖 మరింత తెలుసుకోండి' : '📖 Learn More'}
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ padding: '64px 24px', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: 48, fontSize: '1.8rem' }}>
          {language === 'TELUGU' ? 'మా వేదిక యొక్క ముఖ్య లక్షణాలు' : 'Key Features of Our Platform'}
        </h2>
        <div className="grid grid-4" style={{ gap: 24 }}>
          {features.map((f, i) => (
            <div key={i} className="card" style={{ textAlign: 'center', transition: 'transform 0.2s' }}
              onMouseOver={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
              onMouseOut={e => (e.currentTarget.style.transform = 'translateY(0)')}>
              <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>
                {language === 'TELUGU' ? f.te : f.en}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommendation Engine Highlight */}
      <section style={{ background: 'var(--color-primary-light)', padding: '48px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <h2 style={{ color: 'var(--color-primary)', marginBottom: 16 }}>
              {language === 'TELUGU' ? '⭐ తెలివైన నేర్చుకోవడం సిఫార్సులు' : '⭐ Smart Learning Recommendations'}
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
              {language === 'TELUGU'
                ? 'మీ క్విజ్ పనితీరు ఆధారంగా, మా సిస్టమ్ మీకు బలహీనమైన అంశాలను గుర్తించి వ్యక్తిగతీకరించిన పాఠ్య సిఫార్సులు అందిస్తుంది.'
                : 'Based on your quiz performance, our system identifies weak topics and provides personalized lesson recommendations to help you improve.'}
            </p>
            <ul style={{ marginTop: 16, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['Tracks quiz scores', 'Identifies weak topics', 'Recommends revision lessons', 'Tracks improvement'].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                  <span style={{ color: 'var(--color-success)', fontWeight: 700 }}>✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: 24, boxShadow: 'var(--shadow-md)' }}>
            <div style={{ fontWeight: 600, marginBottom: 16, color: 'var(--color-primary)' }}>
              📊 {language === 'TELUGU' ? 'ఉదాహరణ సిఫార్సు' : 'Example Recommendation'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { type: '⚠️ Revision', topic: 'Fractions', score: '35%', color: '#fef3c7' },
                { type: '📖 Practice', topic: 'Linear Equations', score: '58%', color: '#e0f2fe' },
                { type: '🚀 Next Topic', topic: 'Rational Numbers', score: '82%', color: '#dcfce7' },
              ].map((item, i) => (
                <div key={i} style={{ padding: '10px 14px', borderRadius: 8, background: item.color, fontSize: '0.85rem' }}>
                  <div style={{ fontWeight: 600 }}>{item.type}: {item.topic}</div>
                  <div style={{ color: 'var(--color-text-secondary)', marginTop: 2 }}>Score: {item.score}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '64px 24px', textAlign: 'center', background: 'white' }}>
        <h2 style={{ marginBottom: 16 }}>
          {language === 'TELUGU' ? 'ఇప్పుడే ప్రారంభించండి' : 'Start Learning Today'}
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 32, maxWidth: 500, margin: '0 auto 32px' }}>
          {language === 'TELUGU'
            ? 'ఉచితంగా నమోదు చేయండి మరియు ఆంధ్రప్రదేశ్ రాష్ట్ర బోర్డు పాఠ్యక్రమంతో AI-ఆధారిత నేర్చుకోవడం ప్రారంభించండి.'
            : 'Register for free and start learning with AI-powered education based on the AP State Board syllabus.'}
        </p>
        <Link to="/register" className="btn btn-primary btn-lg">
          {language === 'TELUGU' ? '🎓 ఉచితంగా నమోదు చేయండి' : '🎓 Register for Free'}
        </Link>
      </section>

      {/* Footer */}
      <footer style={{ background: 'var(--color-text-primary)', color: 'rgba(255,255,255,0.7)', padding: '24px', textAlign: 'center', fontSize: '0.85rem' }}>
        <div>
          🎓 Multilingual AI Learning Platform for Rural Students | ఆంధ్రప్రదేశ్ విద్యా వేదిక
        </div>
        <div style={{ marginTop: 8 }}>
          AP State Board | Class 6-10 | Telugu & English | Final Year Engineering Project
        </div>
      </footer>
    </div>
  );
}
