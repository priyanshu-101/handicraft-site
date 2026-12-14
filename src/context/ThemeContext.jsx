import { createContext, useContext, useEffect, useState } from 'react'
import { THEMES } from '../theme/themes'
const Ctx = createContext(null)
export const useTheme = () => useContext(Ctx)
export function ThemeProvider({ children }) {
  const [key, setKey] = useState(() => localStorage.getItem('theme') || 'indigo')
  useEffect(() => {
    const { label, ...vars } = THEMES[key] || THEMES.indigo
    Object.entries(vars).forEach(([k, v]) => document.documentElement.style.setProperty(k, v))
    localStorage.setItem('theme', key)
  }, [key])
  return <Ctx.Provider value={{ key, setKey }}>{children}</Ctx.Provider>
}
