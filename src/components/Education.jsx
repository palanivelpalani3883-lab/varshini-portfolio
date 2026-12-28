import { GraduationCap } from 'lucide-react'
import '../styles/Education.css'

export default function Education() {
  return (
    <section id="education" className="section-shell section">
      <div className="section-heading"><span>05 / Education</span><h2>Academic <em>Background</em></h2></div>
      <div className="education-timeline">
        <article className="education-card">
          <div className="education-icon"><GraduationCap size={28} /></div>
          <div><span className="education-status">Pursuing</span><h3>Bachelor&apos;s Degree</h3><p>P.G.P College of Engineering and Technology</p></div>
        </article>
      </div>
    </section>
  )
}
