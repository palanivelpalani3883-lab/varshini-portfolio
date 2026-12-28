import { Braces, CodeXml, Cpu, Palette, Server } from 'lucide-react'
import '../styles/Skills.css'

const groups = [
  { title: 'Programming', icon: Braces, skills: ['Python', 'JavaScript', 'C++'] },
  { title: 'Web Development', icon: CodeXml, skills: ['CSS', 'Node.js'] },
]

export default function Skills() {
  return (
    <section id="skills" className="section-shell section">
      <div className="section-heading">
        <span>02 / Toolkit</span>
        <h2>Technical <em>Skills</em></h2>
      </div>
      <div className="skills-grid">
        {groups.map(({ title, icon: Icon, skills }) => (
          <article className="skill-card" key={title}>
            <div className="skill-card-icon"><Icon size={28} /></div>
            <h3>{title}</h3>
            <div className="skill-list">
              {skills.map((skill) => (
                <span key={skill}><Cpu size={15} /> {skill}</span>
              ))}
            </div>
          </article>
        ))}
        <article className="skill-card skill-card-accent">
          <div className="skill-card-icon"><Palette size={28} /></div>
          <h3>Development Approach</h3>
          <div className="skill-list">
            <span><Server size={15} /> Full-stack mindset</span>
            <span><SparkleIcon /> Problem-first design</span>
          </div>
        </article>
      </div>
    </section>
  )
}

function SparkleIcon() {
  return <span aria-hidden="true" className="mini-spark">✦</span>
}
