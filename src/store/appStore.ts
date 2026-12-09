import type {
  Subject,
  Task,
  StudySession,
  Note,
  Quiz,
  QuizAttempt,
  Conversation,
  Notification,
  User,
  Profile,
} from '../types';
import { StorageAdapter, generateId } from '../utils/helpers';

export interface AppState {
  user: User | null;
  profile: Profile | null;
  subjects: Subject[];
  tasks: Task[];
  sessions: StudySession[];
  notes: Note[];
  quizzes: Quiz[];
  attempts: QuizAttempt[];
  conversations: Conversation[];
  notifications: Notification[];
}

type UserData = Omit<AppState, 'user'>;

const DEFAULT_STATE: AppState = {
  user: null,
  profile: null,
  subjects: [],
  tasks: [],
  sessions: [],
  notes: [],
  quizzes: [],
  attempts: [],
  conversations: [],
  notifications: [],
};

const STORAGE_KEYS = {
  user: 'edumate_user',
  profile: 'edumate_profile',
  subjects: 'edumate_subjects',
  tasks: 'edumate_tasks',
  sessions: 'edumate_sessions',
  notes: 'edumate_notes',
  quizzes: 'edumate_quizzes',
  attempts: 'edumate_attempts',
  conversations: 'edumate_conversations',
  notifications: 'edumate_notifications',
} as const;

