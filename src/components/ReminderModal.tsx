import React, { useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';
import { useFocusFlow } from '../context/FocusFlowContext';

export const ReminderModal: React.FC = () => {
  const {
    state,
    reminderModalOpen,
    setReminderModalOpen,
    startPauseFlowToFocus,
    dismissReminder,
  } = useFocusFlow();

  const isEditorial = state.theme === 'editorial';
  const shortMinutes = state.categories.short.minutes;
  const overMinutes = Math.max(0, shortMinutes - 10);

  useEffect(() => {
    if (!reminderModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setReminderModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [reminderModalOpen, setReminderModalOpen]);

  if (!reminderModalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reminder-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      style={{ backgroundColor: isEditorial ? 'rgba(17,17,17,0.4)' : 'rgba(28,26,36,0.32)' }}
      onClick={() => setReminderModalOpen(false)}
    >
      <div
        className={`w-full max-w-sm p-6 flex flex-col gap-4 ${
          isEditorial
            ? 'rounded-[6px] border border-[var(--ff-primary)]'
            : 'rounded-[24px] shadow-xl'
        }`}
        style={{ backgroundColor: 'var(--ff-surface)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`flex items-center justify-between ${
            isEditorial ? 'border-b border-[var(--ff-outline-variant)] pb-3' : ''
          }`}
        >
          {isEditorial ? (
            <span
              className="text-[12px] font-semibold tracking-widest uppercase"
              style={{ color: 'var(--ff-cat-social)' }}
            >
              PAUSE &amp; BREATHE
            </span>
          ) : (
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" style={{ color: 'var(--ff-cat-short)' }} />
              <h3
                id="reminder-modal-title"
                className="font-headline text-[18px] font-semibold"
                style={{ color: 'var(--ff-on-surface)' }}
              >
                先喘口氣嗎？
              </h3>
            </div>
          )}

          <button
            type="button"
            aria-label="關閉"
            onClick={() => setReminderModalOpen(false)}
            className={`min-w-[36px] min-h-[36px] flex items-center justify-center transition-colors ${
              isEditorial
                ? 'text-[var(--ff-on-surface-variant)] hover:text-[var(--ff-primary)]'
                : 'rounded-full bg-[var(--ff-surface-low)] text-[var(--ff-on-surface-variant)] hover:bg-[var(--ff-surface-container)]'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isEditorial && (
          <h3
            id="reminder-modal-title"
            className="font-editorial text-[20px] font-semibold"
            style={{ color: 'var(--ff-on-surface)' }}
          >
            先喘口氣，換個節奏吧？
          </h3>
        )}

        <p
          className="text-[14px] leading-[21px] text-pretty"
          style={{ color: 'var(--ff-on-surface-variant)' }}
        >
          你已經滑了 <span className="tabular-nums font-semibold" style={{ color: 'var(--ff-on-surface)' }}>{shortMinutes} 分鐘</span> 的短影音，比原本預計的 10 分鐘多出{' '}
          <span className="tabular-nums font-semibold" style={{ color: 'var(--ff-on-surface)' }}>{overMinutes} 分鐘</span>。不用有壓力，只是溫柔提醒你現在的選擇。
        </p>

        <div className="flex flex-col gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => startPauseFlowToFocus(true)}
            className={`w-full py-3 px-4 text-center text-[14px] font-semibold transition-colors cursor-pointer ${
              isEditorial ? 'rounded-[2px]' : 'rounded-full shadow-sm'
            }`}
            style={{
              backgroundColor: 'var(--ff-primary)',
              color: 'var(--ff-on-primary)',
            }}
          >
            暫停一下，進入 25 分鐘專注
          </button>
          <button
            type="button"
            onClick={() => {
              dismissReminder();
              setReminderModalOpen(false);
            }}
            className={`w-full py-2.5 px-4 text-[14px] font-semibold transition-colors cursor-pointer ${
              isEditorial
                ? 'rounded-[2px] border border-[var(--ff-outline-variant)]'
                : 'rounded-full bg-[var(--ff-surface-low)]'
            }`}
            style={{ color: 'var(--ff-on-surface-variant)' }}
          >
            我知道了，繼續使用
          </button>
        </div>
      </div>
    </div>
  );
};
