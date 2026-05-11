import React, { useEffect, useRef, useState } from 'react'
import './Skills.css'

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

const SKILL_CATEGORIES = [
  {
    category: 'Languages',
    icon: '💻',
    skills: [
      { name: 'Java', level: 85, color: '#f89820' },
      { name: 'C Programming', level: 75, color: '#5c6bc0' },
      { name: 'JavaScript', level: 72, color: '#f7df1e' },
      { name: 'SQL', level: 78, color: '#00758f' },
    ]
  },
  {
    category: 'Frameworks & Tools',
    icon: '⚙️',
    skills: [
      { name: 'Spring Boot', level: 80, color: '#6db33f' },
      { name: 'React.js', level: 70, color: '#61dafb' },
      { name: 'Node.js', level: 68, color: '#68a063' },
      { name: 'Express.js', level: 65, color: '#8a90b4' },
    ]
  },
  {
    category: 'Database & DevTools',
    icon: '🗄️',
    skills: [
      { name: 'PostgreSQL', level: 78, color: '#336791' },
      { name: 'Git & GitHub', level: 80, color: '#f05032' },
      { name: 'REST APIs', level: 82, color: '#4f8ef7' },
      { name: 'JWT Auth', level: 75, color: '#7c5cfc' },
    ]
  },
  {
    category: 'Core CS Subjects',
    icon: '🧠',
    skills: [
      { name: 'Data Structures', level: 80, color: '#4ade80' },
      { name: 'Algorithms', level: 77, color: '#fb923c' },
      { name: 'OOP Concepts', level: 85, color: '#f472b6' },
      { name: 'DBMS', level: 75, color: '#38bdf8' },
    ]
  },
]

const TECH_BADGES = [
  { name: 'Java', bg: '#f89820' },
  { name: 'Spring Boot', bg: '#6db33f' },
  { name: 'React', bg: '#61dafb' },
  { name: 'Node.js', bg: '#68a063' },
  { name: 'PostgreSQL', bg: '#336791' },
  { name: 'JavaScript', bg: '#f7df1e' },
  { name: 'Git', bg: '#f05032' },
  { name: 'REST APIs', bg: '#4f8ef7' },
  { name: 'JWT', bg: '#7c5cfc' },
  { name: 'DSA', bg: '#4ade80' },
  { name: 'HTML/CSS', bg: '#e44d26' },
  { name: 'OOP', bg: '#f472b6' },
]

function SkillBar({ name, level, color, visible, delay }) {
  return (
    <div className="skill-bar-item" style={{ animationDelay: `${delay}ms` }}>
      <div className="skill-bar-header">
        <span className="skill-bar-name">{name}</span>
        <span className="skill-bar-pct" style={{ color }}>{level}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className="skill-bar-fill"
          style={{
            width: visible ? `${level}%` : '0%',
            background: `linear-gradient(90deg, ${color}99, ${color})`,
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, visible] = useInView()

  return (
    <section id="skills" className="section skills" ref={ref}>
      <div className="container">
        <div className="section-tag">Skills</div>
        <h2 className="section-title">Technical Arsenal</h2>
        <p className="section-subtitle">
          A curated set of technologies I work with to build production-ready applications — from backend APIs to interactive frontends.
        </p>

        {/* Tech badge cloud */}
        <div className="badge-cloud">
          {TECH_BADGES.map(({ name, bg }) => (
            <span key={name} className="tech-badge" style={{ '--badge-color': bg }}>
              {name}
            </span>
          ))}
        </div>

        {/* Skill categories with bars */}
        <div className="skills-grid">
          {SKILL_CATEGORIES.map(({ category, icon, skills }, ci) => (
            <div key={category} className={`skill-category-card${visible ? ' visible' : ''}`} style={{ animationDelay: `${ci * 120}ms` }}>
              <div className="skill-cat-header">
                <span className="skill-cat-icon">{icon}</span>
                <h3 className="skill-cat-name">{category}</h3>
              </div>
              <div className="skill-bars">
                {skills.map((s, si) => (
                  <SkillBar key={s.name} {...s} visible={visible} delay={ci * 120 + si * 80} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft skills */}
        <div className="soft-skills-row">
          <h3 className="soft-skills-title">Soft Skills</h3>
          <div className="soft-chips">
            {['Communication', 'Problem Solving', 'Teamwork', 'Adaptability', 'Leadership', 'Time Management'].map(s => (
              <span key={s} className="soft-chip">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