const USER_DATA_PREFIX = 'edumate_user_data_v1_';
const LEGACY_MIGRATION_KEY = 'edumate_legacy_data_migrated_v1';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isValidDateOnly(value: unknown): value is string {
  if (!isString(value) || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function isUser(value: unknown): value is User {
  return isRecord(value) && isString(value.id) && isString(value.email) && isString(value.name) && isString(value.createdAt);
}

function isProfile(value: unknown): value is Profile {
  return isRecord(value)
    && isString(value.userId)
    && (value.language === 'fa' || value.language === 'en')
    && (value.theme === 'light' || value.theme === 'dark' || value.theme === 'system')
    && typeof value.notificationsEnabled === 'boolean'
    && typeof value.emailNotifications === 'boolean'
    && typeof value.pushNotifications === 'boolean';
}

function isSubject(value: unknown): value is Subject {
  return isRecord(value)
    && isString(value.id) && isString(value.name) && isString(value.color) && isString(value.icon)
    && isFiniteNumber(value.weeklyGoalHours) && value.weeklyGoalHours >= 1 && value.weeklyGoalHours <= 40
    && isFiniteNumber(value.totalHoursSpent) && value.totalHoursSpent >= 0
    && isString(value.createdAt) && isString(value.updatedAt);
}

function isTask(value: unknown): value is Task {
  return isRecord(value)
    && isString(value.id) && isString(value.title)
    && (value.status === 'pending' || value.status === 'in-progress' || value.status === 'completed')
    && (value.priority === 'low' || value.priority === 'medium' || value.priority === 'high' || value.priority === 'urgent')
    && isString(value.createdAt)
    && (value.dueDate === undefined || isValidDateOnly(value.dueDate))
    && (value.subjectId === undefined || isString(value.subjectId))
    && (value.description === undefined || isString(value.description))
    && (value.completedAt === undefined || (isString(value.completedAt) && Number.isFinite(Date.parse(value.completedAt))))
    && (value.estimatedMinutes === undefined || (isFiniteNumber(value.estimatedMinutes) && value.estimatedMinutes >= 1 && value.estimatedMinutes <= 1440))
    && (value.tags === undefined || (Array.isArray(value.tags) && value.tags.every(isString)));
}

function isSession(value: unknown): value is StudySession {
  return isRecord(value)
    && isString(value.id) && isString(value.title) && isString(value.subjectId)
    && isString(value.startTime) && isString(value.endTime)
    && Number.isFinite(Date.parse(value.startTime)) && Number.isFinite(Date.parse(value.endTime))
    && Date.parse(value.endTime) > Date.parse(value.startTime)
    && isFiniteNumber(value.duration) && Number.isInteger(value.duration) && value.duration > 0 && value.duration <= 1440
    && (value.notes === undefined || isString(value.notes))
    && (value.priority === undefined || value.priority === 'low' || value.priority === 'medium' || value.priority === 'high' || value.priority === 'urgent')
    && typeof value.completed === 'boolean' && isString(value.createdAt);
}

function isNote(value: unknown): value is Note {
  return isRecord(value)
    && isString(value.id) && isString(value.title) && isString(value.content)
    && isString(value.createdAt) && Number.isFinite(Date.parse(value.createdAt))
    && isString(value.updatedAt) && Number.isFinite(Date.parse(value.updatedAt))
    && (value.subjectId === undefined || isString(value.subjectId))
    && (value.tags === undefined || (Array.isArray(value.tags) && value.tags.every(isString)));
}

function isQuiz(value: unknown): value is Quiz {
  if (!isRecord(value) || !isString(value.id) || !isString(value.title) || !isString(value.subjectId) || !isString(value.createdAt) || !Array.isArray(value.questions)) return false;
  if (value.timeLimitMinutes !== undefined && (!isFiniteNumber(value.timeLimitMinutes) || !Number.isInteger(value.timeLimitMinutes) || value.timeLimitMinutes < 1 || value.timeLimitMinutes > 180)) return false;
  if (value.source !== undefined) {
    if (!isRecord(value.source) || !isString(value.source.sourceId) || !isString(value.source.sourceTitle)
      || !isString(value.source.answerTitle) || !Number.isInteger(value.source.questionCount) || Number(value.source.questionCount) < 1) return false;
  }
  return value.questions.length > 0 && value.questions.every(question => {
    if (!isRecord(question) || !isString(question.id) || !isString(question.question) || !question.question.trim()) return false;
    if (question.sourceRef !== undefined) {
      if (!isRecord(question.sourceRef) || !isString(question.sourceRef.sourceId) || !isString(question.sourceRef.sourceTitle)
        || !isString(question.sourceRef.answerTitle) || !Number.isInteger(question.sourceRef.chapterNumber)
        || !isString(question.sourceRef.chapterTitle) || !isString(question.sourceRef.lessonTitle)
        || (question.sourceRef.kind !== undefined && question.sourceRef.kind !== 'textbook' && question.sourceRef.kind !== 'practice')
        || (question.sourceRef.kind === 'practice' && question.sourceRef.printedPage !== undefined)
        || (question.sourceRef.kind !== 'practice' && (!Number.isInteger(question.sourceRef.printedPage) || Number(question.sourceRef.printedPage) < 1))) return false;
    }
    if (question.type === 'mcq') {
      return Array.isArray(question.options) && question.options.length >= 2 && question.options.every(option => isString(option) && option.trim())
        && Number.isInteger(Number(question.correctAnswer)) && Number(question.correctAnswer) >= 1 && Number(question.correctAnswer) <= question.options.length;
    }
    if (question.type === 'truefalse') return question.correctAnswer === 'true' || question.correctAnswer === 'false';
    if (question.type === 'custom') return isString(question.correctAnswer) && Boolean(question.correctAnswer.trim());
    return false;
  });
}

function isQuizAttempt(value: unknown): value is QuizAttempt {
  return isRecord(value)
    && isString(value.id) && isString(value.quizId)
    && isFiniteNumber(value.score) && value.score >= 0 && value.score <= 100
    && Number.isInteger(value.totalQuestions) && isFiniteNumber(value.totalQuestions) && value.totalQuestions > 0
    && isRecord(value.answers) && Object.values(value.answers).every(answer => isString(answer) || isFiniteNumber(answer))
    && isString(value.completedAt) && Number.isFinite(Date.parse(value.completedAt))
    && isFiniteNumber(value.timeSpentSeconds) && value.timeSpentSeconds >= 0;
}

function isConversation(value: unknown): value is Conversation {
  return isRecord(value)
    && isString(value.id) && isString(value.title)
    && Array.isArray(value.messages)
    && value.messages.every(message => isRecord(message)
      && isString(message.id) && (message.role === 'user' || message.role === 'assistant')
      && isString(message.content) && isString(message.timestamp))
    && isString(value.createdAt) && isString(value.updatedAt);
}

function isNotification(value: unknown): value is Notification {
  return isRecord(value)
    && isString(value.id)
    && (value.type === 'task-due' || value.type === 'deadline' || value.type === 'achievement' || value.type === 'reminder' || value.type === 'system')
    && isString(value.title) && isString(value.message)
    && typeof value.read === 'boolean' && isString(value.createdAt)
    && Number.isFinite(Date.parse(value.createdAt))
    && (value.link === undefined || (isString(value.link) && value.link.startsWith('/') && !value.link.startsWith('//')));
}

function filterArray<T>(value: unknown, validator: (item: unknown) => item is T): T[] {
  return Array.isArray(value) ? value.filter(validator) : [];
}

function userDataKey(userId: string): string {
  return `${USER_DATA_PREFIX}${encodeURIComponent(userId)}`;
}

function isUserData(value: unknown): value is UserData {
  return isRecord(value)
    && (value.profile === null || isProfile(value.profile))
    && Array.isArray(value.subjects) && Array.isArray(value.tasks)
    && Array.isArray(value.sessions) && Array.isArray(value.notes)
    && Array.isArray(value.quizzes) && Array.isArray(value.attempts)
    && Array.isArray(value.conversations) && Array.isArray(value.notifications);
}

class AppStore {
  private state: AppState = { ...DEFAULT_STATE };
  private listeners = new Set<() => void>();
  private unclaimedLegacyData: UserData | null = null;

  constructor() {
    this.load();
  }

  getState = (): AppState => this.state;

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private notify(): void {
    for (const listener of [...this.listeners]) listener();
  }

  private readLegacyData(): UserData {
    const storedProfile = StorageAdapter.get<unknown>(STORAGE_KEYS.profile, null);
    return {
      profile: isProfile(storedProfile) ? storedProfile : null,
      subjects: filterArray(StorageAdapter.get<unknown>(STORAGE_KEYS.subjects, []), isSubject),
      tasks: filterArray(StorageAdapter.get<unknown>(STORAGE_KEYS.tasks, []), isTask),
      sessions: filterArray(StorageAdapter.get<unknown>(STORAGE_KEYS.sessions, []), isSession),
      notes: filterArray(StorageAdapter.get<unknown>(STORAGE_KEYS.notes, []), isNote),
      quizzes: filterArray(StorageAdapter.get<unknown>(STORAGE_KEYS.quizzes, []), isQuiz),
      attempts: filterArray(StorageAdapter.get<unknown>(STORAGE_KEYS.attempts, []), isQuizAttempt),
      conversations: filterArray(StorageAdapter.get<unknown>(STORAGE_KEYS.conversations, []), isConversation),
      notifications: filterArray(StorageAdapter.get<unknown>(STORAGE_KEYS.notifications, []), isNotification),
    };
  }

  private hasUserData(data: UserData): boolean {
    return Boolean(data.subjects.length || data.tasks.length || data.sessions.length || data.notes.length
      || data.quizzes.length || data.attempts.length || data.conversations.length || data.notifications.length);
  }

  private readUserData(userId: string): UserData | null {
    const value = StorageAdapter.get<unknown>(userDataKey(userId), null);
    if (!isUserData(value)) return null;
    return {
      profile: value.profile,
      subjects: filterArray(value.subjects, isSubject),
      tasks: filterArray(value.tasks, isTask),
      sessions: filterArray(value.sessions, isSession),
      notes: filterArray(value.notes, isNote),
      quizzes: filterArray(value.quizzes, isQuiz),
      attempts: filterArray(value.attempts, isQuizAttempt),
      conversations: filterArray(value.conversations, isConversation),
      notifications: filterArray(value.notifications, isNotification),
    };
  }

  private persistUserData(state: AppState): boolean {
    if (!state.user) return true;
    const { user: _user, ...data } = state;
    const saved = StorageAdapter.set(userDataKey(state.user.id), data);
    if (saved) {
      // Remove the old unscoped copies once the account-scoped record is safely written.
      for (const [key, storageKey] of Object.entries(STORAGE_KEYS)) {
        if (key !== 'user') StorageAdapter.remove(storageKey);
      }
    }
    return saved;
  }

  private persistGlobalState(state: AppState): boolean {
    // Only the active account identifier is global. All academic records live in its scoped key.
    return StorageAdapter.set(STORAGE_KEYS.user, state.user);
  }

  private load(): void {
    const storedUser = StorageAdapter.get<unknown>(STORAGE_KEYS.user, null);
    const user = isUser(storedUser) ? storedUser : null;
    const legacyData = this.readLegacyData();

    if (user) {
      const savedUserData = this.readUserData(user.id);
      const legacyBelongsToUser = !legacyData.profile || legacyData.profile.userId === user.id;
      const userData = savedUserData ?? (legacyBelongsToUser ? legacyData : { ...DEFAULT_STATE, user: null, profile: null, subjects: [], tasks: [], sessions: [], notes: [], quizzes: [], attempts: [], conversations: [], notifications: [] });
      this.state = { ...DEFAULT_STATE, ...userData, user, profile: userData.profile?.userId === user.id ? userData.profile : null };
      if (!savedUserData && this.hasUserData(userData)) StorageAdapter.set(LEGACY_MIGRATION_KEY, true);
      this.persistUserData(this.state);
    } else {
      this.state = { ...DEFAULT_STATE };
      if (!StorageAdapter.get<boolean>(LEGACY_MIGRATION_KEY, false) && this.hasUserData(legacyData)) {
        this.unclaimedLegacyData = legacyData;
      }
    }
  }

  private commit(nextState: AppState): boolean {
    const dataSaved = this.persistUserData(nextState);
    const userSaved = dataSaved && this.persistGlobalState(nextState);
    this.state = nextState;
    this.notify();
    return dataSaved && userSaved;
  }

  login(user: User, profile: Profile): void {
    if (this.state.user?.id === user.id) {
      this.commit({ ...this.state, user, profile: this.state.profile ?? profile });
      return;
    }

    const savedData = this.readUserData(user.id);
    let nextData: UserData;
    if (savedData) {
      nextData = savedData;
    } else if (this.unclaimedLegacyData) {
      // One-time migration of data left by the original single-profile version.
      nextData = this.unclaimedLegacyData;
      this.unclaimedLegacyData = null;
      StorageAdapter.set(LEGACY_MIGRATION_KEY, true);
    } else {
      nextData = {
        profile: null, subjects: [], tasks: [], sessions: [], notes: [], quizzes: [],
        attempts: [], conversations: [], notifications: [],
      };
    }

    const matchingProfile = nextData.profile?.userId === user.id ? nextData.profile : null;
    this.commit({ ...DEFAULT_STATE, ...nextData, user, profile: matchingProfile ?? profile });
  }

  logout(): void {
    this.persistUserData(this.state);
    this.commit({ ...DEFAULT_STATE });
  }

  updateProfile(profile: Profile): void {
    if (!this.state.user || profile.userId !== this.state.user.id) return;
    this.commit({ ...this.state, profile });
  }

  restoreBackup(backup: unknown): boolean {
    if (!this.state.user || !isRecord(backup) || backup.app !== 'EduMate AI' || backup.version !== 1
      || !isRecord(backup.user) || backup.user.id !== this.state.user.id
      || backup.user.email !== this.state.user.email || !isUserData(backup.data)) return false;

    const data = backup.data;
    if (data.profile !== null && (!isProfile(data.profile) || data.profile.userId !== this.state.user.id)) return false;

    const subjects = filterArray(data.subjects, isSubject);
    const subjectIds = new Set(subjects.map(subject => subject.id));
    const quizzes = filterArray(data.quizzes, isQuiz).map(quiz => ({
      ...quiz,
      subjectId: subjectIds.has(quiz.subjectId) ? quiz.subjectId : '',
    }));
    const quizIds = new Set(quizzes.map(quiz => quiz.id));
    const restoredData: UserData = {
      profile: data.profile,
      subjects,
      tasks: filterArray(data.tasks, isTask).map(task => ({
        ...task,
        subjectId: task.subjectId && subjectIds.has(task.subjectId) ? task.subjectId : undefined,
      })),
      sessions: filterArray(data.sessions, isSession).map(session => ({
        ...session,
        subjectId: subjectIds.has(session.subjectId) ? session.subjectId : '',
      })),
      notes: filterArray(data.notes, isNote).map(note => ({
        ...note,
        subjectId: note.subjectId && subjectIds.has(note.subjectId) ? note.subjectId : undefined,
      })),
      quizzes,
      attempts: filterArray(data.attempts, isQuizAttempt).filter(attempt => quizIds.has(attempt.quizId)),
      conversations: filterArray(data.conversations, isConversation),
      notifications: filterArray(data.notifications, isNotification).slice(0, 100),
    };

    if (!StorageAdapter.set(userDataKey(this.state.user.id), restoredData)) return false;
    this.commit({ ...DEFAULT_STATE, ...restoredData, user: this.state.user, profile: restoredData.profile ?? this.state.profile });
    return true;
  }

  reset(): void {
    StorageAdapter.clearEduMateData();
    for (const key of Object.values(STORAGE_KEYS)) StorageAdapter.remove(key);
    this.unclaimedLegacyData = null;
    this.state = { ...DEFAULT_STATE };
    this.notify();
  }

  addSubject(subject: Subject): void {
    this.commit({ ...this.state, subjects: [...this.state.subjects, subject] });
  }

  updateSubject(id: string, updates: Partial<Subject>): void {
    this.commit({
      ...this.state,
      subjects: this.state.subjects.map(subject =>
        subject.id === id ? { ...subject, ...updates, updatedAt: new Date().toISOString() } : subject,
      ),
    });
  }

  deleteSubject(id: string): void {
    this.commit({
      ...this.state,
      subjects: this.state.subjects.filter(subject => subject.id !== id),
      tasks: this.state.tasks.map(task => task.subjectId === id ? { ...task, subjectId: undefined } : task),
      sessions: this.state.sessions.map(session => session.subjectId === id ? { ...session, subjectId: '' } : session),
      notes: this.state.notes.map(note => note.subjectId === id ? { ...note, subjectId: undefined } : note),
      quizzes: this.state.quizzes.map(quiz => quiz.subjectId === id ? { ...quiz, subjectId: '' } : quiz),
    });
  }

  addTask(task: Task): void {
    this.commit({ ...this.state, tasks: [...this.state.tasks, task] });
    if (task.dueDate) this.addNotification({
      id: generateId(), type: 'task-due', title: 'مهلت تکلیف ثبت شد',
      message: `برای «${task.title}» مهلت ${task.dueDate} تعیین شده است.`, read: false,
      createdAt: new Date().toISOString(), link: '/tasks',
    });
  }

  updateTask(id: string, updates: Partial<Task>): void {
    const previous = this.state.tasks.find(task => task.id === id);
    this.commit({
      ...this.state,
      tasks: this.state.tasks.map(task => {
        if (task.id !== id) return task;
        const next = { ...task, ...updates };
        if (updates.status === 'completed' && task.status !== 'completed') next.completedAt = updates.completedAt ?? new Date().toISOString();
        if (updates.status && updates.status !== 'completed') next.completedAt = undefined;
        return next;
      }),
    });
    if (previous && updates.status === 'completed' && previous.status !== 'completed') {
      this.addNotification({
        id: generateId(), type: 'achievement', title: 'یک تکلیف تکمیل شد',
        message: `تکلیف «${previous.title}» با موفقیت انجام شد.`, read: false,
        createdAt: new Date().toISOString(), link: '/tasks',
      });
    }
  }

  deleteTask(id: string): void {
    this.commit({ ...this.state, tasks: this.state.tasks.filter(task => task.id !== id) });
  }

  addSession(session: StudySession): void {
    this.commit({ ...this.state, sessions: [...this.state.sessions, session] });
    this.addNotification({
      id: generateId(), type: 'reminder', title: 'جلسهٔ مطالعه برنامه‌ریزی شد',
      message: `جلسهٔ «${session.title}» به برنامه اضافه شد.`, read: false,
      createdAt: new Date().toISOString(), link: '/study-planner',
    });
  }

  updateSession(id: string, updates: Partial<StudySession>): void {
    const previous = this.state.sessions.find(session => session.id === id);
    this.commit({
      ...this.state,
      sessions: this.state.sessions.map(session => session.id === id ? { ...session, ...updates } : session),
    });
    if (previous && updates.completed === true && !previous.completed) {
      this.addNotification({
        id: generateId(), type: 'achievement', title: 'جلسهٔ مطالعه تکمیل شد',
        message: `جلسهٔ «${previous.title}» به‌عنوان انجام‌شده ثبت شد.`, read: false,
        createdAt: new Date().toISOString(), link: '/study-planner',
      });
    }
  }

  deleteSession(id: string): void {
    this.commit({ ...this.state, sessions: this.state.sessions.filter(session => session.id !== id) });
  }

  addNote(note: Note): void {
    this.commit({ ...this.state, notes: [note, ...this.state.notes] });
  }

  updateNote(id: string, updates: Partial<Note>): boolean {
    if (!this.state.notes.some(note => note.id === id)) return false;
    return this.commit({
      ...this.state,
      notes: this.state.notes.map(note => note.id === id ? { ...note, ...updates } : note),
    });
  }

  deleteNote(id: string): void {
    this.commit({ ...this.state, notes: this.state.notes.filter(note => note.id !== id) });
  }

  addQuiz(quiz: Quiz): void {
    this.commit({ ...this.state, quizzes: [quiz, ...this.state.quizzes] });
  }

  updateQuiz(id: string, updates: Partial<Quiz>): void {
    this.commit({
      ...this.state,
      quizzes: this.state.quizzes.map(quiz => quiz.id === id ? { ...quiz, ...updates } : quiz),
    });
  }

  deleteQuiz(id: string): void {
    this.commit({
      ...this.state,
      quizzes: this.state.quizzes.filter(quiz => quiz.id !== id),
      attempts: this.state.attempts.filter(attempt => attempt.quizId !== id),
    });
  }

  addAttempt(attempt: QuizAttempt): void {
    this.commit({ ...this.state, attempts: [...this.state.attempts, attempt] });
    this.addNotification({
      id: generateId(), type: 'achievement', title: 'نتیجهٔ آزمون ثبت شد',
      message: `نتیجهٔ شما ${attempt.score}٪ است.`, read: false,
      createdAt: new Date().toISOString(), link: '/quizzes',
    });
  }

  addConversation(conversation: Conversation): void {
    this.commit({ ...this.state, conversations: [conversation, ...this.state.conversations] });
  }

  updateConversation(id: string, updates: Partial<Conversation>): void {
    this.commit({
      ...this.state,
      conversations: this.state.conversations.map(conversation =>
        conversation.id === id ? { ...conversation, ...updates } : conversation,
      ),
    });
  }

  deleteConversation(id: string): void {
    this.commit({ ...this.state, conversations: this.state.conversations.filter(conversation => conversation.id !== id) });
  }

  addNotification(notification: Notification): void {
    if (!this.state.profile?.notificationsEnabled) return;
    this.commit({ ...this.state, notifications: [notification, ...this.state.notifications].slice(0, 100) });
  }

  markNotificationRead(id: string): void {
    this.commit({
      ...this.state,
      notifications: this.state.notifications.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    });
  }

  markAllNotificationsRead(): void {
    this.commit({ ...this.state, notifications: this.state.notifications.map(notification => ({ ...notification, read: true })) });
  }

  clearNotifications(): void {
    this.commit({ ...this.state, notifications: [] });
  }

  refreshDeadlineNotifications(now = new Date()): void {
    if (!this.state.user || !this.state.profile?.notificationsEnabled) return;
    const reminderCutoff = new Date(now);
    reminderCutoff.setDate(reminderCutoff.getDate() + 3);
    const nextNotifications: Notification[] = [];

    for (const task of this.state.tasks) {
      if (task.status === 'completed' || !task.dueDate) continue;
      const dueAt = new Date(`${task.dueDate}T23:59:59`);
      if (!Number.isFinite(dueAt.getTime()) || dueAt.getTime() > reminderCutoff.getTime()) continue;
      const link = `/tasks?task=${encodeURIComponent(task.id)}`;
      if (this.state.notifications.some(notification => notification.type === 'deadline' && notification.link === link)) continue;
      const overdue = dueAt.getTime() < now.getTime();
      nextNotifications.push({
        id: generateId(),
        type: 'deadline',
        title: overdue ? 'مهلت یک تکلیف گذشته است' : 'مهلت تکلیف نزدیک است',
        message: `مهلت «${task.title}» ${overdue ? 'گذشته است' : 'تا سه روز آینده فرا می‌رسد'}.`,
        read: false,
        createdAt: now.toISOString(),
        link,
      });
    }

    if (nextNotifications.length) {
      this.commit({ ...this.state, notifications: [...nextNotifications, ...this.state.notifications].slice(0, 100) });
    }
  }
}

export const store = new AppStore();
