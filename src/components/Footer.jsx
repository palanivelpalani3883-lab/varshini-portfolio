import { ExternalLink } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="#home" className="nav-logo">V.M</a>
          <p>AI &amp; Web Developer</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </nav>
        <a className="footer-social" href="https://www.linkedin.com/in/varshini-m-851481338" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><ExternalLink size={19} /></a>
      </div>
      <div className="footer-bottom">
        <span>© {year} Varshini M</span>
        <span>Designed with passion and powered by curiosity.</span>
      </div>
    </footer>
  )
}
