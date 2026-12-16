import React, { useState } from 'react';
import { BookOpen, Check, Edit3, Flower2, RotateCcw, Timer } from 'lucide-react';
import { Switch } from '../components/Switch';
import { FOUR_WEEK_TREND, useFocusFlow } from '../context/FocusFlowContext';

export const ProfileView: React.FC = () => {
  const {
    state,
    setTheme,
    togglePreference,
    updateProfileName,
    resetDemoData,
  } = useFocusFlow();

  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(state.userName);

  const isEditorial = state.theme === 'editorial';

  const handleSaveName = () => {
    updateProfileName(nameDraft);
    setEditingName(false);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 items-start">
      {/* Left Column on Desktop (5 cols): Identity + Achievements + 4-Week Trend */}
      <div className="md:col-span-5 flex flex-col gap-4">
        {/* Identity Card */}
        <section
          className={`flex items-center gap-4 ${
            isEditorial
              ? 'pb-4 border-b border-[var(--ff-outline-variant)]'
              : 'p-5 rounded-[24px]'
          }`}
          style={{
            backgroundColor: isEditorial ? 'transparent' : 'var(--ff-surface)',
            boxShadow: isEditorial ? 'none' : 'var(--ff-card-shadow)',
          }}
        >
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 text-[18px] font-bold ${
              isEditorial ? 'font-editorial' : 'font-headline'
            }`}
            style={{
              backgroundColor: isEditorial ? 'var(--ff-primary)' : 'var(--ff-primary-container)',
              color: isEditorial ? 'var(--ff-on-primary)' : 'var(--ff-primary)',
            }}
          >
            {state.userName.slice(0, 2)}
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-1">
            {editingName ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveName();
                    if (e.key === 'Escape') setEditingName(false);
                  }}
                  aria-label="編輯名稱"
                  className="w-32 px-2.5 py-1 text-[14px] rounded-[6px] border border-[var(--ff-outline-variant)] bg-[var(--ff-surface)]"
                  style={{ color: 'var(--ff-on-surface)' }}
                  autoFocus
                />
                <button
                  type="button"
                  onClick={handleSaveName}
                  aria-label="儲存名稱"
                  className="p-1.5 rounded-[6px] cursor-pointer"
                  style={{
                    backgroundColor: 'var(--ff-primary)',
                    color: 'var(--ff-on-primary)',
                  }}
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <h2
                  className={`${
                    isEditorial ? 'font-editorial' : 'font-headline'
                  } text-[18px] font-semibold truncate`}
                  style={{ color: 'var(--ff-on-surface)' }}
                >
                  {state.userName}
                </h2>
                <button
                  type="button"
                  aria-label="編輯個人名稱"
                  onClick={() => {
                    setNameDraft(state.userName);
                    setEditingName(true);
                  }}
                  className="p-1 rounded-full hover:opacity-80 cursor-pointer"
                  style={{ color: 'var(--ff-on-surface-variant)' }}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <p className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
              {state.userDepartment} · 最常專注時段 {state.peakFocusHours}
            </p>
          </div>
        </section>

        {/* Daily & Weekly Achievements */}
        <section
          className={`${
            isEditorial
              ? 'grid grid-cols-3 border border-[var(--ff-outline-variant)] rounded-[6px] divide-x divide-[var(--ff-outline-variant)]'
              : 'p-5 rounded-[24px] flex flex-col gap-3'
          }`}
          style={{
            backgroundColor: 'var(--ff-surface)',
            boxShadow: 'var(--ff-card-shadow)',
          }}
        >
          {!isEditorial && (
            <h2 className="text-[16px] font-semibold" style={{ color: 'var(--ff-on-surface)' }}>
              每日與每週成就
            </h2>
          )}

          <div className={isEditorial ? 'contents' : 'grid grid-cols-3 gap-2.5'}>
            <div
              className={`flex flex-col items-center text-center gap-1 ${
                isEditorial ? 'p-3.5' : 'p-3 rounded-[14px]'
              }`}
              style={{
                backgroundColor: isEditorial ? 'transparent' : 'rgba(209, 250, 229, 0.7)',
              }}
            >
              {!isEditorial && (
                <BookOpen className="w-5 h-5" style={{ color: 'var(--ff-cat-reading)' }} />
              )}
              <span
                className={`${
                  isEditorial ? 'font-editorial text-[18px]' : 'text-[16px]'
                } font-semibold tabular-nums`}
                style={{ color: 'var(--ff-on-surface)' }}
              >
                {state.readingStreakDays} 天
              </span>
              <span className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
                閱讀達標
              </span>
            </div>

            <div
              className={`flex flex-col items-center text-center gap-1 ${
                isEditorial ? 'p-3.5' : 'p-3 rounded-[14px]'
              }`}
              style={{
                backgroundColor: isEditorial ? 'transparent' : 'rgba(255, 228, 230, 0.7)',
              }}
            >
              {!isEditorial && (
                <Flower2 className="w-5 h-5" style={{ color: 'var(--ff-cat-social)' }} />
              )}
              <span
                className={`${
                  isEditorial ? 'font-editorial text-[18px]' : 'text-[16px]'
                } font-semibold tabular-nums`}
                style={{ color: isEditorial ? 'var(--ff-cat-social)' : 'var(--ff-on-surface)' }}
              >
                {state.gentlePausesCount} 次
              </span>
              <span className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
                溫柔暫停
              </span>
            </div>

            <div
              className={`flex flex-col items-center text-center gap-1 ${
                isEditorial ? 'p-3.5' : 'p-3 rounded-[14px]'
              }`}
              style={{
                backgroundColor: isEditorial ? 'transparent' : 'rgba(224, 242, 254, 0.7)',
              }}
            >
              {!isEditorial && (
                <Timer className="w-5 h-5" style={{ color: 'var(--ff-cat-study)' }} />
              )}
              <span
                className={`${
                  isEditorial ? 'font-editorial text-[18px]' : 'text-[16px]'
                } font-semibold tabular-nums`}
                style={{ color: 'var(--ff-on-surface)' }}
              >
                {state.weeklyFocusHours}h
              </span>
              <span className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
                本週專注
              </span>
            </div>
          </div>
        </section>

        {/* 4-Week Improvement Trend */}
        <section
          className={`p-5 flex flex-col gap-3 ${
            isEditorial ? 'rounded-[6px]' : 'rounded-[24px]'
          }`}
          style={{
            backgroundColor: isEditorial ? 'var(--ff-surface-low)' : 'var(--ff-surface)',
            boxShadow: 'var(--ff-card-shadow)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              className={`${
                isEditorial ? 'font-editorial text-[18px]' : 'text-[16px]'
              } font-semibold`}
              style={{ color: 'var(--ff-on-surface)' }}
            >
              使用時間改善趨勢
            </h2>
            <span
              className="text-[12px] tabular-nums"
              style={{ color: 'var(--ff-secondary)' }}
            >
              4 週減少 53 分/日
            </span>
          </div>

          <div className="grid grid-cols-4 items-end gap-3 h-28 pt-2">
            {FOUR_WEEK_TREND.map((wk, idx) => {
              let barColor = 'var(--ff-surface-high)';
              if (wk.isCurrent) {
                barColor = 'var(--ff-primary)';
              } else if (idx === 1) {
                barColor = isEditorial ? 'var(--ff-surface-highest)' : 'var(--ff-primary-container)';
              } else if (idx === 2) {
                barColor = isEditorial ? 'rgba(200, 62, 88, 0.6)' : 'rgba(224, 79, 95, 0.7)';
              }

              return (
                <div
                  key={wk.label}
                  className="flex flex-col items-center gap-1 h-full justify-end"
                >
                  <span
                    className={`${
                      isEditorial ? 'font-mono-num' : ''
                    } text-[12px] tabular-nums ${wk.isCurrent ? 'font-semibold' : ''}`}
                    style={{
                      color: wk.isCurrent
                        ? 'var(--ff-primary)'
                        : 'var(--ff-on-surface-variant)',
                    }}
                  >
                    {isEditorial ? wk.shortText : wk.text}
                  </span>
                  <div
                    className={`w-full ${isEditorial ? '' : 'rounded-t-[10px]'}`}
                    style={{
                      height: `${wk.heightPct}%`,
                      backgroundColor: barColor,
                    }}
                  />
                  <span
                    className={`text-[12px] ${wk.isCurrent ? 'font-semibold' : ''}`}
                    style={{
                      color: wk.isCurrent
                        ? 'var(--ff-primary)'
                        : 'var(--ff-on-surface-variant)',
                    }}
                  >
                    {isEditorial ? wk.shortLabel : wk.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Right Column on Desktop (7 cols): Preferences + Visual Style Switcher */}
      <div className="md:col-span-7 flex flex-col gap-4">
        <section
          className={`${
            isEditorial
              ? 'flex flex-col divide-y divide-[var(--ff-outline-variant)] border-y border-[var(--ff-outline-variant)]'
              : 'p-5 rounded-[24px] flex flex-col gap-4'
          }`}
          style={{
            backgroundColor: isEditorial ? 'transparent' : 'var(--ff-surface)',
            boxShadow: isEditorial ? 'none' : 'var(--ff-card-shadow)',
          }}
        >
          {!isEditorial && (
            <h2 className="text-[16px] font-semibold" style={{ color: 'var(--ff-on-surface)' }}>
              通知、提醒與個人化設定
            </h2>
          )}

          <div className={isEditorial ? 'contents' : 'flex flex-col gap-4'}>
            {[
              {
                key: 'gentleOvertimeReminder' as const,
                title: '溫柔超時提醒',
                desc: '超過預期時間時以溫暖提示詢問是否休息',
              },
              {
                key: 'bedtimeReflection' as const,
                title: '睡前覺察小語',
                desc: '每晚 23:00 顯示今日時間平衡總結',
              },
              {
                key: 'weeklyReport' as const,
                title: '每週時間平衡週報',
                desc: '週日晚間提供個人化生活分配建議',
              },
            ].map((item) => (
              <div
                key={item.key}
                className={`flex items-center justify-between gap-3 ${
                  isEditorial ? 'py-3.5' : ''
                }`}
              >
                <div>
                  <p
                    className="text-[14px] font-medium"
                    style={{ color: 'var(--ff-on-surface)' }}
                  >
                    {item.title}
                  </p>
                  <p className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
                    {item.desc}
                  </p>
                </div>

                <Switch
                  checked={state.preferences[item.key]}
                  onChange={() => togglePreference(item.key)}
                  label={item.title}
                  theme={state.theme}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Interface Style Switcher (Warm Flow vs Popbee Editorial) */}
        <section
          className={`p-5 flex flex-col gap-3.5 ${
            isEditorial
              ? 'border border-[var(--ff-outline-variant)] rounded-[6px]'
              : 'rounded-[24px]'
          }`}
          style={{
            backgroundColor: 'var(--ff-surface)',
            boxShadow: 'var(--ff-card-shadow)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2
                className={`${
                  isEditorial ? 'font-editorial text-[17px]' : 'text-[16px]'
                } font-semibold`}
                style={{ color: 'var(--ff-on-surface)' }}
              >
                介面視覺主題
              </h2>
              <p className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
                依心情切換柔霧日常或編輯刊物版面風格
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTheme('warm')}
              className={`p-3.5 text-left border transition-all duration-150 cursor-pointer flex items-center justify-between ${
                isEditorial ? 'rounded-[4px]' : 'rounded-[16px]'
              }`}
              style={{
                backgroundColor:
                  state.theme === 'warm' ? '#FFF0EE' : 'var(--ff-surface-low)',
                borderColor:
                  state.theme === 'warm' ? '#BA1A1A' : 'var(--ff-outline-variant)',
              }}
            >
              <div>
                <p className="text-[14px] font-semibold" style={{ color: '#1C1A24' }}>
                  溫柔日常 Warm Flow
                </p>
                <p className="text-[12px]" style={{ color: '#484555' }}>
                  柔粉暖調 · 圓潤卡片
                </p>
              </div>
              <span
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0"
                style={{
                  borderColor: '#BA1A1A',
                  backgroundColor: state.theme === 'warm' ? '#BA1A1A' : 'transparent',
                }}
              >
                {state.theme === 'warm' && <Check className="w-3 h-3 text-white" />}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setTheme('editorial')}
              className={`p-3.5 text-left border transition-all duration-150 cursor-pointer flex items-center justify-between ${
                isEditorial ? 'rounded-[4px]' : 'rounded-[16px]'
              }`}
              style={{
                backgroundColor:
                  state.theme === 'editorial' ? '#FFF0F2' : 'var(--ff-surface-low)',
                borderColor:
                  state.theme === 'editorial' ? '#111111' : 'var(--ff-outline-variant)',
              }}
            >
              <div>
                <p className="font-editorial text-[14px] font-semibold" style={{ color: '#111111' }}>
                  編輯刊物 Popbee Editorial
                </p>
                <p className="text-[12px]" style={{ color: '#525252' }}>
                  極簡純白 · 襯線報刊
                </p>
              </div>
              <span
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0"
                style={{
                  borderColor: '#111111',
                  backgroundColor: state.theme === 'editorial' ? '#111111' : 'transparent',
                }}
              >
                {state.theme === 'editorial' && <Check className="w-3 h-3 text-white" />}
              </span>
            </button>
          </div>

          <div className="pt-1 flex justify-end">
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium hover:underline cursor-pointer"
              style={{ color: 'var(--ff-on-surface-variant)' }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重設今日示範數據</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
