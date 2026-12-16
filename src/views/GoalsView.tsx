import React from 'react';
import { BookOpen, GraduationCap, MessageCircle, Minus, PlayCircle, Plus } from 'lucide-react';
import { useFocusFlow } from '../context/FocusFlowContext';
import { CategoryId } from '../types';

const GOAL_ORDER: CategoryId[] = ['short', 'reading', 'study', 'social'];

const GOAL_VISUALS: Record<
  CategoryId,
  {
    barColor: string;
    iconBg: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  short: {
    barColor: 'var(--ff-cat-short)',
    iconBg: 'var(--ff-cat-short-soft)',
    icon: PlayCircle,
  },
  reading: {
    barColor: 'var(--ff-cat-reading)',
    iconBg: 'var(--ff-cat-reading-soft)',
    icon: BookOpen,
  },
  study: {
    barColor: 'var(--ff-cat-study)',
    iconBg: 'var(--ff-cat-study-soft)',
    icon: GraduationCap,
  },
  social: {
    barColor: 'var(--ff-cat-social)',
    iconBg: 'var(--ff-cat-social-soft)',
    icon: MessageCircle,
  },
};

export const GoalsView: React.FC = () => {
  const { state, adjustGoal } = useFocusFlow();
  const isEditorial = state.theme === 'editorial';

  const getFeedback = (id: CategoryId, current: number, target: number) => {
    const pct = Math.round((current / target) * 100);
    if (id === 'short') {
      if (current > target) {
        return {
          text: isEditorial
            ? `今天多滑了 ${current - target} 分鐘，覺察到就是好的開始。`
            : `今天多滑了 ${current - target} 分鐘，沒關係，覺察到就是好的開始。`,
          toneColor: 'var(--ff-tertiary)',
        };
      }
      return {
        text: `距離每日上限還有 ${target - current} 分鐘，節奏掌控得很好。`,
        toneColor: 'var(--ff-secondary)',
      };
    }

    if (id === 'reading') {
      if (current >= target) {
        return {
          text: `已達成今日目標（${pct}%），表現很棒！`,
          toneColor: 'var(--ff-secondary)',
        };
      }
      return {
        text: `還差 ${target - current} 分鐘就能達成今日閱讀目標（${pct}%）。`,
        toneColor: 'var(--ff-on-surface-variant)',
      };
    }

    if (id === 'study') {
      if (current >= target) {
        return {
          text: `已達成今日課業目標（${pct}%），辛苦了！`,
          toneColor: 'var(--ff-secondary)',
        };
      }
      return {
        text: isEditorial
          ? `還差 ${target - current} 分鐘達成今日課業目標（${pct}%）。`
          : `還差 ${target - current} 分鐘就能達成今日課業目標（${pct}%）。`,
        toneColor: 'var(--ff-on-surface-variant)',
      };
    }

    // social
    if (current <= target) {
      return {
        text: `距離每日上限還有 ${target - current} 分鐘，節奏很剛好。`,
        toneColor: 'var(--ff-secondary)',
      };
    }
    return {
      text: `今天多聊了 ${current - target} 分鐘，記得留點安靜時間給自己。`,
      toneColor: 'var(--ff-tertiary)',
    };
  };

  return (
    <div className="flex flex-col gap-4">
      <p
        className="text-[14px] leading-[20px] text-pretty max-w-2xl"
        style={{ color: 'var(--ff-on-surface-variant)' }}
      >
        目標是給自己的溫柔參考，隨時都能依照課業與生活節奏彈性調整。
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {GOAL_ORDER.map((id) => {
          const goal = state.goals[id];
          const current = state.categories[id].minutes;
          const visual = GOAL_VISUALS[id];
          const Icon = visual.icon;
          const pctWidth = Math.min(100, Math.round((current / goal.targetMinutes) * 100));
          const feedback = getFeedback(id, current, goal.targetMinutes);

          return (
            <section
              key={id}
              className={`flex flex-col gap-3 ${
                isEditorial
                  ? 'p-4 border border-[var(--ff-outline-variant)] rounded-[6px]'
                  : 'p-5 rounded-[24px]'
              }`}
              style={{
                backgroundColor: 'var(--ff-surface)',
                boxShadow: 'var(--ff-card-shadow)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  {!isEditorial && (
                    <div
                      className="w-9 h-9 rounded-[12px] flex items-center justify-center shrink-0"
                      style={{ backgroundColor: visual.iconBg, color: visual.barColor }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  )}
                  <div>
                    <h2
                      className="text-[16px] font-semibold"
                      style={{ color: 'var(--ff-on-surface)' }}
                    >
                      {goal.title}
                    </h2>
                    <p
                      className="text-[12px] tabular-nums"
                      style={{ color: 'var(--ff-on-surface-variant)' }}
                    >
                      {goal.type === 'limit' ? `目前使用 ${current} 分鐘` : `目前完成 ${current} 分鐘`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={`${goal.title} 減少 ${goal.stepMinutes} 分鐘`}
                    onClick={() => adjustGoal(id, -goal.stepMinutes)}
                    disabled={goal.targetMinutes <= goal.minMinutes}
                    className={`flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 ${
                      isEditorial
                        ? 'w-8 h-8 border border-[var(--ff-outline-variant)] rounded-[2px] hover:border-[var(--ff-primary)]'
                        : 'w-9 h-9 rounded-full bg-[var(--ff-surface-low)] hover:bg-[var(--ff-surface-container)]'
                    }`}
                    style={{ color: 'var(--ff-on-surface)' }}
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <span
                    className={`${
                      isEditorial ? 'font-mono-num' : 'font-headline'
                    } text-[16px] font-semibold tabular-nums min-w-[52px] text-center`}
                    style={{ color: 'var(--ff-primary)' }}
                  >
                    {isEditorial ? `${goal.targetMinutes}分` : `${goal.targetMinutes} 分`}
                  </span>

                  <button
                    type="button"
                    aria-label={`${goal.title} 增加 ${goal.stepMinutes} 分鐘`}
                    onClick={() => adjustGoal(id, goal.stepMinutes)}
                    disabled={goal.targetMinutes >= goal.maxMinutes}
                    className={`flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 ${
                      isEditorial
                        ? 'w-8 h-8 border border-[var(--ff-outline-variant)] rounded-[2px] hover:border-[var(--ff-primary)]'
                        : 'w-9 h-9 rounded-full bg-[var(--ff-surface-low)] hover:bg-[var(--ff-surface-container)]'
                    }`}
                    style={{ color: 'var(--ff-on-surface)' }}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                className={`w-full overflow-hidden ${
                  isEditorial ? 'h-1.5' : 'h-2.5 rounded-full'
                }`}
                style={{ backgroundColor: 'var(--ff-surface-container)' }}
              >
                <div
                  className={`h-full transition-all duration-150 ${
                    isEditorial ? '' : 'rounded-full'
                  }`}
                  style={{
                    width: `${pctWidth}%`,
                    backgroundColor: visual.barColor,
                  }}
                />
              </div>

              <p className="text-[12px] tabular-nums" style={{ color: feedback.toneColor }}>
                {feedback.text}
              </p>
            </section>
          );
        })}
      </div>
    </div>
  );
};
