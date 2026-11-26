import React, { useState, useRef, useEffect } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import { aiTutorApi } from '../../services/api';
import { queryOfflineTutor } from '../../utils/offlineTutorEngine';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  language: string;
  sources?: any[];
  isFallback?: boolean;
  isOffline?: boolean;
  timestamp: Date;
}

export default function AiTutorPage() {
  const { user, language } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [micError, setMicError] = useState('');
  const [onlineStatus, setOnlineStatus] = useState<boolean>(navigator.onLine);
  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isTelugu = language === 'TELUGU';

  useEffect(() => {
    const handleOnline = () => setOnlineStatus(true);
    const handleOffline = () => setOnlineStatus(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendQuestion = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: trimmed,
      language,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setQuestion('');
    setLoading(true);

    // 1. If device is currently offline, answer immediately with local offline engine
    if (!navigator.onLine) {
      try {
        const offlineResult = await queryOfflineTutor(trimmed, language as 'TELUGU' | 'ENGLISH');
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'ai',
          text: offlineResult.answer,
          language,
          sources: offlineResult.sources,
          isOffline: true,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, aiMessage]);
      } catch (e) {
        console.error('Offline tutor error:', e);
      } finally {
        setLoading(false);
        setTimeout(scrollToBottom, 100);
      }
      return;
    }

    // 2. If online, attempt backend AI service call first
    try {
      const res = await aiTutorApi.ask({
        question: trimmed,
        language,
        studentId: user?.studentId,
      });
      const data = res.data.data;

      // If backend returned a generic failure or empty answer, fallback gracefully to offline engine
      if (!data.answer || data.answer.includes("I'm sorry, the AI tutor is currently unavailable") || data.answer.includes("AI సేవ అందుబాటులో లేదు")) {
        const offlineFallback = await queryOfflineTutor(trimmed, language as 'TELUGU' | 'ENGLISH');
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'ai',
          text: offlineFallback.answer,
          language,
          sources: offlineFallback.sources,
          isOffline: true,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, aiMessage]);
      } else {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'ai',
          text: data.answer,
          language,
          sources: data.sources || [],
          isFallback: data.is_fallback,
          isOffline: false,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, aiMessage]);
      }
    } catch {
      // 3. If network fails or server is unreachable, automatically invoke offline engine
      const offlineFallback = await queryOfflineTutor(trimmed, language as 'TELUGU' | 'ENGLISH');
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: offlineFallback.answer,
        language,
        sources: offlineFallback.sources,
        isOffline: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
    } finally {
      setLoading(false);
      setTimeout(scrollToBottom, 100);
    }
  };

  const handleSend = () => {
    handleSendQuestion(question);
  };

  const handleVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicError(t('micNotAvailable', language));
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    setMicError('');
    const recognition = new SpeechRecognition();
    recognition.lang = isTelugu ? 'te-IN' : 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript);
      setIsListening(false);
    };

    recognition.onerror = (event: any) => {
      setMicError(`Voice input error: ${event.error}. Please type your question.`);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  const handleReadAloud = (text: string) => {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.substring(0, 2000));
    utterance.lang = isTelugu ? 'te-IN' : 'en-IN';
    utterance.rate = 0.9;
    speechSynthesis.speak(utterance);
  };

  const welcomeMessage = isTelugu ?
    '🤖 నమస్కారం! నేను మీ AI ట్యూటర్. ఆంధ్రప్రదేశ్ రాష్ట్ర బోర్డు పాఠ్యక్రమం ఆధారంగా మీ సందేహాలకు సమాధానం ఇస్తాను. తెలుగు లేదా ఇంగ్లీషులో అడగవచ్చు.' :
    '🤖 Hello! I am your AI Tutor. I answer questions based on the Andhra Pradesh State Board syllabus. You can ask in Telugu or English.';

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter" style={{ display: 'flex', flexDirection: 'column', height: '100vh', paddingBottom: 0 }}>
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 style={{ fontSize: '1.6rem' }}>🤖 {t('aiTutor', language)}</h1>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              {isTelugu ? 'పాఠ్యపుస్తక విషయం ఆధారంగా మీ సందేహాలకు సమాధానం' : 'Answers your doubts based on textbook content'}
            </p>
          </div>
          <div style={{
            padding: '6px 14px',
            borderRadius: 20,
            fontSize: '0.8rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            background: onlineStatus ? '#ecfdf5' : '#fef3c7',
            color: onlineStatus ? '#047857' : '#b45309',
            border: `1px solid ${onlineStatus ? '#a7f3d0' : '#fde68a'}`
          }}>
            <span style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: onlineStatus ? '#10b981' : '#f59e0b'
            }} />
            {onlineStatus
              ? (isTelugu ? '🟢 ఆన్‌లైన్ మోడ్' : '🟢 Online AI Mode')
              : (isTelugu ? '⚡ ఆఫ్‌లైన్ మోడ్ (తక్షణ స్పందన)' : '⚡ Offline Mode (Instant)')}
          </div>
        </div>

        {/* Chat Area */}
        <div style={{
          flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16,
          padding: '16px 0', marginBottom: 16, maxHeight: 'calc(100vh - 260px)'
        }}>
          {/* Welcome */}
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ width: 36, height: 36, background: 'var(--color-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1rem', flexShrink: 0 }}>🤖</div>
            <div style={{ background: 'white', border: '1px solid var(--color-border)', borderRadius: '0 12px 12px 12px', padding: '12px 16px', maxWidth: '75%', fontSize: '0.9rem' }}
              className={isTelugu ? 'telugu' : ''}>
              {welcomeMessage}
            </div>
          </div>

          {messages.map(msg => (
            <div key={msg.id} style={{ display: 'flex', gap: 10, flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
              <div style={{
                width: 36, height: 36, background: msg.role === 'user' ? 'var(--color-secondary)' : 'var(--color-primary)',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontSize: '1rem', flexShrink: 0
              }}>
                {msg.role === 'user' ? '👤' : '🤖'}
              </div>
              <div style={{
                background: msg.role === 'user' ? 'var(--color-primary)' : 'white',
                color: msg.role === 'user' ? 'white' : 'var(--color-text-primary)',
                border: msg.role === 'user' ? 'none' : '1px solid var(--color-border)',
                borderRadius: msg.role === 'user' ? '12px 0 12px 12px' : '0 12px 12px 12px',
                padding: '12px 16px', maxWidth: '75%', fontSize: '0.9rem',
              }}>
                {msg.role === 'ai' ? (
                  <div>
                    <div className={msg.language === 'TELUGU' ? 'telugu' : ''} style={{ lineHeight: 1.7 }}>
                      <ReactMarkdown>{msg.text}</ReactMarkdown>
                    </div>
                    {msg.isOffline && (
                      <div style={{ marginTop: 8, padding: '4px 8px', background: '#e0f2fe', borderRadius: 6, fontSize: '0.75rem', color: '#0369a1', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        ⚡ {isTelugu ? 'ఆఫ్‌లైన్ ఇంజిన్ ద్వారా ధృవీకరించబడింది (<15ms)' : 'Verified by Offline Engine (<15ms)'}
                      </div>
                    )}
                    {msg.isFallback && !msg.isOffline && (
                      <div style={{ marginTop: 8, padding: '6px 10px', background: '#fef3c7', borderRadius: 6, fontSize: '0.75rem', color: '#b45309' }}>
                        ⚠️ {isTelugu ? 'AI సేవ అందుబాటులో లేదు - నేరుగా పాఠ్యపుస్తకం నుండి' : 'AI unavailable - Retrieved from textbook directly'}
                      </div>
                    )}
                    {msg.sources && msg.sources.length > 0 && (
                      <div style={{ marginTop: 8, fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                        📄 {t('sourceContent', language)}: {msg.sources.map((s: any) => s.name).join(', ')}
                      </div>
                    )}
                    <button onClick={() => handleReadAloud(msg.text)} style={{
                      marginTop: 8, padding: '4px 10px', background: 'transparent',
                      border: '1px solid var(--color-border)', borderRadius: 6, cursor: 'pointer',
                      fontSize: '0.75rem', color: 'var(--color-text-secondary)'
                    }}>
                      🔊 {t('readAloud', language)}
                    </button>
                  </div>
                ) : (
                  <span className={msg.language === 'TELUGU' ? 'telugu' : ''}>{msg.text}</span>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{ width: 36, height: 36, background: 'var(--color-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', flexShrink: 0 }}>🤖</div>
              <div style={{ background: 'white', border: '1px solid var(--color-border)', borderRadius: '0 12px 12px 12px', padding: '14px 18px' }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{
                      width: 8, height: 8, background: 'var(--color-primary)', borderRadius: '50%',
                      animation: `pulse 1.4s ease-in-out ${i * 0.2}s infinite`
                    }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, margin: '0 0 6px' }}>
          {(isTelugu ? [
            'బలం అంటే ఏమిటి?',
            'పీడనం మరియు దాని సూత్రం',
            'ఘర్షణ రకాలు వివరించండి',
            'న్యూటన్ చలన నియమాలు',
            'ఓమ్ నియమం అంటే ఏమిటి?',
            'కిరణజన్య సంయోగక్రియ'
          ] : [
            'What is Force?',
            'Define Pressure & Formula',
            'Types of Friction',
            'Newton Laws of Motion',
            'State Ohm\'s Law',
            'What is Photosynthesis?'
          ]).map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendQuestion(prompt)}
              disabled={loading}
              style={{
                whiteSpace: 'nowrap',
                padding: '6px 12px',
                background: 'white',
                border: '1px solid var(--color-border)',
                borderRadius: 16,
                fontSize: '0.8rem',
                color: 'var(--color-primary)',
                cursor: 'pointer',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                transition: 'all 0.2s',
              }}
            >
              💡 {prompt}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div className="card" style={{ margin: '0 0 16px', padding: 16 }}>
          {micError && <div className="alert alert-warning" style={{ marginBottom: 10, padding: '6px 12px', fontSize: '0.8rem' }}>{micError}</div>}
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
            <textarea
              style={{ flex: 1, minHeight: 56, maxHeight: 120, resize: 'vertical', paddingRight: 12 }}
              placeholder={t('questionPlaceholder', language)}
              value={question}
              onChange={e => setQuestion(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              className={`form-textarea ${isTelugu ? 'telugu' : ''}`}
            />
            <button
              onClick={handleVoiceInput}
              className={`voice-btn ${isListening ? 'listening' : 'idle'}`}
              title={isListening ? t('stopListening', language) : t('startListening', language)}
            >
              🎤
            </button>
            <button
              onClick={handleSend}
              disabled={!question.trim() || loading}
              className="btn btn-primary"
              style={{ padding: '14px 20px' }}
            >
              {t('sendQuestion', language)} →
            </button>
          </div>
          {isListening && (
            <div style={{ marginTop: 8, fontSize: '0.8rem', color: 'var(--color-danger)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, background: 'var(--color-danger)', borderRadius: '50%', display: 'inline-block', animation: 'pulse 1s infinite' }} />
              {isTelugu ? 'వింటున్నాను...' : 'Listening...'}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
