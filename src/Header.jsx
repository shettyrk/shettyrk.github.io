import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { ArrowUp, Menu, Moon, Sun, X } from 'lucide-react'
import { nav } from './data.js'

function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const seen = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    nav.forEach(([id]) => { const el = document.getElementById(id); if (el) seen.observe(el) })
    return () => seen.disconnect()
  }, [])
  return active
}

export default function Header() {
  const { scrollY, scrollYProgress } = useScroll()
  const [open, setOpen] = useState(false)
  const [far, setFar] = useState(false)
  const [theme, setTheme] = useState(() => (document.documentElement.classList.contains('light') ? 'light' : 'dark'))
  const active = useActiveSection()

  useEffect(() => scrollY.on('change', y => setFar(y > 700)), [scrollY])
  useEffect(() => {
    document.documentElement.className = theme
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#ffffff')
    try { localStorage.setItem('theme', theme) } catch { /* storage is blocked; the choice lasts for this visit */ }
  }, [theme])

  const items = nav.map(([id, label]) => (
    <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined}
      className={`flex min-h-11 items-center whitespace-nowrap text-[15px] font-medium transition-colors hover:text-ink ${active === id ? 'text-accent-ink' : 'text-soft'}`}>
      {label}
    </a>
  ))
  const icon = 'grid size-11 place-items-center rounded-lg border border-rule hover:border-accent-ink'

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule bg-bg">
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <a href="#home" className="whitespace-nowrap text-lg font-bold tracking-tight">Ramakrishna Shetty</a>
          <nav aria-label="Main" className="hidden gap-5 lg:flex">{items}</nav>
          <div className="flex gap-2">
            <button type="button" className={icon} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button type="button" className={`${icon} lg:hidden`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu"
              aria-label={open ? 'Close menu' : 'Open menu'}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {open && <nav id="menu" aria-label="Mobile" className="wrap grid grid-cols-2 border-t border-rule py-3 lg:hidden">{items}</nav>}
        <motion.div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
      </header>
      {far && (
        <a href="#home" aria-label="Back to top" className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-accent text-on-accent shadow-lg">
          <ArrowUp size={22} />
        </a>
      )}
    </>
  )
}
