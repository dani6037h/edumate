import { lazy, Suspense, type ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAppStore } from './store/useAppStore';
import { AppLayout } from './components/layout/AppLayout';

const DashboardPage = lazy(() => import('./pages/dashboard/DashboardPage').then(module => ({ default: module.DashboardPage })));
const TaskManagerPage = lazy(() => import('./pages/task-manager/TaskManagerPage').then(module => ({ default: module.TaskManagerPage })));
const StudyPlannerPage = lazy(() => import('./pages/study-planner/StudyPlannerPage').then(module => ({ default: module.StudyPlannerPage })));
const AIAssistantPage = lazy(() => import('./pages/ai-assistant/AIAssistantPage').then(module => ({ default: module.AIAssistantPage })));
const SubjectsPage = lazy(() => import('./pages/subjects/SubjectsPage').then(module => ({ default: module.SubjectsPage })));
const NotesPage = lazy(() => import('./pages/notes/NotesPage').then(module => ({ default: module.NotesPage })));
const QuizzesPage = lazy(() => import('./pages/quizzes/QuizzesPage').then(module => ({ default: module.QuizzesPage })));
const AnalyticsPage = lazy(() => import('./pages/analytics/AnalyticsPage').then(module => ({ default: module.AnalyticsPage })));
const SettingsPage = lazy(() => import('./pages/settings/SettingsPage').then(module => ({ default: module.SettingsPage })));
const LoginPage = lazy(() => import('./pages/auth/LoginPage').then(module => ({ default: module.LoginPage })));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage').then(module => ({ default: module.RegisterPage })));

function PageFallback() {
  return (
    <div dir="rtl" className="flex min-h-[50vh] items-center justify-center p-6" role="status" aria-live="polite">
      <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-5 py-4 text-sm font-semibold text-neutral-600 shadow-sm">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary-200 border-t-primary-600" />
        در حال بارگذاری صفحه...
      </div>
    </div>
  );
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user } = useAppStore();
  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

function GuestRoute({ children }: { children: ReactNode }) {
  const { user } = useAppStore();
  return user ? <Navigate to="/dashboard" replace /> : <>{children}</>;
}

function App() {
  const { user } = useAppStore();

  return (
    <Router>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />
          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/tasks" element={<TaskManagerPage />} />
            <Route path="/study-planner" element={<StudyPlannerPage />} />
            <Route path="/ai-assistant" element={<AIAssistantPage />} />
            <Route path="/subjects" element={<SubjectsPage />} />
            <Route path="/notes" element={<NotesPage />} />
            <Route path="/quizzes" element={<QuizzesPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
