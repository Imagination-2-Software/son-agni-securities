import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

interface ThemeToggleProps {
  className?: string;
  isScrolled?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = '',
  isScrolled = false,
}) => {
  const { toggleTheme, isDark } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`relative p-2 rounded-full transition-all duration-200 flex items-center justify-center bg-transparent border border-transparent hover:bg-white/10 ${className}`}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {isDark ? (
          <Sun className="w-4 h-4 text-amber-400 hover:text-amber-300 transition-transform duration-200 rotate-0 scale-100" />
        ) : (
          <Moon className={`w-4 h-4 transition-transform duration-200 rotate-0 scale-100 ${
            !isScrolled ? 'text-white' : 'text-zinc-800 dark:text-white'
          }`} />
        )}
      </div>
    </button>
  );
};
