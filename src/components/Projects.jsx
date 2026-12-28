import { ArrowUpRight, Link } from 'lucide-react'
import ImageWithFallback from './ImageWithFallback'
import '../styles/Projects.css'

const projects = [
  { name: 'GramCare AI', category: 'Artificial Intelligence / Healthcare', description: 'AI-based healthcare support project designed to help village communities access basic health guidance.', image: '/images/gramcare-ai.jpg', tags: ['AI', 'Python', 'Healthcare'] },
  { name: 'Vulnerability Protector', category: 'Cybersecurity', description: 'Security-focused project that identifies and helps protect against common software vulnerabilities.', image: '/images/vulnerability-protector.jpg', tags: ['Security', 'Python', 'Protection'] },
  { name: 'Placement Prediction AI', category: 'Machine Learning', description: 'Machine learning project that predicts a student’s placement chances from academic and skill data.', image: '/images/placement-prediction.jpg', tags: ['Machine Learning', 'Python', 'Data'] },
]

export default function Projects() {
  return (
    <section id="projects" className="section-shell section">
      <div className="section-heading">
        <span>03 / Selected Work</span>
        <h2>Featured <em>Projects</em></h2>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.name}>
            <div className="project-image-wrap">
              <span className="project-number">0{index + 1}</span>
              <ImageWithFallback src={project.image} alt={`${project.name} project preview`} className="project-image" loading="lazy"
                fallback={<div className="project-fallback"><span>{project.name}</span><small>Project preview</small></div>} />
            </div>
            <div className="project-content">
              <span className="project-category">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="project-actions">
                <button className="project-button" type="button" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>View Project <ArrowUpRight size={17} /></button>
                <span className="github-unavailable" title="GitHub URL not provided"><Link size={17} /> GitHub</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
