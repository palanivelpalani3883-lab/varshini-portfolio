import { GraduationCap, Target, Sparkles } from 'lucide-react'
import ImageWithFallback from './ImageWithFallback'
import '../styles/About.css'

export default function About() {
  return (
    <section id="about" className="section-shell section">
      <div className="section-heading">
        <span>01 / Introduction</span>
        <h2>About <em>Me</em></h2>
      </div>
      <div className="about-grid">
        <div className="about-image-wrap">
          <ImageWithFallback
            src="/images/varshini-profile.jpg"
            alt="Varshini M profile"
            className="about-image"
            fallback={<><span>VM</span><small>Your profile photo</small></>}
          />
          <div className="about-image-frame" />
        </div>
        <div className="about-content">
          <p className="about-lead">
            I&apos;m <strong>Varshini M</strong>, an engineering student passionate about Artificial Intelligence, Web Development, and innovative technology.
          </p>
          <p>I have hands-on experience working with programming languages such as Python, JavaScript, and C++. I enjoy developing practical applications that solve real-world problems.</p>
          <p>Through my projects, I have explored AI-based healthcare assistance, machine learning-based placement prediction, and software vulnerability protection.</p>
          <p>My goal is to become an AI Agent Developer and contribute to meaningful technological innovations.</p>
          <div className="about-facts">
            <div><GraduationCap size={22} /><span><small>Education</small>Engineering Student</span></div>
            <div><Target size={22} /><span><small>Career Goal</small>AI Agent Developer</span></div>
            <div><Sparkles size={22} /><span><small>Interests</small>AI &amp; Web Technology</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
