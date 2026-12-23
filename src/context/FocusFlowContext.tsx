import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  CategoryId,
  FocusFlowState,
  TabId,
  ThemeMode,
  UserPreferences,
  WeeklyDayData,
} from '../types';

const STORAGE_KEY = 'focusflow_state_v2';

const jsDay = new Date().getDay();
export const TODAY_WEEKDAY_INDEX = jsDay === 0 ? 6 : jsDay - 1;

export const WEEKLY_DATA: WeeklyDayData[] = [
  { day: '一', fullDay: '週一', hours: 4.5, studyMins: 105, shortMins: 82, socialMins: 55, readingMins: 28, isToday: TODAY_WEEKDAY_INDEX === 0 },
  { day: '二', fullDay: '週二', hours: 4.1, studyMins: 96, shortMins: 74, socialMins: 48, readingMins: 28, isToday: TODAY_WEEKDAY_INDEX === 1 },
  { day: '三', fullDay: '週三', hours: 3.7, studyMins: 85, shortMins: 62, socialMins: 43, readingMins: 32, isToday: TODAY_WEEKDAY_INDEX === 2 },
  { day: '四', fullDay: '週四', hours: 4.0, studyMins: 92, shortMins: 68, socialMins: 50, readingMins: 30, isToday: TODAY_WEEKDAY_INDEX === 3 },
  { day: '五', fullDay: '週五', hours: 4.8, studyMins: 80, shortMins: 112, socialMins: 72, readingMins: 24, isToday: TODAY_WEEKDAY_INDEX === 4 },
  { day: '六', fullDay: '週六', hours: 3.4, studyMins: 62, shortMins: 60, socialMins: 42, readingMins: 40, isToday: TODAY_WEEKDAY_INDEX === 5 },
  { day: '日', fullDay: '週日', hours: 3.1, studyMins: 55, shortMins: 48, socialMins: 38, readingMins: 45, isToday: TODAY_WEEKDAY_INDEX === 6 },
];

export const FOUR_WEEK_TREND = [
  { label: '第1週', shortLabel: 'W1', text: '4h 35m', shortText: '4h35', heightPct: 82 },
  { label: '第2週', shortLabel: 'W2', text: '4h 18m', shortText: '4h18', heightPct: 70 },
  { label: '第3週', shortLabel: 'W3', text: '4h 02m', shortText: '4h02', heightPct: 60 },
  { label: '本週', shortLabel: '本週', text: '3h 42m', shortText: '3h42', heightPct: 48, isCurrent: true },
];

const DEFAULT_STATE: FocusFlowState = {
  theme: 'warm',
  userName: '同學',
  userDepartment: '課堂試用版',
  peakFocusHours: '14:00–17:00',
  categories: {
    study: {
      id: 'study',
      label: '課業',
      insightLabel: '課業與筆記',
      apps: 'GoodNotes · Notion · NTU COOL',
      minutes: 85,
      deltaText: '+12% 較昨日',
      deltaTone: 'positive',
    },
    short: {
      id: 'short',
      label: '短影音',
      insightLabel: '短影音',
      apps: 'Reels · TikTok · Shorts',
      minutes: 62,
      deltaText: '-15% 較昨日',
      deltaTone: 'negative',
    },
    social: {
      id: 'social',
      label: '社交',
      insightLabel: '社交通訊',
      apps: 'LINE · Instagram',
      minutes: 43,
      deltaText: '持平',
      deltaTone: 'neutral',
    },
    reading: {
      id: 'reading',
      label: '閱讀',
      insightLabel: '深度閱讀',
      apps: 'Readmoo · 英文專欄',
      minutes: 32,
      deltaText: '+8 分較昨日',
      deltaTone: 'positive',
    },
  },
  goals: {
    short: {
      id: 'short',
      title: '每日短影音上限',
      type: 'limit',
      targetMinutes: 45,
      minMinutes: 15,
      maxMinutes: 120,
      stepMinutes: 5,
    },
    reading: {
      id: 'reading',
      title: '每日閱讀時間',
      type: 'target',
      targetMinutes: 30,
      minMinutes: 10,
      maxMinutes: 120,
      stepMinutes: 5,
    },
    study: {
      id: 'study',
      title: '課業專注目標',
      type: 'target',
      targetMinutes: 90,
      minMinutes: 30,
      maxMinutes: 240,
      stepMinutes: 10,
    },
    social: {
      id: 'social',
      title: '社交與休閒時間',
      type: 'limit',
      targetMinutes: 60,
      minMinutes: 15,
      maxMinutes: 180,
      stepMinutes: 5,
    },
  },
  preferences: {
    gentleOvertimeReminder: true,
    bedtimeReflection: true,
    weeklyReport: false,
    focusDnd: true,
  },
  focusSessionsToday: 2,
  focusMinutesToday: 50,
  gentlePausesCount: 12,
  weeklyFocusHours: 14.5,
  readingStreakDays: 5,
  awarenessStreakDays: 7,
  reminderDismissed: false,
  recentSessions: [
    { id: 's1', category: 'study', minutes: 25, completedAt: '14:25' },
    { id: 's2', category: 'study', minutes: 25, completedAt: '16:10' },
  ],
};

