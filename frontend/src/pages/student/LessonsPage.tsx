import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { t } from '../../i18n/translations';
import { lessonApi, classApi } from '../../services/api';
import { saveOfflineLesson, getOfflineLessons, deleteOfflineLesson } from '../../utils/indexedDB';

export default function LessonsPage() {
  const { user, language } = useAuth();
  const [lessons, setLessons] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [downloaded, setDownloaded] = useState<Set<number>>(new Set());
  const [downloading, setDownloading] = useState<Set<number>>(new Set());
  const isTelugu = language === 'TELUGU';

  useEffect(() => {
    // Load all classes
    classApi.getClasses().then(res => setClasses(res.data.data || [])).catch(() => {});
    classApi.getSubjects().then(res => setSubjects(res.data.data || [])).catch(() => {});

    // Check already downloaded
    getOfflineLessons().then(offline => {
      setDownloaded(new Set(offline.map((l: any) => l.id)));
    });
  }, []);

  useEffect(() => {
    if (selectedClass) {
      classApi.getSubjects(Number(selectedClass)).then(res => setSubjects(res.data.data || [])).catch(() => {});
    } else {
      classApi.getSubjects().then(res => setSubjects(res.data.data || [])).catch(() => {});
    }
    setSelectedSubject('');
  }, [selectedClass]);

  useEffect(() => {
    setLoading(true);
    const params: any = {};
    if (selectedClass) params.classId = selectedClass;
    if (selectedSubject) params.subjectId = selectedSubject;
    if (search) params.search = search;

    lessonApi.getLessons(params)
      .then(res => setLessons(res.data.data || []))
      .catch(() => setLessons([]))
      .finally(() => setLoading(false));
  }, [selectedClass, selectedSubject, search]);

  const handleDownload = async (lesson: any) => {
    setDownloading(prev => new Set([...prev, lesson.id]));
    try {
      await saveOfflineLesson({
        id: lesson.id,
        lessonTitle: lesson.lessonTitle,
        lessonContent: lesson.lessonContent,
        lessonContentTelugu: lesson.lessonContentTelugu,
        topicName: lesson.topic?.topicName || '',
        subjectName: lesson.subject?.subjectName || '',
        difficulty: lesson.difficultyLevel,
        downloadedAt: new Date().toISOString(),
      });
      setDownloaded(prev => new Set([...prev, lesson.id]));
    } finally {
      setDownloading(prev => { const s = new Set(prev); s.delete(lesson.id); return s; });
    }
  };

  const handleRemoveDownload = async (id: number) => {
    await deleteOfflineLesson(id);
    setDownloaded(prev => { const s = new Set(prev); s.delete(id); return s; });
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: '1.6rem' }}>📚 {t('lessons', language)}</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>
              {isTelugu ? 'ఆంధ్రప్రదేశ్ రాష్ట్ర బోర్డు పాఠాలు' : 'Andhra Pradesh State Board Lessons'}
            </p>
          </div>
        </div>

        {/* Search & Filter */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
          <input
            type="text"
            className="form-input"
            style={{ flex: 1, minWidth: 200 }}
            placeholder={t('searchLessons', language)}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select
            className="form-select"
            style={{ minWidth: 150 }}
            value={selectedClass}
            onChange={e => setSelectedClass(e.target.value)}
          >
            <option value="">{isTelugu ? 'అన్ని తరగతులు' : 'All Classes'}</option>
            {classes.map((c: any) => (
              <option key={c.id} value={c.id}>
                {isTelugu && c.classNameTelugu ? c.classNameTelugu : c.className}
              </option>
            ))}
          </select>
          <select
            className="form-select"
            style={{ minWidth: 180 }}
            value={selectedSubject}
            onChange={e => setSelectedSubject(e.target.value)}
          >
            <option value="">{t('all', language)} {t('subjects', language)}</option>
            {subjects.map((s: any) => (
              <option key={s.id} value={s.id}>
                {isTelugu && s.subjectNameTelugu ? s.subjectNameTelugu : s.subjectName}
              </option>
            ))}
          </select>
        </div>

        {/* Lessons Grid */}
        {loading ? (
          <div className="loading-container"><div className="spinner" /><p>{t('loading', language)}</p></div>
        ) : lessons.length === 0 ? (
          <div className="empty-state">
            <span style={{ fontSize: '3rem' }}>📚</span>
            <h3>{t('noLessonsFound', language)}</h3>
          </div>
        ) : (
          <div className="grid grid-3">
            {lessons.map((lesson: any) => (
              <div key={lesson.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <span className={`badge badge-${lesson.difficultyLevel?.toLowerCase() || 'medium'}`}>
                    {isTelugu ?
                      (lesson.difficultyLevel === 'EASY' ? 'సులభం' :
                       lesson.difficultyLevel === 'MEDIUM' ? 'మధ్యస్థం' : 'కష్టం') :
                      lesson.difficultyLevel}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    ⏱ {lesson.durationMinutes} {t('minutes', language)}
                  </span>
                </div>

                <h3 style={{ fontSize: '1rem', marginBottom: 8, flex: 1 }} className={isTelugu ? 'telugu' : ''}>
                  {isTelugu && lesson.lessonTitleTelugu ? lesson.lessonTitleTelugu : lesson.lessonTitle}
                </h3>

                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: 4 }}>
                  📖 {isTelugu && lesson.topic?.topicNameTelugu ?
                    lesson.topic.topicNameTelugu : lesson.topic?.topicName}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: 12 }}>
                  🏫 {isTelugu && lesson.subject?.subjectNameTelugu ?
                    lesson.subject.subjectNameTelugu : lesson.subject?.subjectName}
                </div>

                {lesson.lessonDescription && (
                  <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginBottom: 12, lineHeight: 1.5 }}
                    className={isTelugu ? 'telugu' : ''}>
                    {(isTelugu && lesson.lessonDescriptionTelugu ? lesson.lessonDescriptionTelugu : lesson.lessonDescription).substring(0, 80)}...
                  </p>
                )}

                <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                  <Link to={`/student/lessons/${lesson.id}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                    📖 {t('readLesson', language)}
                  </Link>
                  {downloaded.has(lesson.id) ? (
                    <button
                      onClick={() => handleRemoveDownload(lesson.id)}
                      className="btn btn-sm"
                      style={{ background: '#f0fdf4', color: 'var(--color-success)', border: '1px solid #bbf7d0' }}
                      title="Downloaded - Click to remove"
                    >
                      ✅
                    </button>
                  ) : (
                    <button
                      onClick={() => handleDownload(lesson)}
                      className="btn btn-secondary btn-sm"
                      disabled={downloading.has(lesson.id)}
                      title={t('downloadLesson', language)}
                    >
                      {downloading.has(lesson.id) ? '⏳' : '📥'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
