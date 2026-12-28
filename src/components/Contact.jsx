import { ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react'
import '../styles/Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="section-shell section contact-section">
      <div className="contact-panel">
        <div className="contact-heading">
          <span>08 / Get in touch</span>
          <h2>Let&apos;s Connect and Build <em>Something Amazing.</em></h2>
          <p>Have an opportunity, a project idea, or simply want to connect? I&apos;d be glad to hear from you.</p>
        </div>
        <div className="contact-grid">
          <a className="contact-card" href="mailto:varshinimurali2006@gmail.com">
            <div className="contact-icon"><Mail size={21} /></div>
            <div><small>Email</small><strong>varshinimurali2006@gmail.com</strong></div>
          </a>
          <a className="contact-card" href="tel:+918610264535">
            <div className="contact-icon"><Phone size={21} /></div>
            <div><small>Phone</small><strong>+91 86102 64535</strong></div>
          </a>
          <div className="contact-card">
            <div className="contact-icon"><MapPin size={21} /></div>
            <div><small>Location</small><strong>Karur, Tamil Nadu, India</strong></div>
          </div>
          <a className="contact-card" href="https://www.linkedin.com/in/varshini-m-851481338" target="_blank" rel="noreferrer">
            <div className="contact-icon"><ExternalLink size={21} /></div>
            <div><small>LinkedIn</small><strong>View Profile</strong></div>
          </a>
        </div>
        <div className="contact-actions">
          <a className="button button-primary" href="mailto:varshinimurali2006@gmail.com">Email Me <Send size={18} /></a>
          <a className="button button-secondary" href="https://www.linkedin.com/in/varshini-m-851481338" target="_blank" rel="noreferrer"><ExternalLink size={18} /> LinkedIn</a>
        </div>
      </div>
    </section>
  )
}
