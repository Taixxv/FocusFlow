import React, { useState } from 'react';
import {
  ArrowDown,
  BookOpen,
  GraduationCap,
  Lightbulb,
  MessageCircle,
  PlayCircle,
  TrendingDown,
} from 'lucide-react';
import {
  formatMinutesCompact,
  formatMinutesVerbose,
  TODAY_WEEKDAY_INDEX,
  useFocusFlow,
  WEEKLY_DATA,
} from '../context/FocusFlowContext';
import { CategoryId } from '../types';

const CATEGORY_ORDER: CategoryId[] = ['study', 'short', 'social', 'reading'];

const CATEGORY_META: Record<
  CategoryId,
  {
    color: string;
    soft: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  study: { color: 'var(--ff-cat-study)', soft: 'var(--ff-cat-study-soft)', icon: GraduationCap },
  short: { color: 'var(--ff-cat-short)', soft: 'var(--ff-cat-short-soft)', icon: PlayCircle },
  social: { color: 'var(--ff-cat-social)', soft: 'var(--ff-cat-social-soft)', icon: MessageCircle },
  reading: { color: 'var(--ff-cat-reading)', soft: 'var(--ff-cat-reading-soft)', icon: BookOpen },
};

export const TimeInsightsView: React.FC = () => {
  const { state } = useFocusFlow();
  const [mode, setMode] = useState<'daily' | 'weekly'>('daily');
  const [selectedCat, setSelectedCat] = useState<CategoryId | null>(null);
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(TODAY_WEEKDAY_INDEX);

  const isEditorial = state.theme === 'editorial';

  const totalMinutes = CATEGORY_ORDER.reduce(
    (sum, id) => sum + state.categories[id].minutes,
    0,
  );

  const selectedDay = WEEKLY_DATA[selectedDayIdx];

  return (
    <div className="flex flex-col gap-4 md:gap-5">
      {/* Daily / Weekly Segmented Tabs */}
      <div className="max-w-md">
        {isEditorial ? (
          <div
            role="tablist"
            aria-label="分析時間區間"
            className="grid grid-cols-2 border-b border-[var(--ff-outline-variant)]"
          >
            <button
              role="tab"
              type="button"
              aria-selected={mode === 'daily'}
              onClick={() => setMode('daily')}
              className={`py-2.5 text-center border-b-2 text-[14px] transition-colors cursor-pointer ${
                mode === 'daily' ? 'font-semibold' : 'font-normal border-transparent'
              }`}
              style={{
                borderBottomColor: mode === 'daily' ? 'var(--ff-primary)' : 'transparent',
                color:
                  mode === 'daily' ? 'var(--ff-primary)' : 'var(--ff-on-surface-variant)',
              }}
            >
              每日分析
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={mode === 'weekly'}
              onClick={() => setMode('weekly')}
              className={`py-2.5 text-center border-b-2 text-[14px] transition-colors cursor-pointer ${
                mode === 'weekly' ? 'font-semibold' : 'font-normal border-transparent'
              }`}
              style={{
                borderBottomColor: mode === 'weekly' ? 'var(--ff-primary)' : 'transparent',
                color:
                  mode === 'weekly' ? 'var(--ff-primary)' : 'var(--ff-on-surface-variant)',
              }}
            >
              每週趨勢
            </button>
          </div>
        ) : (
          <div
            role="tablist"
            aria-label="分析時間區間"
            className="grid grid-cols-2 p-1 rounded-full"
            style={{ backgroundColor: 'var(--ff-surface-container)' }}
          >
            <button
              role="tab"
              type="button"
              aria-selected={mode === 'daily'}
              onClick={() => setMode('daily')}
              className={`py-2 px-4 rounded-full text-[14px] font-semibold transition-all duration-150 cursor-pointer ${
                mode === 'daily' ? 'shadow-sm' : ''
              }`}
              style={{
                backgroundColor: mode === 'daily' ? 'var(--ff-surface)' : 'transparent',
                color:
                  mode === 'daily' ? 'var(--ff-primary)' : 'var(--ff-on-surface-variant)',
              }}
            >
              每日分析
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={mode === 'weekly'}
              onClick={() => setMode('weekly')}
              className={`py-2 px-4 rounded-full text-[14px] font-semibold transition-all duration-150 cursor-pointer ${
                mode === 'weekly' ? 'shadow-sm' : ''
              }`}
              style={{
                backgroundColor: mode === 'weekly' ? 'var(--ff-surface)' : 'transparent',
                color:
                  mode === 'weekly' ? 'var(--ff-primary)' : 'var(--ff-on-surface-variant)',
              }}
            >
              每週趨勢
            </button>
          </div>
        )}
      </div>

      {/* Main Grid: Chart & Summary + Activity Breakdown */}
      {mode === 'daily' ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 items-start">
          {/* Daily Summary & Stacked Bar */}
          <section
            className={`md:col-span-6 p-5 flex flex-col gap-4 ${
              isEditorial
                ? 'border border-[var(--ff-outline-variant)] rounded-[6px]'
                : 'rounded-[24px]'
            }`}
            style={{
              backgroundColor: 'var(--ff-surface)',
              boxShadow: 'var(--ff-card-shadow)',
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                {isEditorial ? (
                  <span
                    className="text-[11px] font-semibold uppercase tracking-widest"
                    style={{ color: 'var(--ff-on-surface-variant)' }}
                  >
                    TODAY TOTAL
                  </span>
                ) : (
                  <span
                    className="text-[12px]"
                    style={{ color: 'var(--ff-on-surface-variant)' }}
                  >
                    今日總計使用
                  </span>
                )}
                <h2
                  className={`${
                    isEditorial ? 'font-editorial mt-0.5' : 'font-headline'
                  } text-[28px] md:text-[32px] leading-[36px] font-bold tabular-nums`}
                  style={{ color: 'var(--ff-on-surface)' }}
                >
                  {formatMinutesVerbose(totalMinutes)}
                </h2>
              </div>

              <div className="flex flex-col items-end gap-1">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-[12px] font-medium tabular-nums ${
                    isEditorial ? 'rounded-[2px]' : 'rounded-full'
                  }`}
                  style={{
                    backgroundColor: 'var(--ff-secondary-soft)',
                    color: 'var(--ff-secondary)',
                  }}
                >
                  {!isEditorial && <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{isEditorial ? '較昨日 -18 分' : '較昨日 -18 分 (-7.5%)'}</span>
                </span>
                <span
                  className={`${
                    isEditorial ? 'font-mono-num' : ''
                  } text-[12px] tabular-nums`}
                  style={{ color: 'var(--ff-on-surface-variant)' }}
                >
                  {isEditorial ? '昨日 4h 00m' : '昨日：4 小時 00 分'}
                </span>
              </div>
            </div>

            {/* Horizontal Stacked Time Distribution Bar */}
            <div className="flex flex-col gap-2">
              <div
                className={`w-full overflow-hidden flex ${
                  isEditorial ? 'h-2.5' : 'h-3.5 rounded-full'
                }`}
                style={{ backgroundColor: 'var(--ff-surface-container)' }}
              >
                {CATEGORY_ORDER.map((id) => {
                  const cat = state.categories[id];
                  const pct = totalMinutes > 0 ? Math.round((cat.minutes / totalMinutes) * 100) : 25;
                  return (
                    <button
                      key={id}
                      type="button"
                      title={`${cat.label} ${pct}%`}
                      aria-label={`${cat.label} ${pct}%`}
                      onClick={() => setSelectedCat(selectedCat === id ? null : id)}
                      className="h-full transition-opacity cursor-pointer"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: CATEGORY_META[id].color,
                        opacity: selectedCat && selectedCat !== id ? 0.45 : 1,
                      }}
                    />
                  );
                })}
              </div>
              <div
                className="flex items-center justify-between text-[12px]"
                style={{ color: 'var(--ff-on-surface-variant)' }}
              >
                <span>08:00 醒來</span>
                <span>
                  {selectedCat
                    ? `${state.categories[selectedCat].insightLabel}：${formatMinutesCompact(
                        state.categories[selectedCat].minutes,
                      )}`
                    : isEditorial
                      ? '尖峰時段：22:00 – 23:30'
                      : '最活躍時段：22:00 – 23:30'}
                </span>
              </div>
            </div>

            {/* Personal Balance Advice Card (nested below chart on desktop left col) */}
            <div
              className={`p-4 flex items-start gap-3 ${
                isEditorial
                  ? 'rounded-[4px]'
                  : 'rounded-[18px] border border-[var(--ff-primary-container)]'
              }`}
              style={{ backgroundColor: 'var(--ff-surface-low)' }}
            >
              {!isEditorial && (
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'var(--ff-cat-social-soft)',
                    color: 'var(--ff-primary)',
                  }}
                >
                  <Lightbulb className="w-[18px] h-[18px]" aria-hidden="true" />
                </div>
              )}
              <div className="flex flex-col gap-1">
                {isEditorial && (
                  <span
                    className="text-[11px] font-semibold uppercase tracking-widest"
                    style={{ color: 'var(--ff-cat-social)' }}
                  >
                    EDITOR&apos;S NOTE
                  </span>
                )}
                <h3
                  className={`${
                    isEditorial ? 'font-editorial text-[18px]' : 'text-[16px]'
                  } font-semibold`}
                  style={{ color: 'var(--ff-on-surface)' }}
                >
                  個人化時間平衡建議
                </h3>
                <p
                  className="text-[14px] leading-[21px] text-pretty"
                  style={{ color: 'var(--ff-on-surface-variant)' }}
                >
                  {isEditorial
                    ? '晚上 11 點後短影音使用較集中，試著把閱讀安排在睡前 15 分鐘，讓夜晚的節奏慢下來。'
                    : '晚上 11 點後短影音使用較集中，試著把閱讀安排在睡前 15 分鐘，能讓入睡更輕鬆喔。'}
                </p>
              </div>
            </div>
          </section>

          {/* Activity Breakdown List */}
          <section
            className={`md:col-span-6 ${
              isEditorial
                ? 'flex flex-col divide-y divide-[var(--ff-outline-variant)] border-y border-[var(--ff-outline-variant)]'
                : 'p-5 rounded-[24px] flex flex-col gap-3.5'
            }`}
            style={{
              backgroundColor: isEditorial ? 'transparent' : 'var(--ff-surface)',
              boxShadow: isEditorial ? 'none' : 'var(--ff-card-shadow)',
            }}
          >
            {!isEditorial && (
              <h2 className="text-[16px] font-semibold" style={{ color: 'var(--ff-on-surface)' }}>
                各類活動時間分配
              </h2>
            )}

            <div className={isEditorial ? 'contents' : 'flex flex-col gap-3'}>
              {CATEGORY_ORDER.map((id) => {
                const cat = state.categories[id];
                const meta = CATEGORY_META[id];
                const Icon = meta.icon;
                const isSelected = selectedCat === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedCat(isSelected ? null : id)}
                    className={`w-full flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      isEditorial
                        ? 'py-3.5 px-1 hover:bg-[var(--ff-surface-low)]/60'
                        : 'p-2 -mx-2 rounded-[14px] hover:bg-[var(--ff-surface-low)]/60'
                    }`}
                    style={{
                      backgroundColor: isSelected ? 'var(--ff-surface-low)' : undefined,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      {isEditorial ? (
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: meta.color }}
                        />
                      ) : (
                        <div
                          className="w-10 h-10 rounded-[14px] flex items-center justify-center shrink-0"
                          style={{ backgroundColor: meta.soft, color: meta.color }}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                      )}
                      <div>
                        <p
                          className="text-[16px] font-semibold"
                          style={{ color: 'var(--ff-on-surface)' }}
                        >
                          {cat.insightLabel}
                        </p>
                        <p className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
                          {cat.apps}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p
                        className={`${
                          isEditorial ? 'font-mono-num' : ''
                        } text-[16px] font-semibold tabular-nums`}
                        style={{ color: 'var(--ff-on-surface)' }}
                      >
                        {formatMinutesCompact(cat.minutes)}
                      </p>
                      <p
                        className="text-[12px] tabular-nums"
                        style={{
                          color:
                            cat.deltaTone === 'positive'
                              ? 'var(--ff-secondary)'
                              : cat.deltaTone === 'negative'
                                ? isEditorial
                                  ? 'var(--ff-tertiary)'
                                  : 'var(--ff-cat-short)'
                                : 'var(--ff-on-surface-variant)',
                        }}
                      >
                        {cat.deltaText}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        /* Weekly Trend Panel */
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 items-start">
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
            <div className="flex items-start justify-between gap-2">
              <div>
                {isEditorial ? (
                  <span
                    className="text-[11px] font-semibold uppercase tracking-widest"
                    style={{ color: 'var(--ff-on-surface-variant)' }}
                  >
                    WEEKLY AVERAGE
                  </span>
                ) : (
                  <span
                    className="text-[12px]"
                    style={{ color: 'var(--ff-on-surface-variant)' }}
                  >
                    本週日均使用
                  </span>
                )}
                <h2
                  className={`${
                    isEditorial ? 'font-editorial mt-0.5' : 'font-headline'
                  } text-[28px] md:text-[32px] leading-[36px] font-bold tabular-nums`}
                  style={{ color: 'var(--ff-on-surface)' }}
                >
                  3 小時 55 分
                </h2>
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
                <span>較上週 -24 分 (-8.4%)</span>
              </span>
            </div>

            {/* Interactive 7-Day Bar Chart */}
            <div className="pt-2">
              <div className="grid grid-cols-7 items-end gap-2 h-40 px-1">
                {WEEKLY_DATA.map((d, idx) => {
                  const isSelected = selectedDayIdx === idx;
                  const heightPct = Math.round((d.hours / 5.4) * 100);
                  let barBg = isEditorial
                    ? 'var(--ff-surface-high)'
                    : 'var(--ff-primary-container)';
                  if (d.isToday || isSelected) {
                    barBg = 'var(--ff-primary)';
                  } else if (d.hours >= 4.7) {
                    barBg = isEditorial ? 'rgba(200, 62, 88, 0.5)' : 'var(--ff-cat-short-soft)';
                  } else if (d.hours <= 3.5) {
                    barBg = 'var(--ff-secondary-soft)';
                  }

                  return (
                    <button
                      key={d.day}
                      type="button"
                      onClick={() => setSelectedDayIdx(idx)}
                      className="flex flex-col items-center gap-1.5 h-full justify-end cursor-pointer group focus-visible:outline-2 focus-visible:outline-[var(--ff-primary)]"
                    >
                      <span
                        className={`${
                          isEditorial ? 'font-mono-num' : ''
                        } text-[12px] tabular-nums ${
                          isSelected || d.isToday ? 'font-semibold' : ''
                        }`}
                        style={{
                          color:
                            isSelected || d.isToday
                              ? 'var(--ff-primary)'
                              : 'var(--ff-on-surface-variant)',
                        }}
                      >
                        {isEditorial ? d.hours.toFixed(1) : `${d.hours.toFixed(1)}h`}
                      </span>
                      <div
                        className={`w-full transition-all duration-150 group-hover:opacity-90 ${
                          isEditorial ? '' : 'rounded-t-[10px]'
                        }`}
                        style={{
                          height: `${heightPct}%`,
                          backgroundColor: barBg,
                        }}
                      />
                      <span
                        className={`text-[12px] ${
                          isSelected || d.isToday ? 'font-semibold' : ''
                        }`}
                        style={{
                          color:
                            isSelected || d.isToday
                              ? 'var(--ff-primary)'
                              : 'var(--ff-on-surface-variant)',
                        }}
                      >
                        {d.day}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Selected Day Details + Balance Advice */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <section
              className={`p-5 flex flex-col gap-3 ${
                isEditorial
                  ? 'border border-[var(--ff-outline-variant)] rounded-[6px]'
                  : 'rounded-[24px]'
              }`}
              style={{
                backgroundColor: 'var(--ff-surface)',
                boxShadow: 'var(--ff-card-shadow)',
              }}
            >
              <div className="flex items-center justify-between">
                <h3
                  className={`${
                    isEditorial ? 'font-editorial text-[18px]' : 'text-[16px]'
                  } font-semibold`}
                  style={{ color: 'var(--ff-on-surface)' }}
                >
                  {selectedDay.fullDay}詳細紀錄{selectedDay.isToday ? '（今日）' : ''}
                </h3>
                <span
                  className="font-mono-num text-[14px] font-semibold"
                  style={{ color: 'var(--ff-primary)' }}
                >
                  {selectedDay.hours.toFixed(1)} 小時
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { label: '課業與筆記', mins: selectedDay.studyMins, color: 'var(--ff-cat-study)' },
                  { label: '短影音', mins: selectedDay.shortMins, color: 'var(--ff-cat-short)' },
                  { label: '社交通訊', mins: selectedDay.socialMins, color: 'var(--ff-cat-social)' },
                  { label: '深度閱讀', mins: selectedDay.readingMins, color: 'var(--ff-cat-reading)' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className={`p-3 flex flex-col gap-0.5 ${
                      isEditorial
                        ? 'rounded-[2px] border border-[var(--ff-outline-variant)]'
                        : 'rounded-[12px]'
                    }`}
                    style={{ backgroundColor: 'var(--ff-surface-low)' }}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: row.color }}
                      />
                      <span
                        className="text-[12px]"
                        style={{ color: 'var(--ff-on-surface-variant)' }}
                      >
                        {row.label}
                      </span>
                    </div>
                    <span
                      className="text-[15px] font-semibold tabular-nums"
                      style={{ color: 'var(--ff-on-surface)' }}
                    >
                      {formatMinutesCompact(row.mins)}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section
              className={`p-5 flex items-start gap-3 ${
                isEditorial
                  ? 'rounded-[6px]'
                  : 'rounded-[24px] border border-[var(--ff-primary-container)]'
              }`}
              style={{ backgroundColor: 'var(--ff-surface-low)' }}
            >
              {!isEditorial && (
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'var(--ff-cat-social-soft)',
                    color: 'var(--ff-primary)',
                  }}
                >
                  <Lightbulb className="w-[18px] h-[18px]" aria-hidden="true" />
                </div>
              )}
              <div className="flex flex-col gap-1">
                {isEditorial && (
                  <span
                    className="text-[11px] font-semibold uppercase tracking-widest"
                    style={{ color: 'var(--ff-cat-social)' }}
                  >
                    EDITOR&apos;S NOTE
                  </span>
                )}
                <h3
                  className={`${
                    isEditorial ? 'font-editorial text-[18px]' : 'text-[16px]'
                  } font-semibold`}
                  style={{ color: 'var(--ff-on-surface)' }}
                >
                  個人化時間平衡建議
                </h3>
                <p
                  className="text-[14px] leading-[21px] text-pretty"
                  style={{ color: 'var(--ff-on-surface-variant)' }}
                >
                  晚上 11 點後短影音使用較集中，試著把閱讀安排在睡前 15 分鐘，能讓入睡更輕鬆喔。
                </p>
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};
