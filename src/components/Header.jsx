import { useState } from 'react'
import { SITE } from '../config'
import { THEMES } from '../theme/themes'
import { useTheme } from '../context/ThemeContext'
export default function Header() {
  const { key, setKey } = useTheme()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="header"><div className="wrap bar">
      <a href="#top" className="logo">{SITE.name}</a>
      <nav aria-label="Main" className={open ? 'open' : ''}>
        <a href="#shop" onClick={close}>Shop</a><a href="#story" onClick={close}>Our story</a>
        <a href="#reviews" onClick={close}>Reviews</a><a href="#contact" onClick={close}>Contact</a>
      </nav>
      <select aria-label="Choose design" value={key} onChange={e => setKey(e.target.value)}>
        {Object.entries(THEMES).map(([k, t]) => <option key={k} value={k}>{t.label}</option>)}
      </select>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
    </div></header>
  )
}
