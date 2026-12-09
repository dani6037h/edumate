export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
}

export interface Profile {
  userId: string;
  userName?: string;
  email?: string;
  bio?: string;
  university?: string;
  major?: string;
  gradeLevel?: string;
  language: 'fa' | 'en';
  theme: 'light' | 'dark' | 'system';
  notificationsEnabled: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
}

export interface Subject {
  id: string;
  name: string;
  description?: string;
  color: string;
  icon: string;
  professor?: string;
  weeklyGoalHours: number;
  totalHoursSpent: number;
  createdAt: string;
  updatedAt: string;
}

export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'pending' | 'in-progress' | 'completed';
export type QuizType = 'mcq' | 'truefalse' | 'custom';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  subjectId?: string;
  dueDate?: string;
  createdAt: string;
  completedAt?: string;
  estimatedMinutes?: number;
  tags?: string[];
}

export interface StudySession {
  id: string;
  title: string;
  subjectId: string;
  startTime: string;
  endTime: string;
  duration: number; // minutes
  priority?: Priority;
  notes?: string;
  completed: boolean;
  createdAt: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  subjectId?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  lastEditedBy?: string;
}

export interface QuizQuestionSourceRef {
  sourceId: string;
  sourceTitle: string;
  answerTitle: string;
  chapterNumber: number;
  chapterTitle: string;
  lessonTitle: string;
  printedPage?: number;
  kind?: 'textbook' | 'practice';
}

export interface QuizSourceRef {
  sourceId: string;
  sourceTitle: string;
  answerTitle: string;
  chapterNumber?: number;
  chapterTitle?: string;
  lessonTitle?: string;
  questionCount: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation?: string;
  type: QuizType;
  sourceRef?: QuizQuestionSourceRef;
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  subjectId: string;
  questions: QuizQuestion[];
  timeLimitMinutes?: number;
  createdAt: string;
  source?: QuizSourceRef;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  score: number;
  totalQuestions: number;
  answers: Record<string, string | number>;
  completedAt: string;
  timeSpentSeconds: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  type: 'task-due' | 'deadline' | 'achievement' | 'reminder' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface StudyStats {
  todayHours: number;
  weekHours: number;
  monthHours: number;
  completedTasks: number;
  pendingTasks: number;
  streakDays: number;
  quizScores: number[];
  subjectProgress: Record<string, number>;
}
