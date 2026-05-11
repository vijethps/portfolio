import React, { useEffect, useRef, useState } from 'react'
import './About.css'

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

const STATS = [
  { value: '7.65', label: 'CGPA', suffix: '' },
  { value: '2',    label: 'Major Projects', suffix: '+' },
  { value: '3',    label: 'Certifications', suffix: '+' },
  { value: '15',   label: 'IoT Internship (days)', suffix: '' },
]

const INTERESTS = [
  { icon: '⚙️', label: 'Backend Systems' },
  { icon: '🧩', label: 'Data Structures & Algorithms' },
  { icon: '🤖', label: 'AI & Machine Learning' },
  { icon: '🌐', label: 'Full Stack Web Dev' },
  { icon: '☁️', label: 'Cloud & DevOps' },
  { icon: '🔐', label: 'System Security' },
]

export default function About() {
  const [ref, visible] = useInView()

  return (
    <section id="about" className="section about" ref={ref}>
      <div className={`container${visible ? ' in-view' : ''}`}>
        <div className="section-tag">About Me</div>
        <h2 className="section-title">Driven by Code,<br />Powered by Curiosity</h2>

        <div className="about-grid">
          {/* Left: Text */}
          <div className="about-text">
            <p>
              I'm <strong>Vijeth PS</strong>, a pre-final year B.E. student specialising in Electronics &amp; Communication
              Engineering at <strong>Rathinam Technical Campus, Anna University</strong>. While my degree is in ECE,
              my heart belongs to software — I've been building full-stack applications, sharpening my
              DSA skills, and exploring backend architecture with Java &amp; Spring Boot.
            </p>
            <p>
              I'm actively seeking <strong>software engineering internships</strong> where I can contribute to
              real-world products while growing alongside talented teams. I bring strong communication skills,
              a collaborative mindset, and an eagerness to learn from every challenge I encounter.
            </p>
            <p>
              Beyond coding, I'm fascinated by AI, the IoT ecosystem (I completed hands-on training
              with Extol Tech Solution), and the intersection of hardware and software that my ECE
              background uniquely affords me.
            </p>

            <div className="about-interests">
              <h4>Areas of Interest</h4>
              <div className="interests-grid">
                {INTERESTS.map(({ icon, label }) => (
                  <span key={label} className="interest-chip">
                    {icon} {label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Stats + Education */}
          <div className="about-sidebar">
            {/* Stats */}
            <div className="stats-grid">
              {STATS.map(({ value, label, suffix }) => (
                <div key={label} className="stat-card">
                  <div className="stat-value">{value}<span>{suffix}</span></div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="edu-card">
              <h4 className="edu-title">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path d="M12 14l9-5-9-5-9 5 9 5z"/>
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
                </svg>
                Education
              </h4>

              <div className="edu-item">
                <div className="edu-degree">B.E — Electronics &amp; Communication Engineering</div>
                <div className="edu-institution">Rathinam Technical Campus, Anna University · Coimbatore</div>
                <div className="edu-meta">
                  <span className="edu-year">2023 – Pursuing</span>
                  <span className="edu-grade">CGPA: 7.65</span>
                </div>
              </div>

              <div className="edu-divider" />

              <div className="edu-item">
                <div className="edu-degree">HSC (XII Standard)</div>
                <div className="edu-institution">Sri Sowdeswari Matric Hr. Sec. School · Salem</div>
                <div className="edu-meta">
                  <span className="edu-year">2022 – 2023</span>
                  <span className="edu-grade">70%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
