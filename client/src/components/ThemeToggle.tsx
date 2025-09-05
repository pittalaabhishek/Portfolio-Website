import { useTheme } from './ThemeProvider';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-20 right-4 z-50 p-3 rounded-full bg-card border border-border hover:bg-muted transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
      data-testid="theme-toggle"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      {theme === 'dark' ? (
        <i className="fas fa-sun text-xl text-yellow-400" />
      ) : (
        <i className="fas fa-moon text-xl text-blue-600" />
      )}
    </button>
  );
}