function loadInitialState(): FocusFlowState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<FocusFlowState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      categories: {
        ...DEFAULT_STATE.categories,
        ...(parsed.categories ?? {}),
      },
      goals: {
        ...DEFAULT_STATE.goals,
        ...(parsed.goals ?? {}),
      },
      preferences: {
        ...DEFAULT_STATE.preferences,
        ...(parsed.preferences ?? {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function formatMinutesCompact(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h 00m`;
  return `${h}h ${String(m).padStart(2, '0')}m`;
}

export function formatMinutesVerbose(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m} 分`;
  return `${h} 小時 ${m} 分`;
}

interface FocusFlowContextValue {
  state: FocusFlowState;
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  reminderModalOpen: boolean;
  setReminderModalOpen: (open: boolean) => void;
  setTheme: (theme: ThemeMode) => void;
  adjustGoal: (goalId: CategoryId, delta: number) => void;
  togglePreference: (key: keyof UserPreferences) => void;
  dismissReminder: () => void;
  resetReminder: () => void;
  startPauseFlowToFocus: (autoStart?: boolean) => void;
  focusPresetRequest: { minutes: number; autoStart: boolean; nonce: number } | null;
  clearFocusPresetRequest: () => void;
  completeFocusSession: (minutes: number, category: 'study' | 'reading') => void;
  updateProfileName: (name: string) => void;
  resetDemoData: () => void;
}

const FocusFlowContext = createContext<FocusFlowContextValue | null>(null);

export const FocusFlowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<FocusFlowState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [reminderModalOpen, setReminderModalOpen] = useState(false);
  const [focusPresetRequest, setFocusPresetRequest] = useState<{
    minutes: number;
    autoStart: boolean;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const setTheme = (theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  };

  const adjustGoal = (goalId: CategoryId, delta: number) => {
    setState((prev) => {
      const target = prev.goals[goalId];
      const nextTarget = Math.min(
        target.maxMinutes,
        Math.max(target.minMinutes, target.targetMinutes + delta),
      );
      return {
        ...prev,
        goals: {
          ...prev.goals,
          [goalId]: {
            ...target,
            targetMinutes: nextTarget,
          },
        },
      };
    });
  };

  const togglePreference = (key: keyof UserPreferences) => {
    setState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: !prev.preferences[key],
      },
    }));
  };

  const dismissReminder = () => {
    setState((prev) => ({ ...prev, reminderDismissed: true }));
  };

  const resetReminder = () => {
    setState((prev) => ({ ...prev, reminderDismissed: false }));
  };

  const startPauseFlowToFocus = (autoStart = false) => {
    setReminderModalOpen(false);
    setState((prev) => ({
      ...prev,
      gentlePausesCount: prev.gentlePausesCount + 1,
    }));
    setFocusPresetRequest({
      minutes: 25,
      autoStart,
      nonce: Date.now(),
    });
    setActiveTab('focus');
  };

  const clearFocusPresetRequest = () => {
    setFocusPresetRequest(null);
  };

  const completeFocusSession = (minutes: number, category: 'study' | 'reading') => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setState((prev) => ({
      ...prev,
      focusSessionsToday: prev.focusSessionsToday + 1,
      focusMinutesToday: prev.focusMinutesToday + minutes,
      weeklyFocusHours: Number((prev.weeklyFocusHours + minutes / 60).toFixed(1)),
      categories: {
        ...prev.categories,
        [category]: {
          ...prev.categories[category],
          minutes: prev.categories[category].minutes + minutes,
        },
      },
      recentSessions: [
        {
          id: `s_${Date.now()}`,
          category,
          minutes,
          completedAt: timeStr,
        },
        ...prev.recentSessions,
      ].slice(0, 6),
    }));
  };

  const updateProfileName = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setState((prev) => ({ ...prev, userName: trimmed }));
  };

  const resetDemoData = () => {
    setState(DEFAULT_STATE);
  };

  return (
    <FocusFlowContext.Provider
      value={{
        state,
        activeTab,
        setActiveTab,
        reminderModalOpen,
        setReminderModalOpen,
        setTheme,
        adjustGoal,
        togglePreference,
        dismissReminder,
        resetReminder,
        startPauseFlowToFocus,
        focusPresetRequest,
        clearFocusPresetRequest,
        completeFocusSession,
        updateProfileName,
        resetDemoData,
      }}
    >
      {children}
    </FocusFlowContext.Provider>
  );
};

export function useFocusFlow(): FocusFlowContextValue {
  const ctx = useContext(FocusFlowContext);
  if (!ctx) {
    throw new Error('useFocusFlow must be used within FocusFlowProvider');
  }
  return ctx;
}
