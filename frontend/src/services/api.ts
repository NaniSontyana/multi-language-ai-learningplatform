import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

// Request interceptor - add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('ap_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('ap_token');
      localStorage.removeItem('ap_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// ============================================================
// Auth API
// ============================================================
export const authApi = {
  login: (data: { usernameOrEmail: string; password: string }) =>
    api.post('/auth/login', data),
  register: (data: object) =>
    api.post('/auth/register', data),
  me: () =>
    api.get('/auth/me'),
};

// ============================================================
// Class & Subject API
// ============================================================
export const classApi = {
  getClasses: () => api.get('/classes'),
  getSubjects: (classId?: number) =>
    api.get('/subjects', { params: classId ? { classId } : {} }),
  getTopics: (subjectId?: number, classId?: number) =>
    api.get('/topics', { params: { subjectId, classId } }),
};

// ============================================================
// Lesson API
// ============================================================
export const lessonApi = {
  getLessons: (params?: object) => api.get('/lessons', { params }),
  getLesson: (id: number) => api.get(`/lessons/${id}`),
  searchLessons: (keyword: string) =>
    api.get('/lessons', { params: { search: keyword } }),
  markComplete: (lessonId: number, studentId: number) =>
    api.post(`/lessons/${lessonId}/complete`, null, { params: { studentId } }),
};

// ============================================================
// Quiz API
// ============================================================
export const quizApi = {
  getQuizzes: (params?: object) => api.get('/quizzes', { params }),
  getQuiz: (id: number) => api.get(`/quizzes/${id}`),
  getQuestions: (quizId: number) => api.get(`/quizzes/${quizId}/questions`),
  submitQuiz: (data: object) => api.post('/quizzes/submit', data),
  getAttempts: (studentId: number) =>
    api.get(`/quizzes/attempts/student/${studentId}`),
  getTopicWisePerformance: (studentId: number) =>
    api.get(`/quizzes/performance/student/${studentId}`),
};

// ============================================================
// Recommendation API
// ============================================================
export const recommendationApi = {
  getRecommendations: (studentId: number) =>
    api.get(`/recommendations/student/${studentId}`),
  markComplete: (id: number) =>
    api.patch(`/recommendations/${id}/complete`),
  dismiss: (id: number) =>
    api.patch(`/recommendations/${id}/dismiss`),
  getWeakTopics: (studentId: number) =>
    api.get(`/recommendations/student/${studentId}/weak-topics`),
};

// ============================================================
// AI Tutor API
// ============================================================
export const aiTutorApi = {
  ask: (data: {
    question: string;
    language: string;
    classId?: number;
    subjectId?: number;
    studentId?: number;
    isVoiceInput?: boolean;
  }) => api.post('/ai-tutor/ask', data),
};

// ============================================================
// Progress API
// ============================================================
export const progressApi = {
  getProgress: (studentId: number) =>
    api.get(`/progress/student/${studentId}`),
  getStats: (studentId: number) =>
    api.get(`/progress/student/${studentId}/stats`),
};

// ============================================================
// Teacher API
// ============================================================
export const teacherApi = {
  getDashboard: (teacherId: number) =>
    api.get(`/teacher/${teacherId}/dashboard`),
  getStudents: (teacherId: number) =>
    api.get(`/teacher/${teacherId}/students`),
  getStudentDetails: (studentId: number) =>
    api.get(`/teacher/student/${studentId}/details`),
};

// ============================================================
// Admin API
// ============================================================
export const adminApi = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: () => api.get('/admin/users'),
  toggleUserActive: (userId: number) =>
    api.patch(`/admin/users/${userId}/toggle-active`),
  uploadSyllabus: (formData: FormData, params?: object) =>
    api.post('/admin/syllabus/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      params
    }),
  getSyllabusDocuments: () => api.get('/admin/syllabus/documents'),
};
