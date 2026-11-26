import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/common/Sidebar';
import { adminApi, classApi } from '../../services/api';

export default function SyllabusUploadPage() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);

  const loadDocuments = () => {
    adminApi.getSyllabusDocuments()
      .then(res => setDocuments(res.data.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    loadDocuments();
    classApi.getClasses().then(res => setClasses(res.data.data || []));
  }, []);

  useEffect(() => {
    if (selectedClass) {
      classApi.getSubjects(parseInt(selectedClass)).then(res => setSubjects(res.data.data || []));
    } else {
      setSubjects([]);
    }
  }, [selectedClass]);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setMessage({ text: 'Please select a file to upload', error: true });
      return;
    }

    setUploading(true);
    setMessage(null);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const params: any = {};
      if (selectedClass) params.classId = parseInt(selectedClass);
      if (selectedSubject) params.subjectId = parseInt(selectedSubject);

      await adminApi.uploadSyllabus(formData, params);
      setMessage({ text: 'Syllabus uploaded successfully and queued for AI indexing!', error: false });
      setFile(null);
      loadDocuments();
    } catch (err: any) {
      setMessage({ text: err.response?.data?.message || 'Upload failed', error: true });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content page-enter">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontSize: '1.6rem' }}>📄 Syllabus Document Upload</h1>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>
            Upload approved Andhra Pradesh State Board syllabus materials (PDF/TXT) for AI Tutor RAG retrieval
          </p>
        </div>

        {message && (
          <div className={`alert ${message.error ? 'alert-error' : 'alert-success'}`} style={{ marginBottom: 20 }}>
            {message.text}
          </div>
        )}

        {/* Upload Form */}
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: 16 }}>Upload New Material</h3>
          <form onSubmit={handleUpload}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div className="form-group">
                <label className="form-label">Target Class</label>
                <select className="form-select" value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
                  <option value="">General / All Classes</option>
                  {classes.map(c => <option key={c.id} value={c.id}>{c.className}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Target Subject</label>
                <select className="form-select" value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)} disabled={!selectedClass}>
                  <option value="">Select Subject</option>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.subjectName}</option>)}
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 20 }}>
              <label className="form-label">Syllabus File (PDF or Text only, max 50MB)</label>
              <input
                type="file"
                accept=".pdf,.txt"
                className="form-input"
                onChange={e => setFile(e.target.files ? e.target.files[0] : null)}
                required
              />
            </div>

            <button type="submit" disabled={uploading} className="btn btn-primary">
              {uploading ? 'Processing & Indexing...' : '🚀 Upload & Index with FAISS'}
            </button>
          </form>
        </div>

        {/* Documents List */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: 16 }}>Indexed Syllabus Documents</h3>
          {documents.length === 0 ? (
            <p style={{ color: 'var(--color-text-secondary)' }}>No syllabus documents uploaded yet.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
                    <th style={{ padding: '10px 12px' }}>Document Name</th>
                    <th style={{ padding: '10px 12px' }}>File Type</th>
                    <th style={{ padding: '10px 12px' }}>Size</th>
                    <th style={{ padding: '10px 12px' }}>Indexed Status</th>
                    <th style={{ padding: '10px 12px' }}>Upload Date</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map(d => (
                    <tr key={d.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                      <td style={{ padding: '12px', fontWeight: 500 }}>{d.documentName}</td>
                      <td style={{ padding: '12px' }}>{d.fileType}</td>
                      <td style={{ padding: '12px' }}>{d.fileSize ? `${Math.round(d.fileSize / 1024)} KB` : '-'}</td>
                      <td style={{ padding: '12px' }}>
                        <span className="badge badge-success">FAISS Indexed</span>
                      </td>
                      <td style={{ padding: '12px', color: 'var(--color-text-secondary)' }}>
                        {d.createdAt ? new Date(d.createdAt).toLocaleDateString() : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
