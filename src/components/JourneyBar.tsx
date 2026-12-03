import type { ViewId } from '../types';

interface JourneyBarProps {
  currentStep: 1 | 2 | 3 | 4 | 5;
  onNavigate?: (view: ViewId) => void;
}

const STEPS: { num: 1 | 2 | 3 | 4 | 5; label: string; view: ViewId }[] = [
  { num: 1, label: 'List', view: 'owner' },
  { num: 2, label: 'Discover', view: 'discover' },
  { num: 3, label: 'Book', view: 'details' },
  { num: 4, label: 'Charge', view: 'session' },
  { num: 5, label: 'Settle', view: 'payments' },
];

export function JourneyBar({ currentStep, onNavigate }: JourneyBarProps) {
  return (
    <div className="bg-light-surface border border-border-subtle rounded-md px-5 py-3 flex flex-wrap items-center justify-between gap-3">
      {STEPS.map((step, index) => {
        const isCurrent = step.num === currentStep;
        const isDone = step.num < currentStep;

        return (
          <div key={step.num} className="contents">
            <button
              type="button"
              onClick={() => onNavigate?.(step.view)}
              className="flex items-center gap-2 group rounded-DEFAULT px-1.5 py-0.5 transition-colors hover:bg-light-surface-container-low"
            >
              <span
                className={
                  isCurrent
                    ? 'w-6 h-6 rounded-full bg-ocean-container text-on-ocean-container font-mono text-mono-md flex items-center justify-center border border-ocean/40'
                    : isDone
                      ? 'w-6 h-6 rounded-full bg-emerald-container text-on-emerald-container font-mono text-mono-md flex items-center justify-center border border-light-primary/30'
                      : 'w-6 h-6 rounded-full bg-light-surface-container text-light-on-surface-variant font-mono text-mono-md flex items-center justify-center'
                }
              >
                {isDone ? '✓' : step.num}
              </span>
              <span
                className={
                  isCurrent
                    ? 'font-label text-label-md text-light-secondary whitespace-nowrap'
                    : isDone
                      ? 'font-label text-label-md text-light-primary whitespace-nowrap'
                      : 'font-label text-label-md text-light-on-surface-variant group-hover:text-light-on-surface whitespace-nowrap'
                }
              >
                {step.label}
              </span>
            </button>
            {index < STEPS.length - 1 && (
              <span
                className="material-symbols-outlined text-[16px] text-slate-subtle hidden sm:inline"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
