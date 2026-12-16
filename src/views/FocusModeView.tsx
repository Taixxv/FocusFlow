import React, { useEffect, useRef, useState } from 'react';
import { BellOff, CheckCircle2, Pause, Play, RotateCcw, Square } from 'lucide-react';
import { useFocusFlow } from '../context/FocusFlowContext';

const CIRCUMFERENCE = 2 * Math.PI * 76; // ~477.52

export const FocusModeView: React.FC = () => {
  const {
    state,
    togglePreference,
    focusPresetRequest,
    clearFocusPresetRequest,
    completeFocusSession,
  } = useFocusFlow();

  const isEditorial = state.theme === 'editorial';

  const [durationMinutes, setDurationMinutes] = useState<number>(25);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(25 * 60);
  const [status, setStatus] = useState<'idle' | 'running' | 'paused' | 'completed'>('idle');
  const [selectedPreset, setSelectedPreset] = useState<'25' | '50' | 'custom'>('25');
  const [customDrawerOpen, setCustomDrawerOpen] = useState<boolean>(false);
  const [focusCategory, setFocusCategory] = useState<'study' | 'reading'>('study');
  const recordedRef = useRef<boolean>(false);

  // Handle incoming focus transition from Gentle Reminder Modal
  useEffect(() => {
    if (!focusPresetRequest) return;
    setDurationMinutes(focusPresetRequest.minutes);
    setRemainingSeconds(focusPresetRequest.minutes * 60);
    setSelectedPreset(focusPresetRequest.minutes === 50 ? '50' : '25');
    setCustomDrawerOpen(false);
    recordedRef.current = false;
    setStatus(focusPresetRequest.autoStart ? 'running' : 'idle');
    clearFocusPresetRequest();
  }, [focusPresetRequest, clearFocusPresetRequest]);

  // Countdown tick
  useEffect(() => {
    if (status !== 'running') return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setStatus('completed');
          if (!recordedRef.current) {
            recordedRef.current = true;
            completeFocusSession(durationMinutes, focusCategory);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [status, durationMinutes, focusCategory, completeFocusSession]);

  const totalSeconds = durationMinutes * 60;
  const progress = totalSeconds > 0 ? 1 - remainingSeconds / totalSeconds : 0;
  const strokeDashoffset = CIRCUMFERENCE * progress;

  const mins = Math.floor(remainingSeconds / 60);
  const secs = remainingSeconds % 60;
  const timeText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const selectMinutes = (m: number, preset: '25' | '50' | 'custom') => {
    setSelectedPreset(preset);
    setDurationMinutes(m);
    setRemainingSeconds(m * 60);
    setStatus('idle');
    recordedRef.current = false;
  };

  const handleStartPause = () => {
    if (status === 'running') {
      setStatus('paused');
    } else if (status === 'completed') {
      setRemainingSeconds(durationMinutes * 60);
      recordedRef.current = false;
      setStatus('running');
    } else {
      setStatus('running');
    }
  };

  const handleEnd = () => {
    const elapsedMinutes = Math.floor((totalSeconds - remainingSeconds) / 60);
    if (elapsedMinutes >= 1 && !recordedRef.current) {
      recordedRef.current = true;
      completeFocusSession(elapsedMinutes, focusCategory);
    }
    setRemainingSeconds(durationMinutes * 60);
    setStatus('idle');
    recordedRef.current = false;
  };

  const getStatusLabel = () => {
    const catName = focusCategory === 'study' ? '課業專注' : '深度閱讀';
    switch (status) {
      case 'running':
        return state.preferences.focusDnd ? '專注進行中・柔和靜音' : `專注進行中・${catName}`;
      case 'paused':
        return '已暫停・深呼吸一下';
      case 'completed':
        return '專注完成・辛苦了！';
      default:
        return `準備就緒・${catName}`;
    }
  };

  const startPauseLabel =
    status === 'running'
      ? '暫停'
      : status === 'paused'
        ? '繼續專注'
        : status === 'completed'
          ? '再來一次'
          : '開始專注';

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 items-start">
      {/* Timer Card (7 cols on desktop) */}
      <section
        className={`md:col-span-7 p-6 flex flex-col items-center gap-5 ${
          isEditorial
            ? 'border border-[var(--ff-outline-variant)] rounded-[6px]'
            : 'rounded-[24px]'
        }`}
        style={{
          backgroundColor: 'var(--ff-surface)',
          boxShadow: 'var(--ff-card-shadow)',
        }}
      >
        {/* Status Pill / Banner */}
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-[12px] font-semibold ${
            isEditorial ? 'rounded-[2px]' : 'rounded-full'
          }`}
          style={{
            backgroundColor:
              status === 'completed'
                ? 'var(--ff-secondary-soft)'
                : isEditorial
                  ? 'var(--ff-primary-container)'
                  : 'var(--ff-cat-social-soft)',
            color:
              status === 'completed'
                ? 'var(--ff-secondary)'
                : isEditorial
                  ? 'var(--ff-on-primary-container)'
                  : 'var(--ff-primary)',
          }}
        >
          {!isEditorial && (
            <span
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor:
                  status === 'completed' ? 'var(--ff-secondary)' : 'var(--ff-primary)',
              }}
            />
          )}
          <span>{getStatusLabel()}</span>
        </div>

        {/* Circular Countdown Ring */}
        <div className="relative w-56 h-56 md:w-64 md:h-64 flex items-center justify-center">
          <svg
            viewBox="0 0 180 180"
            className="w-full h-full -rotate-90"
            role="img"
            aria-label="專注倒數計時器"
          >
            <circle
              cx="90"
              cy="90"
              r="76"
              fill="none"
              stroke="var(--ff-ring-track)"
              strokeWidth={isEditorial ? 5 : 10}
            />
            <circle
              cx="90"
              cy="90"
              r="76"
              fill="none"
              stroke="var(--ff-primary)"
              strokeWidth={isEditorial ? 5 : 10}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap={isEditorial ? 'butt' : 'round'}
              style={{ transition: 'stroke-dashoffset 300ms ease-out' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center gap-1">
            <span
              className="font-mono-num text-[40px] leading-[46px] font-medium tracking-tight tabular-nums"
              style={{ color: 'var(--ff-on-surface)' }}
            >
              {timeText}
            </span>
            <span className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
              {state.preferences.focusDnd ? '柔和降低通知干擾' : '保留一般通知提醒'}
            </span>
          </div>
        </div>

        {/* Duration Presets: 25m / 50m / Custom */}
        <div className="w-full grid grid-cols-3 gap-2">
          {[
            { id: '25' as const, label: '25 分鐘', mins: 25 },
            { id: '50' as const, label: '50 分鐘', mins: 50 },
          ].map((p) => {
            const active = selectedPreset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setCustomDrawerOpen(false);
                  selectMinutes(p.mins, p.id);
                }}
                className={`py-2.5 px-3 text-[13px] font-semibold transition-colors duration-150 cursor-pointer ${
                  isEditorial
                    ? 'rounded-[2px] border'
                    : 'rounded-full'
                }`}
                style={{
                  backgroundColor: active
                    ? isEditorial
                      ? 'var(--ff-primary)'
                      : 'var(--ff-primary-container)'
                    : isEditorial
                      ? 'transparent'
                      : 'var(--ff-surface-low)',
                  borderColor: isEditorial
                    ? active
                      ? 'var(--ff-primary)'
                      : 'var(--ff-outline-variant)'
                    : 'transparent',
                  color: active
                    ? isEditorial
                      ? 'var(--ff-on-primary)'
                      : 'var(--ff-on-primary-container)'
                    : 'var(--ff-on-surface-variant)',
                }}
              >
                {p.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setCustomDrawerOpen((o) => !o)}
            className={`py-2.5 px-3 text-[13px] font-semibold transition-colors duration-150 cursor-pointer ${
              isEditorial ? 'rounded-[2px] border' : 'rounded-full'
            }`}
            style={{
              backgroundColor:
                selectedPreset === 'custom'
                  ? isEditorial
                    ? 'var(--ff-primary)'
                    : 'var(--ff-primary-container)'
                  : isEditorial
                    ? 'transparent'
                    : 'var(--ff-surface-low)',
              borderColor: isEditorial
                ? selectedPreset === 'custom'
                  ? 'var(--ff-primary)'
                  : 'var(--ff-outline-variant)'
                : 'transparent',
              color:
                selectedPreset === 'custom'
                  ? isEditorial
                    ? 'var(--ff-on-primary)'
                    : 'var(--ff-on-primary-container)'
                  : 'var(--ff-on-surface-variant)',
            }}
          >
            自訂
          </button>
        </div>

        {/* Custom Duration Drawer */}
        {customDrawerOpen && (
          <div
            className={`w-full flex items-center justify-between gap-2 p-3 ${
              isEditorial ? 'rounded-[2px]' : 'rounded-[14px]'
            }`}
            style={{ backgroundColor: 'var(--ff-surface-low)' }}
          >
            <span className="text-[12px]" style={{ color: 'var(--ff-on-surface-variant)' }}>
              {isEditorial ? '自訂分鐘數' : '選擇分鐘數'}
            </span>
            <div className="flex items-center gap-1.5">
              {[15, 35, 60].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    selectMinutes(m, 'custom');
                    setCustomDrawerOpen(false);
                  }}
                  className={`px-3 py-1.5 text-[12px] font-medium cursor-pointer transition-colors ${
                    isEditorial
                      ? 'font-mono-num border border-[var(--ff-outline-variant)] bg-[var(--ff-surface)]'
                      : 'rounded-full bg-[var(--ff-surface)] shadow-sm'
                  }`}
                  style={{ color: 'var(--ff-on-surface)' }}
                >
                  {isEditorial ? `${m}m` : `${m}分`}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Primary Controls: Start / Pause / End */}
        <div className="w-full flex items-center gap-3 pt-1">
          <button
            type="button"
            onClick={handleStartPause}
            className={`flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 text-[14px] font-semibold transition-all duration-150 cursor-pointer ${
              isEditorial
                ? 'rounded-[2px] hover:opacity-90'
                : 'rounded-full shadow-sm active:scale-95'
            }`}
            style={{
              backgroundColor: 'var(--ff-primary)',
              color: 'var(--ff-on-primary)',
            }}
          >
            {status === 'running' ? (
              <Pause className="w-[18px] h-[18px]" />
            ) : status === 'completed' ? (
              <RotateCcw className="w-[18px] h-[18px]" />
            ) : (
              <Play className="w-[18px] h-[18px]" />
            )}
            <span>{startPauseLabel}</span>
          </button>

          <button
            type="button"
            onClick={handleEnd}
            className={`inline-flex items-center justify-center gap-1.5 py-3.5 px-5 text-[14px] font-semibold border transition-all duration-150 cursor-pointer ${
              isEditorial ? 'rounded-[2px]' : 'rounded-full active:scale-95'
            }`}
            style={{
              backgroundColor: isEditorial ? 'transparent' : 'var(--ff-surface)',
              borderColor: 'var(--ff-outline-variant)',
              color: 'var(--ff-on-surface-variant)',
            }}
          >
            {!isEditorial && <Square className="w-4 h-4" />}
            <span>結束</span>
          </button>
        </div>
      </section>

      {/* Right Column (5 cols on desktop): DND Toggle + Focus Type & Today's Sessions */}
      <div className="md:col-span-5 flex flex-col gap-4">
        {/* Gentle Notification Reduction Toggle */}
        <section
          className={`p-4 flex items-center justify-between gap-4 ${
            isEditorial ? 'rounded-[6px]' : 'rounded-[24px]'
          }`}
          style={{
            backgroundColor: isEditorial ? 'var(--ff-surface-low)' : 'var(--ff-surface)',
            boxShadow: 'var(--ff-card-shadow)',
          }}
        >
          <div className="flex items-center gap-3">
            {!isEditorial && (
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'var(--ff-secondary-soft)',
                  color: 'var(--ff-cat-reading)',
                }}
              >
                <BellOff className="w-[18px] h-[18px]" />
              </div>
            )}
            <div className="flex flex-col">
              <span
                className="text-[16px] font-semibold"
                style={{ color: 'var(--ff-on-surface)' }}
              >
                柔和靜音通知
              </span>
              <span
                className="text-[12px]"
                style={{ color: 'var(--ff-on-surface-variant)' }}
              >
                {isEditorial
                  ? '降低社群推播干擾，但不強制鎖定手機'
                  : '減少社群推播干擾，但不強制鎖定手機'}
              </span>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={state.preferences.focusDnd}
            aria-label="柔和靜音通知"
            onClick={() => togglePreference('focusDnd')}
            className={`relative inline-flex shrink-0 cursor-pointer rounded-full transition-colors duration-150 ${
              isEditorial ? 'h-6 w-11 p-0.5' : 'h-7 w-12 p-1'
            }`}
            style={{
              backgroundColor: state.preferences.focusDnd
                ? 'var(--ff-primary)'
                : 'var(--ff-surface-high)',
            }}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 rounded-full shadow-sm transition-transform duration-150 ${
                state.preferences.focusDnd ? 'translate-x-5' : 'translate-x-0'
              }`}
              style={{ backgroundColor: 'var(--ff-on-primary)' }}
            />
          </button>
        </section>

        {/* Focus Category & Recent Sessions */}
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
            <h2
              className={`${
                isEditorial ? 'font-editorial text-[17px]' : 'text-[16px]'
              } font-semibold`}
              style={{ color: 'var(--ff-on-surface)' }}
            >
              專注主題與今日紀錄
            </h2>
            <span
              className="font-mono-num text-[12px] tabular-nums"
              style={{ color: 'var(--ff-on-surface-variant)' }}
            >
              累計 {state.focusMinutesToday} 分
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'study', label: '課業專注' },
                { id: 'reading', label: '深度閱讀' },
              ] as const
            ).map((cat) => {
              const active = focusCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFocusCategory(cat.id)}
                  className={`py-2 px-3 text-[13px] font-medium transition-colors cursor-pointer ${
                    isEditorial ? 'rounded-[2px] border' : 'rounded-[12px]'
                  }`}
                  style={{
                    backgroundColor: active
                      ? isEditorial
                        ? 'var(--ff-primary)'
                        : 'var(--ff-primary-container)'
                      : 'var(--ff-surface-low)',
                    borderColor: isEditorial
                      ? active
                        ? 'var(--ff-primary)'
                        : 'var(--ff-outline-variant)'
                      : 'transparent',
                    color: active
                      ? isEditorial
                        ? 'var(--ff-on-primary)'
                        : 'var(--ff-on-primary-container)'
                      : 'var(--ff-on-surface-variant)',
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div
            className="divide-y"
            style={{ borderColor: 'var(--ff-outline-variant)' }}
          >
            {state.recentSessions.slice(0, 3).map((rec) => (
              <div
                key={rec.id}
                className="py-2.5 flex items-center justify-between text-[13px]"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className="w-4 h-4"
                    style={{ color: 'var(--ff-secondary)' }}
                  />
                  <span style={{ color: 'var(--ff-on-surface)' }}>
                    {rec.category === 'study' ? '課業專注' : '深度閱讀'}
                  </span>
                </div>
                <span
                  className="font-mono-num text-[12px] tabular-nums"
                  style={{ color: 'var(--ff-on-surface-variant)' }}
                >
                  {rec.minutes} 分 · {rec.completedAt}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
