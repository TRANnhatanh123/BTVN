import { ThemeProvider, useTheme } from './ThemeContext.jsx'

function Theme() {
  const { theme, themeName, toggleTheme } = useTheme()

  return (
    <div
      style={{
        background: theme.background,
        color: theme.foreground,
        padding: 24,
        borderRadius: 8,
        textAlign: 'center',
      }}
    >
      <p>Theme hiện tại: {themeName}</p>
      <button
        className="btn"
        onClick={toggleTheme}
        style={{
          background: theme.foreground,
          color: theme.background,
        }}
      >
        Toggle Theme
      </button>
    </div>
  )
}

export default function ThemeSwitcher() {
  return (
    <div className="card">
      <h3>1. Theme Switcher (useContext)</h3>
      <p>Bấm nút để đổi giữa theme sáng và tối, dùng ThemeContext + ThemeProvider.</p>
      <ThemeProvider>
        <Theme />
      </ThemeProvider>
    </div>
  )
}
