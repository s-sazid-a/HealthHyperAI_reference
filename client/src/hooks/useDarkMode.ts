import { useEffect, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';

export const useDarkMode = () => {
  const { theme, toggleTheme } = useTheme();
  const [isDarkMode, setIsDarkMode] = useState(theme === 'dark');

  useEffect(() => {
    setIsDarkMode(theme === 'dark');
  }, [theme]);

  return { isDarkMode, toggleTheme };
};

export default useDarkMode;
