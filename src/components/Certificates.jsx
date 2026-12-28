import { ExternalLink } from 'lucide-react'
import ImageWithFallback from './ImageWithFallback'
import '../styles/Certificates.css'

export default function Certificates() {
  return (
    <section id="certificates" className="section-shell section">
      <div className="section-heading"><span>06 / Credentials</span><h2>Certificates &amp; <em>Achievements</em></h2></div>
      <div className="certificates-grid">
        {[1, 2, 3].map((number) => (
          <article className="certificate-card" key={number}>
            <ImageWithFallback src={`/images/certificate-${number}.jpg`} alt={`Certificate ${number} placeholder`} className="certificate-image" loading="lazy"
              fallback={<><strong>Certificate {number}</strong><small>Certificate image placeholder</small></>} />
            <div className="certificate-content">
              <h3>Certificate {number}</h3><p>Issuing organization</p><span>Completion date</span>
              <button type="button" className="certificate-button" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>View Certificate <ExternalLink size={16} /></button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
