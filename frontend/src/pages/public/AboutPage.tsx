import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AboutPage() {
  const { language } = useAuth();
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px' }}>
      <Link to="/" className="btn btn-secondary btn-sm" style={{ marginBottom: 24 }}>← Back to Home</Link>
      <h1>About This Project</h1>
      <div className="card" style={{ marginTop: 24 }}>
        <h2>Multilingual AI Learning Platform for Rural Students</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginTop: 12, lineHeight: 1.8 }}>
          This platform is designed to help rural students in Andhra Pradesh learn independently using 
          AI-powered tools, Telugu and English support, offline learning capabilities, and personalized recommendations.
        </p>
        <div style={{ marginTop: 24 }}>
          <h3>Technology Stack</h3>
          <ul style={{ marginTop: 12, lineHeight: 2, color: 'var(--color-text-secondary)' }}>
            <li>Frontend: React.js + TypeScript + PWA</li>
            <li>Backend: Java 17 + Spring Boot + Spring Security + JWT</li>
            <li>Database: MySQL + Hibernate ORM</li>
            <li>AI Service: Python + FastAPI + FAISS + Sentence Transformers</li>
            <li>Language Support: Telugu (తెలుగు) + English</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
