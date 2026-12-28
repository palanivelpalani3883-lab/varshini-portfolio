import { Languages, Lightbulb, UsersRound, Zap } from 'lucide-react'
import '../styles/Strengths.css'

export default function Strengths() {
  const strengths = [
    ['Quick Learner', Zap],
    ['Problem Solving', Lightbulb],
    ['Team Player', UsersRound],
  ]
  return (
    <section className="section-shell section">
      <div className="strengths-layout">
        <div>
          <div className="section-heading"><span>07 / Character</span><h2>Core <em>Strengths</em></h2></div>
          <div className="strength-grid">
            {strengths.map(([label, Icon]) => (
              <article className="strength-card" key={label}><Icon size={24} /><h3>{label}</h3></article>
            ))}
          </div>
        </div>
        <div className="languages-block">
          <div className="language-heading"><Languages size={22} /><span>Languages</span></div>
          <div className="language-tags"><span>Tamil</span><span>English</span></div>
        </div>
      </div>
    </section>
  )
}
