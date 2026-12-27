import React, { useRef } from 'react';
import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../../types/portfolio';
import { setThemeWithTransition } from '../../utils/themeTransition';

interface AnimatedThemeTogglerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  duration?: number;
  fromCenter?: boolean;
  iconClassName?: string;
}

export const AnimatedThemeToggler: React.FC<AnimatedThemeTogglerProps> = ({
  theme,
  onThemeChange,
  duration = 400,
  fromCenter = false,
  iconClassName = 'h-4 w-4',
  className,
  children,
  disabled,
  ...props
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isDark = theme === 'dark';

  const toggleTheme = () => {
    if (!buttonRef.current || disabled) return;
    const nextTheme: ThemeMode = isDark ? 'light' : 'dark';
    setThemeWithTransition(nextTheme, onThemeChange, buttonRef.current, {
      duration,
      fromCenter,
    });
  };

  return (
    <button
      {...props}
      ref={buttonRef}
      type="button"
      disabled={disabled}
      aria-label={
        props['aria-label'] ??
        (isDark ? 'Beralih ke mode terang' : 'Beralih ke mode gelap')
      }
      aria-pressed={isDark}
      onClick={toggleTheme}
      className={className}
    >
      {isDark ? (
        <Sun className={iconClassName} aria-hidden="true" />
      ) : (
        <Moon className={iconClassName} aria-hidden="true" />
      )}
      {children}
    </button>
  );
};
