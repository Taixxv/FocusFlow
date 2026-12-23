import React from 'react';
import { Bell, Flag, Home, PieChart, Timer, User } from 'lucide-react';
import { useFocusFlow } from '../context/FocusFlowContext';
import { TabId } from '../types';
import { LogoMark } from './LogoMark';

interface NavItem {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: '首頁', icon: Home },
  { id: 'insights', label: '洞察', icon: PieChart },
  { id: 'focus', label: '專注', icon: Timer },
  { id: 'goals', label: '目標', icon: Flag },
  { id: 'profile', label: '我的', icon: User },
];

const ZH_WEEKDAYS = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'] as const;
const EN_WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'] as const;

function getFormattedToday(date = new Date()): { zhDate: string; editorialDate: string } {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekdayIdx = date.getDay();
  return {
    zhDate: `${month}月${day}日 ${ZH_WEEKDAYS[weekdayIdx]}`,
    editorialDate: `${String(month).padStart(2, '0')}.${String(day).padStart(2, '0')} ${EN_WEEKDAYS[weekdayIdx]}`,
  };
}

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const {
    state,
    activeTab,
    setActiveTab,
    setReminderModalOpen,
  } = useFocusFlow();

  const isEditorial = state.theme === 'editorial';
  const { zhDate, editorialDate } = getFormattedToday();

  const achievedCount = (Object.values(state.goals) as Array<typeof state.goals[keyof typeof state.goals]>).filter(
    (g) => {
      const actual = state.categories[g.id].minutes;
      return g.type === 'limit' ? actual <= g.targetMinutes : actual >= g.targetMinutes;
    },
  ).length;

  const getMobileHeaderMeta = () => {
    switch (activeTab) {
      case 'dashboard':
        return {
          title: isEditorial ? 'FOCUSFLOW' : 'FocusFlow',
          subtitle: `早安，${state.userName}`,
          editorialKicker: `DAILY BRIEF · 早安，${state.userName}`,
          rightBadge: zhDate,
          editorialRight: editorialDate,
          showBell: true,
        };
      case 'insights':
        return {
          title: '時間分析',
          subtitle: 'Time Insights',
          editorialKicker: 'TIME INSIGHTS',
          rightBadge: zhDate,
          editorialRight: editorialDate,
          showBell: false,
        };
      case 'focus':
        return {
          title: '專注模式',
          subtitle: 'Focus Mode',
          editorialKicker: 'FOCUS SESSION',
          rightBadge: `今日第 ${state.focusSessionsToday + 1} 次專注`,
          editorialRight: `SESSION #${String(state.focusSessionsToday + 1).padStart(2, '0')}`,
          showBell: false,
        };
      case 'goals':
        return {
          title: '目標設定',
          subtitle: 'Goals',
          editorialKicker: 'CURATED GOALS',
          rightBadge: `今日達成 ${achievedCount} / 4 項`,
          editorialRight: `${achievedCount} / 4 DONE`,
          showBell: false,
        };
      case 'profile':
        return {
          title: '個人紀錄',
          subtitle: 'My Profile',
          editorialKicker: 'PERSONAL ARCHIVE',
          rightBadge: `連續覺察 ${state.awarenessStreakDays} 天`,
          editorialRight: `${state.awarenessStreakDays}-DAY STREAK`,
          showBell: false,
        };
    }
  };

  const headerMeta = getMobileHeaderMeta();

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200"
      style={{
        backgroundColor: 'var(--ff-bg)',
        color: 'var(--ff-on-bg)',
      }}
    >
      {/* Desktop Top Navigation Bar (md and up) — Clean 3-zone Top Bar Contract */}
      <header
        className="hidden md:block sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: isEditorial ? 'rgba(255,255,255,0.92)' : 'rgba(255,248,247,0.92)',
          borderColor: isEditorial ? 'var(--ff-primary)' : 'var(--ff-outline-variant)',
        }}
      >
        <div className="max-w-5xl mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ff-primary)]"
          >
            <span
              className={`w-8 h-8 flex items-center justify-center ${
                isEditorial ? 'rounded-[4px] border border-[var(--ff-outline-variant)]' : 'rounded-[10px]'
              }`}
              style={{
                backgroundColor: isEditorial ? 'var(--ff-surface)' : 'var(--ff-primary-container)',
              }}
            >
              <LogoMark theme={state.theme} size={18} />
            </span>
            <span
              className={`${
                isEditorial ? 'font-editorial tracking-tight' : 'font-headline tracking-tight'
              } text-[18px] font-bold`}
              style={{ color: 'var(--ff-on-surface)' }}
            >
              FocusFlow
            </span>
          </button>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav aria-label="主導覽列" className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer border-b-2 ${
                    isActive
                      ? 'font-semibold'
                      : 'border-transparent hover:opacity-80'
                  }`}
                  style={{
                    color: isActive ? 'var(--ff-primary)' : 'var(--ff-on-surface-variant)',
                    borderBottomColor: isActive ? 'var(--ff-primary)' : 'transparent',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setReminderModalOpen(true)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                isEditorial ? 'rounded-[2px]' : 'rounded-full shadow-sm'
              }`}
              style={{
                backgroundColor: 'var(--ff-primary)',
                color: 'var(--ff-on-primary)',
              }}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>溫柔提醒</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Header (< md) — Faithfully reproduces Stitch Mobile Shell */}
      <div className="w-full max-w-md md:max-w-5xl mx-auto flex-1 flex flex-col pb-24 md:pb-12">
        {isEditorial ? (
          <header
            className="md:hidden px-4 pt-5 pb-3 border-b flex items-end justify-between gap-3"
            style={{ borderColor: 'var(--ff-primary)' }}
          >
            <div className="flex flex-col gap-0.5">
              <span
                className="text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: 'var(--ff-cat-social)' }}
              >
                {headerMeta.editorialKicker}
              </span>
              <span
                className="font-editorial text-[22px] leading-[28px] font-bold tracking-tight"
                style={{ color: 'var(--ff-on-surface)' }}
              >
                {headerMeta.title}
              </span>
            </div>
            <div className="flex items-center gap-2.5 pb-0.5">
              <span
                className="font-mono-num text-[13px] font-medium"
                style={{ color: 'var(--ff-on-surface-variant)' }}
              >
                {headerMeta.editorialRight}
              </span>
              {headerMeta.showBell && (
                <button
                  type="button"
                  aria-label="檢視溫柔提醒"
                  onClick={() => setReminderModalOpen(true)}
                  className="w-9 h-9 rounded-[2px] border flex items-center justify-center relative cursor-pointer transition-colors"
                  style={{
                    borderColor: 'var(--ff-outline-variant)',
                    color: 'var(--ff-primary)',
                  }}
                >
                  <Bell className="w-[18px] h-[18px]" />
                  {!state.reminderDismissed && (
                    <span
                      className="w-1.5 h-1.5 rounded-full absolute top-1.5 right-1.5"
                      style={{ backgroundColor: 'var(--ff-cat-social)' }}
                    />
                  )}
                </button>
              )}
            </div>
          </header>
        ) : (
          <header className="md:hidden px-4 pt-5 pb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-[14px] flex items-center justify-center shadow-sm"
                style={{ backgroundColor: 'var(--ff-primary-container)' }}
              >
                <LogoMark theme={state.theme} size={20} />
              </div>
              <div className="flex flex-col">
                <span
                  className="font-headline text-[16px] leading-[22px] font-semibold tracking-tight"
                  style={{ color: 'var(--ff-on-surface)' }}
                >
                  {headerMeta.title}
                </span>
                <span
                  className="text-[12px] leading-[18px]"
                  style={{ color: 'var(--ff-on-surface-variant)' }}
                >
                  {headerMeta.subtitle}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span
                className="px-3 py-1 rounded-full text-[12px] font-medium shadow-sm tabular-nums"
                style={{
                  backgroundColor:
                    activeTab === 'goals'
                      ? 'var(--ff-secondary-soft)'
                      : activeTab === 'profile'
                        ? 'var(--ff-cat-social-soft)'
                        : 'var(--ff-surface)',
                  color:
                    activeTab === 'goals'
                      ? 'var(--ff-secondary)'
                      : activeTab === 'profile'
                        ? 'var(--ff-primary)'
                        : 'var(--ff-on-surface-variant)',
                }}
              >
                {headerMeta.rightBadge}
              </span>
              {headerMeta.showBell && (
                <button
                  type="button"
                  aria-label="檢視溫柔提醒"
                  onClick={() => setReminderModalOpen(true)}
                  className="w-9 h-9 rounded-full flex items-center justify-center shadow-sm relative cursor-pointer transition-colors"
                  style={{
                    backgroundColor: 'var(--ff-surface)',
                    color: 'var(--ff-primary)',
                  }}
                >
                  <Bell className="w-[18px] h-[18px]" />
                  {!state.reminderDismissed && (
                    <span
                      className="w-2 h-2 rounded-full absolute top-2 right-2"
                      style={{ backgroundColor: 'var(--ff-cat-short)' }}
                    />
                  )}
                </button>
              )}
            </div>
          </header>
        )}

        {/* Desktop Page Heading Strip (md and up) */}
        <div className="hidden md:flex items-end justify-between px-6 pt-7 pb-4">
          <div className="flex flex-col gap-0.5">
            {isEditorial && (
              <span
                className="text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: 'var(--ff-cat-social)' }}
              >
                {headerMeta.editorialKicker}
              </span>
            )}
            <h1
              className={`${
                isEditorial ? 'font-editorial' : 'font-headline'
              } text-[26px] font-bold tracking-tight`}
              style={{ color: 'var(--ff-on-surface)' }}
            >
              {activeTab === 'dashboard' ? `早安，${state.userName}` : headerMeta.title}
            </h1>
            {!isEditorial && (
              <p className="text-[13px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
                {activeTab === 'dashboard'
                  ? '看見自己的時間，做出溫柔的選擇'
                  : headerMeta.subtitle}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3 text-[13px] tabular-nums" style={{ color: 'var(--ff-on-surface-variant)' }}>
            <span>{zhDate}</span>
            <span aria-hidden="true">·</span>
            <span>{activeTab === 'goals' ? `今日達成 ${achievedCount} / 4 項` : `連續覺察 ${state.awarenessStreakDays} 天`}</span>
          </div>
        </div>

        {/* Main Screen Content */}
        <main className="px-4 md:px-6 flex-1">{children}</main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar (< md) */}
      <nav
        aria-label="行動版主導覽列"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t"
        style={{
          backgroundColor: 'var(--ff-surface)',
          borderColor: isEditorial ? 'var(--ff-primary)' : 'rgba(215, 194, 191, 0.35)',
          boxShadow: 'var(--ff-nav-shadow)',
        }}
      >
        <div className="max-w-md mx-auto grid grid-cols-5 items-center py-1.5 px-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setActiveTab(item.id)}
                className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] py-1 cursor-pointer transition-colors duration-150"
                style={{
                  color: isActive ? 'var(--ff-primary)' : 'var(--ff-on-surface-variant)',
                }}
              >
                {isEditorial ? (
                  <>
                    <Icon className="w-5 h-5" strokeWidth={isActive ? 2.2 : 1.75} />
                    <span className={`text-[12px] leading-[16px] ${isActive ? 'font-semibold' : 'font-normal'}`}>
                      {item.label}
                    </span>
                    {isActive && (
                      <span
                        className="w-1 h-1 rounded-full"
                        style={{ backgroundColor: 'var(--ff-cat-social)' }}
                      />
                    )}
                  </>
                ) : (
                  <>
                    <span
                      className="px-3.5 py-1 rounded-full flex items-center justify-center transition-colors duration-150"
                      style={{
                        backgroundColor: isActive ? 'rgba(255, 218, 214, 0.7)' : 'transparent',
                      }}
                    >
                      <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} />
                    </span>
                    <span className={`text-[12px] leading-[16px] ${isActive ? 'font-semibold' : 'font-normal'}`}>
                      {item.label}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
