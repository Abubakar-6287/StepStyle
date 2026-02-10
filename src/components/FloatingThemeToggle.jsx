import { useEffect, useState } from 'react';
import { useApp } from '../hooks/useApp';

export default function FloatingThemeToggle() {
  const { isDarkMode, toggleDarkMode } = useApp();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button
      onClick={toggleDarkMode}
      aria-label="Toggle theme"
      className="fixed right-4 bottom-20 z-50 p-3 rounded-full shadow-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-white border border-gray-200 dark:border-gray-700 hover:scale-105 transition"
    >
      {isDarkMode ? '☀️' : '🌙'}
    </button>
  );
}
