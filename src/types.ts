export type TabId = 'dashboard' | 'insights' | 'focus' | 'goals' | 'profile';

export type ThemeMode = 'warm' | 'editorial';

export type CategoryId = 'study' | 'short' | 'social' | 'reading';

export interface CategoryUsage {
  id: CategoryId;
  label: string;
  insightLabel: string;
  apps: string;
  minutes: number;
  deltaText: string;
  deltaTone: 'positive' | 'negative' | 'neutral';
}

export interface GoalConfig {
  id: CategoryId;
  title: string;
  type: 'limit' | 'target';
  targetMinutes: number;
  minMinutes: number;
  maxMinutes: number;
  stepMinutes: number;
}

export interface WeeklyDayData {
  day: string;
  fullDay: string;
  hours: number;
  studyMins: number;
  shortMins: number;
  socialMins: number;
  readingMins: number;
  isToday?: boolean;
}

export interface UserPreferences {
  gentleOvertimeReminder: boolean;
  bedtimeReflection: boolean;
  weeklyReport: boolean;
  focusDnd: boolean;
}

export interface FocusSessionRecord {
  id: string;
  category: 'study' | 'reading';
  minutes: number;
  completedAt: string;
}

export interface FocusFlowState {
  theme: ThemeMode;
  userName: string;
  userDepartment: string;
  peakFocusHours: string;
  categories: Record<CategoryId, CategoryUsage>;
  goals: Record<CategoryId, GoalConfig>;
  preferences: UserPreferences;
  focusSessionsToday: number;
  focusMinutesToday: number;
  gentlePausesCount: number;
  weeklyFocusHours: number;
  readingStreakDays: number;
  awarenessStreakDays: number;
  reminderDismissed: boolean;
  recentSessions: FocusSessionRecord[];
}
