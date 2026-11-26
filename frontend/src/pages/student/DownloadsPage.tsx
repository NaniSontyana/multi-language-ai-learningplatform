import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import { getOfflineLessons, deleteOfflineLesson } from '../../utils/indexedDB';
import { syncOfflineData, isOnline } from '../../utils/offlineSync';

export default function DownloadsPage() {
  const { language } = useAuth();
  const [offlineLessons, setOfflineLessons] = useState<any[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState('');
  const isTelugu = language === 'TELUGU';

  const loadOffline = async () => {
    const lessons = await getOfflineLessons();
    setOfflineLessons(lessons);
  };

  useEffect(() => {
    loadOffline();
  }, []);

  const handleDelete = async (id: number) => {
    await deleteOfflineLesson(id);
    loadOffline();
  };

  const handleSync = async () => {
    if (!isOnline()) {
      alert(isTelugu ? 'ఇంటర్నెట్ కనెక్షన్ లేదు.' : 'You are currently offline. Please connect to the internet first.');
      return;
    }
    setSyncing(true);
    setSyncMsg('');
    try {
      const res = await syncOfflineData();
      setSyncMsg(isTelugu
        ? `సమకాలీకరించబడింది: ${res.synced} రికార్డులు. విఫలమైనవి: ${res.failed}`
        : `Synced: ${res.synced} items. Failed: ${res.failed}`);
    } catch {
      setSyncMsg('Sync error occurred.');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: '1.6rem' }}>📥 {t('downloads', language)}</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>
              {isTelugu ? 'ఇంటర్నెట్ లేకుండా చదవడానికి నిల్వ చేసిన పాఠాలు' : 'Lessons saved locally in browser storage for zero-connectivity study'}
            </p>
          </div>
          <button onClick={handleSync} disabled={syncing} className="btn btn-primary btn-sm">
            🔄 {syncing ? t('loading', language) : t('syncNow', language)}
          </button>
        </div>

        {syncMsg && (
          <div className="alert alert-info" style={{ marginBottom: 20 }}>
            {syncMsg}
          </div>
        )}

        {offlineLessons.length === 0 ? (
          <div className="card empty-state">
            <span style={{ fontSize: '3rem', marginBottom: 12 }}>📶</span>
            <h3>{t('noDownloads', language)}</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: 6 }}>
              {isTelugu
                ? 'ఏదైనా పాఠం వివరాల్లో "ఆఫ్‌లైన్ కోసం డౌన్‌లోడ్ చేయండి" పై క్లిక్ చేయండి'
                : 'Click "Download for Offline" on any lesson card to study without internet.'}
            </p>
            <Link to="/student/lessons" className="btn btn-primary btn-sm" style={{ marginTop: 16 }}>
              📚 {t('lessons', language)}
            </Link>
          </div>
        ) : (
          <div className="grid grid-3">
            {offlineLessons.map((l: any) => (
              <div key={l.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <span className="badge badge-success">📶 Saved Offline</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    {l.downloadedAt ? new Date(l.downloadedAt).toLocaleDateString() : ''}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.05rem', marginBottom: 8, flex: 1 }} className={isTelugu ? 'telugu' : ''}>
                  {isTelugu && l.lessonTitleTelugu ? l.lessonTitleTelugu : l.lessonTitle}
                </h3>

                <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginBottom: 16 }}>
                  📖 {l.topicName} • {l.subjectName}
                </p>

                <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                  <Link to={`/student/lessons/${l.id}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                    📖 {t('readLesson', language)}
                  </Link>
                  <button onClick={() => handleDelete(l.id)} className="btn btn-danger btn-sm" title="Remove download">
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
