import { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Local storage'dan temayı oku, yoksa 'light' yap
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('takuf_theme');
    return savedTheme ? savedTheme : 'light';
  });

  // Tema değiştiğinde HTML <html> etiketine [data-theme] ekle ve kaydet
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('takuf_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
