import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useEffect } from 'react';
import { setupOnlineListener } from './utils/offlineSync';

// Public Pages
import HomePage from './pages/public/HomePage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';
import AboutPage from './pages/public/AboutPage';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import LessonsPage from './pages/student/LessonsPage';
import LessonDetailPage from './pages/student/LessonDetailPage';
import QuizPage from './pages/student/QuizPage';
import QuizResultPage from './pages/student/QuizResultPage';
import AiTutorPage from './pages/student/AiTutorPage';
import RecommendationsPage from './pages/student/RecommendationsPage';
import ProgressPage from './pages/student/ProgressPage';
import DownloadsPage from './pages/student/DownloadsPage';

// Teacher Pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import StudentPerformancePage from './pages/teacher/StudentPerformancePage';
import StudentDetailsPage from './pages/teacher/StudentDetailsPage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagementPage from './pages/admin/UserManagementPage';
import SyllabusUploadPage from './pages/admin/SyllabusUploadPage';

// Layout
import OfflineIndicator from './components/common/OfflineIndicator';

function ProtectedRoute({ children, roles }: { children: JSX.Element; roles?: string[] }) {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) return (
    <div className="loading-container" style={{ height: '100vh' }}>
      <div className="spinner" />
      <p>Loading...</p>
    </div>
  );

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && user && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

function AppRoutes() {
  const { user } = useAuth();

  useEffect(() => {
    const cleanup = setupOnlineListener();
    return cleanup;
  }, []);

  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/about" element={<AboutPage />} />

        {/* Student Routes */}
        <Route path="/student/dashboard" element={
          <ProtectedRoute roles={['STUDENT']}>
            <StudentDashboard />
          </ProtectedRoute>
        } />
        <Route path="/student/lessons" element={
          <ProtectedRoute roles={['STUDENT']}>
            <LessonsPage />
          </ProtectedRoute>
        } />
        <Route path="/student/lessons/:id" element={
          <ProtectedRoute roles={['STUDENT']}>
            <LessonDetailPage />
          </ProtectedRoute>
        } />
        <Route path="/student/quiz/:id" element={
          <ProtectedRoute roles={['STUDENT']}>
            <QuizPage />
          </ProtectedRoute>
        } />
        <Route path="/student/quiz-result/:id" element={
          <ProtectedRoute roles={['STUDENT']}>
            <QuizResultPage />
          </ProtectedRoute>
        } />
        <Route path="/student/ai-tutor" element={
          <ProtectedRoute roles={['STUDENT']}>
            <AiTutorPage />
          </ProtectedRoute>
        } />
        <Route path="/student/recommendations" element={
          <ProtectedRoute roles={['STUDENT']}>
            <RecommendationsPage />
          </ProtectedRoute>
        } />
        <Route path="/student/progress" element={
          <ProtectedRoute roles={['STUDENT']}>
            <ProgressPage />
          </ProtectedRoute>
        } />
        <Route path="/student/downloads" element={
          <ProtectedRoute roles={['STUDENT']}>
            <DownloadsPage />
          </ProtectedRoute>
        } />

        {/* Teacher Routes */}
        <Route path="/teacher/dashboard" element={
          <ProtectedRoute roles={['TEACHER']}>
            <TeacherDashboard />
          </ProtectedRoute>
        } />
        <Route path="/teacher/students" element={
          <ProtectedRoute roles={['TEACHER']}>
            <StudentPerformancePage />
          </ProtectedRoute>
        } />
        <Route path="/teacher/student/:id" element={
          <ProtectedRoute roles={['TEACHER']}>
            <StudentDetailsPage />
          </ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute roles={['ADMIN']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute roles={['ADMIN']}>
            <UserManagementPage />
          </ProtectedRoute>
        } />
        <Route path="/admin/syllabus" element={
          <ProtectedRoute roles={['ADMIN']}>
            <SyllabusUploadPage />
          </ProtectedRoute>
        } />

        {/* Redirect based on role */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            {user?.role === 'STUDENT' ? <Navigate to="/student/dashboard" replace /> :
             user?.role === 'TEACHER' ? <Navigate to="/teacher/dashboard" replace /> :
             <Navigate to="/admin/dashboard" replace />}
          </ProtectedRoute>
        } />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <OfflineIndicator />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
