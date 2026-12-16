import React, { useState } from 'react';
import { ArrowRight, BookOpen, Flower2, LineChart, Timer, TrendingDown } from 'lucide-react';
import { formatMinutesCompact, useFocusFlow } from '../context/FocusFlowContext';
import { CategoryId } from '../types';

const CATEGORY_ORDER: CategoryId[] = ['study', 'short', 'social', 'reading'];

const CATEGORY_CSS_COLORS: Record<CategoryId, string> = {
  study: 'var(--ff-cat-study)',
  short: 'var(--ff-cat-short)',
  social: 'var(--ff-cat-social)',
  reading: 'var(--ff-cat-reading)',
};

export const DashboardView: React.FC = () => {
  const {
    state,
    setActiveTab,
    setReminderModalOpen,
    dismissReminder,
    resetReminder,
  } = useFocusFlow();

  const [hoveredCat, setHoveredCat] = useState<CategoryId | null>(null);
  const isEditorial = state.theme === 'editorial';

  const totalMinutes = CATEGORY_ORDER.reduce(
    (sum, id) => sum + state.categories[id].minutes,
    0,
  );

  // Donut chart geometry: r=46 -> circumference = 2 * pi * 46 = 289.0265
  const circumference = 2 * Math.PI * 46;
  const gap = isEditorial ? 4 : 6;

  let cumulativeOffset = 0;
  const segments = CATEGORY_ORDER.map((id) => {
    const cat = state.categories[id];
    const ratio = totalMinutes > 0 ? cat.minutes / totalMinutes : 0.25;
    const pct = Math.round(ratio * 100);
    const rawLength = ratio * circumference;
    const drawLength = Math.max(0, rawLength - gap);
    const offset = -cumulativeOffset;
    cumulativeOffset += rawLength;
    return {
      ...cat,
      pct,
      drawLength,
      offset,
      color: CATEGORY_CSS_COLORS[id],
    };
  });

  const studyAndReadingMins = state.categories.study.minutes + state.categories.reading.minutes;
  const studyReadHours = Math.floor(studyAndReadingMins / 60);
  const studyReadRem = studyAndReadingMins % 60;

  const activeCategory = hoveredCat ? state.categories[hoveredCat] : null;
  const balanceScore = Math.min(
    98,
    Math.max(60, Math.round(84 + (state.focusSessionsToday - 2) * 3)),
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 items-start">
      {/* Left Column on Desktop (7 cols): Donut Chart + Screen Time */}
      <section
        className={`md:col-span-7 p-5 flex flex-col gap-4 ${
          isEditorial
            ? 'border border-[var(--ff-outline-variant)] rounded-[6px]'
            : 'rounded-[24px]'
        }`}
        style={{
          backgroundColor: 'var(--ff-surface)',
          boxShadow: 'var(--ff-card-shadow)',
        }}
      >
        <div
          className={`flex items-start justify-between gap-2 ${
            isEditorial ? 'border-b border-[var(--ff-outline-variant)] pb-3' : ''
          }`}
        >
          <div>
            {isEditorial && (
              <span
                className="block text-[11px] font-semibold uppercase tracking-widest mb-0.5"
                style={{ color: 'var(--ff-on-surface-variant)' }}
              >
                SCREEN TIME
              </span>
            )}
            <h2
              className={`${
                isEditorial ? 'font-editorial text-[18px]' : 'font-headline text-[18px]'
              } font-semibold`}
              style={{ color: 'var(--ff-on-surface)' }}
            >
              今日總使用時間
            </h2>
            {!isEditorial && (
              <p className="text-[12px] mt-0.5" style={{ color: 'var(--ff-on-surface-variant)' }}>
                看見自己的時間，做出溫柔的選擇
              </p>
            )}
          </div>

          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-[12px] font-medium tabular-nums shrink-0 ${
              isEditorial ? 'rounded-[2px]' : 'rounded-full'
            }`}
            style={{
              backgroundColor: 'var(--ff-secondary-soft)',
              color: 'var(--ff-secondary)',
            }}
          >
            {!isEditorial && <TrendingDown className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>較昨日 -18 分</span>
          </span>
        </div>

        {/* Donut Chart + Legend */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 py-1">
          <div
            className={`relative shrink-0 flex items-center justify-center ${
              isEditorial ? 'w-36 h-36 md:w-44 md:h-44' : 'w-40 h-40 md:w-44 md:h-44'
            }`}
          >
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full -rotate-90"
              role="img"
              aria-label="今日時間比例圓環圖"
            >
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="var(--ff-ring-track)"
                strokeWidth={isEditorial ? 11 : 14}
              />
              {segments.map((seg) => (
                <circle
                  key={seg.id}
                  cx="60"
                  cy="60"
                  r="46"
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={hoveredCat === seg.id ? (isEditorial ? 13 : 16) : isEditorial ? 11 : 14}
                  strokeDasharray={`${seg.drawLength} ${circumference}`}
                  strokeDashoffset={seg.offset}
                  strokeLinecap={isEditorial ? 'butt' : 'round'}
                  className="transition-all duration-150 cursor-pointer"
                  onMouseEnter={() => setHoveredCat(seg.id)}
                  onMouseLeave={() => setHoveredCat(null)}
                  onClick={() => setHoveredCat(hoveredCat === seg.id ? null : seg.id)}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-3">
              <span className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
                {activeCategory ? activeCategory.label : '今日累計'}
              </span>
              <span
                className={`${
                  isEditorial ? 'font-editorial' : 'font-headline'
                } text-[22px] leading-[28px] font-bold tabular-nums`}
                style={{ color: 'var(--ff-on-surface)' }}
              >
                {activeCategory
                  ? formatMinutesCompact(activeCategory.minutes)
                  : formatMinutesCompact(totalMinutes)}
              </span>
            </div>
          </div>

          <div className="w-full flex-1 flex flex-col gap-2.5">
            {segments.map((seg, idx) => {
              const isHighlighted = hoveredCat === seg.id;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onMouseEnter={() => setHoveredCat(seg.id)}
                  onMouseLeave={() => setHoveredCat(null)}
                  onClick={() => setHoveredCat(hoveredCat === seg.id ? null : seg.id)}
                  className={`w-full flex items-center justify-between gap-2 text-left transition-opacity cursor-pointer ${
                    isEditorial && idx < segments.length - 1
                      ? 'border-b border-[var(--ff-outline-variant)]/60 pb-2'
                      : 'py-0.5'
                  } ${hoveredCat && !isHighlighted ? 'opacity-60' : 'opacity-100'}`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span
                      className="text-[14px] font-medium"
                      style={{ color: 'var(--ff-on-surface)' }}
                    >
                      {seg.label}
                    </span>
                  </div>
                  <span
                    className={`${
                      isEditorial ? 'font-mono-num text-[13px]' : 'text-[13px]'
                    } tabular-nums`}
                    style={{ color: 'var(--ff-on-surface-variant)' }}
                  >
                    {formatMinutesCompact(seg.minutes)} · {seg.pct}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Right Column on Desktop (5 cols): Gentle Reminder + Today Summary */}
      <div className="md:col-span-5 flex flex-col gap-4">
        {/* Gentle Reminder Card */}
        <section
          className={`p-5 flex flex-col gap-3 border ${
            isEditorial ? 'rounded-[6px]' : 'rounded-[24px]'
          }`}
          style={{
            backgroundColor: isEditorial ? 'var(--ff-cat-social-soft)' : 'var(--ff-surface-low)',
            borderColor: isEditorial
              ? 'rgba(200, 62, 88, 0.3)'
              : 'var(--ff-primary-container)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            {isEditorial ? (
              <span
                className="text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: 'var(--ff-on-primary-container)' }}
              >
                GENTLE REMINDER
              </span>
            ) : (
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'var(--ff-cat-short-soft)' }}
                >
                  <Flower2 className="w-[18px] h-[18px]" style={{ color: 'var(--ff-tertiary)' }} />
                </div>
                <h2
                  className="font-semibold text-[16px]"
                  style={{ color: 'var(--ff-on-surface)' }}
                >
                  溫柔提醒
                </h2>
              </div>
            )}

            <span
              className={`text-[12px] ${
                isEditorial
                  ? ''
                  : 'px-2.5 py-0.5 rounded-full font-medium'
              }`}
              style={{
                backgroundColor: isEditorial ? 'transparent' : 'var(--ff-cat-short-soft)',
                color: isEditorial ? 'var(--ff-on-primary-container)' : '#482900',
              }}
            >
              短影音覺察
            </span>
          </div>

          {state.reminderDismissed ? (
            <div className="flex flex-col gap-2">
              <p
                className={`${
                  isEditorial ? 'font-editorial text-[15px]' : 'text-[14px]'
                } leading-[21px] text-pretty`}
                style={{ color: 'var(--ff-on-surface-variant)' }}
              >
                {isEditorial
                  ? '「沒關係，依照自己的節奏來。15 分鐘後我們再輕聲提醒你一次。」'
                  : '沒關係，依照自己的節奏來。我們會在 15 分鐘後再輕聲提醒你一次。'}
              </p>
              <button
                type="button"
                onClick={resetReminder}
                className="self-start text-[12px] font-medium underline underline-offset-4 cursor-pointer"
                style={{ color: 'var(--ff-primary)' }}
              >
                再次查看提醒
              </button>
            </div>
          ) : (
            <>
              <p
                className={`${
                  isEditorial
                    ? 'font-editorial text-[16px] leading-[23px]'
                    : 'text-[14px] leading-[21px]'
                } text-pretty`}
                style={{
                  color: isEditorial ? 'var(--ff-on-surface)' : 'var(--ff-on-surface-variant)',
                }}
              >
                {isEditorial ? '「' : ''}
                你已經使用短影音{' '}
                <strong className="tabular-nums" style={{ color: 'var(--ff-on-surface)' }}>
                  30 分鐘
                </strong>
                了，原本預計使用{' '}
                <strong className="tabular-nums" style={{ color: 'var(--ff-on-surface)' }}>
                  10 分鐘
                </strong>
                ，想休息一下嗎？
                {isEditorial ? '」' : ''}
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={dismissReminder}
                  className={`py-2.5 px-4 text-[14px] font-semibold transition-all duration-150 cursor-pointer ${
                    isEditorial
                      ? 'rounded-[2px] border border-[var(--ff-primary)] bg-[var(--ff-surface)]'
                      : 'rounded-full bg-[var(--ff-surface)] shadow-sm active:scale-95'
                  }`}
                  style={{
                    color: isEditorial ? 'var(--ff-primary)' : 'var(--ff-on-surface-variant)',
                  }}
                >
                  繼續使用
                </button>
                <button
                  type="button"
                  onClick={() => setReminderModalOpen(true)}
                  className={`py-2.5 px-4 text-[14px] font-semibold transition-all duration-150 cursor-pointer ${
                    isEditorial ? 'rounded-[2px]' : 'rounded-full shadow-sm active:scale-95'
                  }`}
                  style={{
                    backgroundColor: 'var(--ff-primary)',
                    color: 'var(--ff-on-primary)',
                  }}
                >
                  暫停一下
                </button>
              </div>
            </>
          )}
        </section>

        {/* Today Summary & Balance Card */}
        <section
          className={`p-5 flex flex-col gap-3.5 ${
            isEditorial ? 'rounded-[6px]' : 'rounded-[24px]'
          }`}
          style={{
            backgroundColor: isEditorial ? 'var(--ff-surface-low)' : 'var(--ff-surface)',
            boxShadow: 'var(--ff-card-shadow)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              {isEditorial && (
                <span
                  className="block text-[11px] font-semibold uppercase tracking-widest mb-0.5"
                  style={{ color: 'var(--ff-on-surface-variant)' }}
                >
                  DAILY DIGEST
                </span>
              )}
              <h2
                className={`${
                  isEditorial ? 'font-editorial text-[18px]' : 'text-[16px]'
                } font-semibold`}
                style={{ color: 'var(--ff-on-surface)' }}
              >
                今日時間使用摘要
              </h2>
            </div>

            {isEditorial ? (
              <span
                className="font-mono-num text-[13px]"
                style={{ color: 'var(--ff-on-surface)' }}
              >
                平衡度 {balanceScore}/100
              </span>
            ) : (
              <span
                className="px-2.5 py-0.5 rounded-full text-[12px] font-medium tabular-nums"
                style={{
                  backgroundColor: 'var(--ff-cat-social-soft)',
                  color: 'var(--ff-primary)',
                }}
              >
                平衡度 {balanceScore} 分
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div
              className={`p-3.5 flex flex-col gap-1 ${
                isEditorial
                  ? 'rounded-[2px] border border-[var(--ff-outline-variant)] bg-[var(--ff-surface)]'
                  : 'rounded-[14px]'
              }`}
              style={{
                backgroundColor: isEditorial ? 'var(--ff-surface)' : 'rgba(224, 242, 254, 0.6)',
              }}
            >
              <div className="flex items-center gap-1.5">
                {!isEditorial && (
                  <BookOpen
                    className="w-[17px] h-[17px]"
                    style={{ color: 'var(--ff-cat-study)' }}
                    aria-hidden="true"
                  />
                )}
                <span className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
                  課業與閱讀
                </span>
              </div>
              <span
                className={`${
                  isEditorial ? 'font-editorial' : 'font-headline'
                } text-[18px] font-semibold tabular-nums`}
                style={{ color: 'var(--ff-on-surface)' }}
              >
                {studyReadHours}小時 {studyReadRem}分
              </span>
              <span
                className="text-[12px]"
                style={{
                  color: isEditorial ? 'var(--ff-secondary)' : 'var(--ff-on-surface-variant)',
                }}
              >
                已完成今日閱讀目標
              </span>
            </div>

            <div
              className={`p-3.5 flex flex-col gap-1 ${
                isEditorial
                  ? 'rounded-[2px] border border-[var(--ff-outline-variant)] bg-[var(--ff-surface)]'
                  : 'rounded-[14px]'
              }`}
              style={{
                backgroundColor: isEditorial ? 'var(--ff-surface)' : 'rgba(255, 228, 230, 0.6)',
              }}
            >
              <div className="flex items-center gap-1.5">
                {!isEditorial && (
                  <Timer
                    className="w-[17px] h-[17px]"
                    style={{ color: 'var(--ff-cat-social)' }}
                    aria-hidden="true"
                  />
                )}
                <span className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
                  專注模式累計
                </span>
              </div>
              <span
                className={`${
                  isEditorial ? 'font-editorial' : 'font-headline'
                } text-[18px] font-semibold tabular-nums`}
                style={{ color: 'var(--ff-on-surface)' }}
              >
                {state.focusSessionsToday} 次 · {state.focusMinutesToday}分
              </span>
              <span className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
                {isEditorial ? '較昨日 +25 分' : '比昨天多專注 25 分'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab('insights')}
            className={`mt-0.5 w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-[14px] font-semibold transition-all duration-150 cursor-pointer ${
              isEditorial ? 'rounded-[2px]' : 'rounded-full shadow-sm active:scale-95'
            }`}
            style={{
              backgroundColor: 'var(--ff-primary)',
              color: 'var(--ff-on-primary)',
            }}
          >
            {!isEditorial && <LineChart className="w-[18px] h-[18px]" aria-hidden="true" />}
            <span>查看詳細分析</span>
            {isEditorial && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
          </button>
        </section>
      </div>
    </div>
  );
};
