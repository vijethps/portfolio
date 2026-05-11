import React from 'react'
import './Resume.css'

const HIGHLIGHTS = [
  { icon: '🎓', label: 'Education', value: 'B.E ECE · Anna University · CGPA 7.65' },
  { icon: '💼', label: 'Internship', value: 'IoT Intern @ Extol Tech Solution, Erode' },
  { icon: '🚀', label: 'Projects', value: '2 major full-stack applications built end-to-end' },
  { icon: '📜', label: 'Certifications', value: 'NPTEL × 2 + Coursera Design Thinking' },
]

const CERTS = [
  { name: 'Fuzzy Sets, Logic and Systems', org: 'NPTEL', color: '#f89820' },
  { name: 'Introduction To Internet Of Things', org: 'NPTEL', color: '#f89820' },
  { name: 'Design Thinking for Innovation', org: 'Coursera', color: '#0056d2' },
]

export default function Resume() {
  return (
    <section id="resume" className="section resume-sec">
      <div className="container">
        <div className="section-tag">Resume</div>
        <h2 className="section-title">My Qualifications</h2>

        <div className="resume-layout">
          <div className="resume-left">
            <p className="resume-summary">
              Pre-final year engineering student with hands-on experience building production-grade
              full-stack applications using <strong>Java, Spring Boot, React, and PostgreSQL</strong>.
              Passionate about clean architecture, RESTful API design, and solving complex engineering
              challenges with elegant code. Actively seeking <strong>software engineering internships</strong> to
              contribute meaningfully to impactful products.
            </p>

            <div className="highlights-list">
              {HIGHLIGHTS.map(({ icon, label, value }) => (
                <div key={label} className="highlight-item">
                  <span className="highlight-icon">{icon}</span>
                  <div>
                    <div className="highlight-label">{label}</div>
                    <div className="highlight-value">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="certs-block">
              <h4 className="certs-heading">Certifications</h4>
              {CERTS.map(({ name, org, color }) => (
                <div key={name} className="cert-item">
                  <span className="cert-dot" style={{ background: color }} />
                  <div>
                    <div className="cert-name">{name}</div>
                    <div className="cert-org" style={{ color }}>{org}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="resume-right">
            <div className="resume-card">
              <div className="resume-card-icon">📄</div>
              <h3>Vijeth PS — Resume</h3>
              <p>Download the full PDF resume to get a detailed view of my skills, projects, internship, and certifications.</p>
              <a href="/resume.pdf" download className="btn btn-primary resume-dl-btn">
                <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                </svg>
                Download Resume (PDF)
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline resume-view-btn">
                View in Browser ↗
              </a>

              <div className="resume-tags">
                {['Java', 'Spring Boot', 'PostgreSQL', 'React', 'Node.js', 'REST APIs', 'DSA'].map(t => (
                  <span key={t} className="resume-tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
