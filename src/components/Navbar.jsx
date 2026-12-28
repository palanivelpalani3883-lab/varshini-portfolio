import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import '../styles/Navbar.css'

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Education', 'education'],
  ['Certificates', 'certificates'],
  ['Contact', 'contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`} aria-label="Main navigation">
      <a className="nav-logo" href="#home" onClick={closeMenu} aria-label="Back to home">V.M</a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <div className={`nav-links ${open ? 'nav-open' : ''}`}>
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>
        ))}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s Talk</a>
      </div>
    </nav>
  )
}
