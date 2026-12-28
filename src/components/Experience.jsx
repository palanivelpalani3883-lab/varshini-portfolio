import { BriefcaseBusiness } from 'lucide-react'
import '../styles/Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section-shell section">
      <div className="section-heading"><span>04 / Journey</span><h2>Professional <em>Experience</em></h2></div>
      <div className="timeline">
        <div className="timeline-line" />
        <article className="timeline-card">
          <div className="timeline-marker"><BriefcaseBusiness size={22} /></div>
          <div className="timeline-meta"><span>Internship</span><strong>1 Month — Completed</strong></div>
          <h3>Web Development Intern</h3>
          <p>Completed a one-month web development internship, gaining practical experience building web pages and applications.</p>
        </article>
      </div>
    </section>
  )
}
