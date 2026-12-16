import React from 'react';
import { ThemeMode } from '../types';

interface SwitchProps {
  checked: boolean;
  onChange: () => void;
  label: string;
  theme: ThemeMode;
}

export const Switch: React.FC<SwitchProps> = ({ checked, onChange, label, theme }) => {
  const isEditorial = theme === 'editorial';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative inline-flex shrink-0 cursor-pointer rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ff-primary)] ${
        isEditorial ? 'h-6 w-11 p-0.5' : 'h-7 w-12 p-1'
      }`}
      style={{
        backgroundColor: checked ? 'var(--ff-primary)' : 'var(--ff-surface-high)',
      }}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 rounded-full shadow-sm transition-transform duration-150 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
        style={{ backgroundColor: 'var(--ff-on-primary)' }}
      />
    </button>
  );
};
