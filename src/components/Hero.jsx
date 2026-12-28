import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Download, Mail, Code2, Braces, BrainCircuit } from 'lucide-react'
import ImageWithFallback from './ImageWithFallback'
import '../styles/Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
      >
        <span className="eyebrow"><span className="status-dot" /> Available for opportunities</span>
        <h1>Hello, I&apos;m <span>Varshini M</span></h1>
        <h2>AI &amp; Web Developer</h2>
        <p className="hero-tagline">Turning Ideas Into Intelligent Digital Experiences.</p>
        <p className="hero-description">
          Motivated engineering student with hands-on experience in Python, JavaScript, C++ and full-stack web development. Passionate about building intelligent applications and solving real-world problems through technology.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore My Work <ArrowRight size={18} /></a>
          <a className="button button-secondary" href="#contact"><Mail size={17} /> Contact Me</a>
          <a className="button button-ghost" href="/resume/Varshini_Resume.pdf" download>Download Resume <Download size={17} /></a>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
      >
        <div className="orbit orbit-one"><Braces size={19} /></div>
        <div className="orbit orbit-two"><Code2 size={18} /></div>
        <div className="orbit orbit-three"><BrainCircuit size={19} /></div>
        <div className="profile-ring">
          <ImageWithFallback
            src="/images/varshini-profile.jpg"
            alt="Portrait of Varshini M"
            className="profile-image"
            fallback={<><span>VM</span><small>Profile photo</small></>}
          />
        </div>
        <div className="hero-badge">
          <strong>AI</strong>
          <span>Future-ready developer</span>
        </div>
      </motion.div>
      <a className="scroll-indicator" href="#about" aria-label="Scroll to about section">
        <span>Scroll</span><ArrowDown size={16} />
      </a>
    </section>
  )
}
