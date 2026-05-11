import React, { useState } from 'react'
import './Projects.css'

const PROJECTS = [
  {
    id: 1,
    title: 'Vehicle Rental Management System',
    tagline: 'Full-Stack Platform with Admin Dashboard',
    description:
      'A comprehensive vehicle rental platform that streamlines the entire booking lifecycle — from browsing available vehicles to managing reservations and generating revenue reports.',
    features: [
      'JWT-based secure authentication & session management',
      'Role-based admin & user access control',
      'Real-time vehicle availability management',
      'Booking, modification & cancellation workflows',
      'Revenue reporting dashboard with analytics',
      'RESTful API architecture',
    ],
    tech: ['React.js', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'REST API'],
    category: 'Full Stack',
    gradient: 'linear-gradient(135deg, #4f8ef7 0%, #7c5cfc 100%)',
    icon: '🚗',
    github: 'https://github.com/vijethps',
    demo: null,
  },
  {
    id: 2,
    title: 'E-Commerce Backend System',
    tagline: 'Scalable Spring Boot REST API',
    description:
      'A production-ready e-commerce backend built with Spring Boot, featuring a clean layered architecture, secure JWT authentication, and comprehensive product & order management APIs.',
    features: [
      'Spring Boot & Java backend with layered architecture',
      'RESTful APIs for users, products & orders',
      'JWT authentication with role-based access control',
      'JPA + PostgreSQL for efficient data persistence',
      'Robust exception handling & input validation',
      'API performance optimisation & query tuning',
    ],
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'JPA/Hibernate', 'JWT', 'REST API'],
    category: 'Backend',
    gradient: 'linear-gradient(135deg, #f89820 0%, #fb923c 100%)',
    icon: '🛒',
    github: 'https://github.com/vijethps',
    demo: null,
  },
]

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  )
}

export default function Projects() {
  const [hovered, setHovered] = useState(null)

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-tag">Projects</div>
        <h2 className="section-title">Things I've Built</h2>
        <p className="section-subtitle">
          End-to-end projects demonstrating full-stack thinking, clean architecture, and a focus on real-world usability.
        </p>

        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              className={`project-card${hovered === p.id ? ' hovered' : ''}`}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Card header */}
              <div className="proj-header" style={{ background: p.gradient }}>
                <span className="proj-icon">{p.icon}</span>
                <span className="proj-category">{p.category}</span>
              </div>

              <div className="proj-body">
                <h3 className="proj-title">{p.title}</h3>
                <p className="proj-tagline">{p.tagline}</p>
                <p className="proj-desc">{p.description}</p>

                <ul className="proj-features">
                  {p.features.map((f, i) => (
                    <li key={i}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="proj-tech">
                  {p.tech.map(t => (
                    <span key={t} className="proj-tech-chip">{t}</span>
                  ))}
                </div>

                <div className="proj-actions">
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="proj-btn proj-btn-outline">
                    <GitHubIcon /> View Code
                  </a>
                  {p.demo ? (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="proj-btn proj-btn-primary">
                      Live Demo ↗
                    </a>
                  ) : (
                    <span className="proj-btn proj-btn-disabled">Coming Soon</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="more-projects">
          <p>More projects on GitHub →</p>
          <a href="https://github.com/vijethps" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <GitHubIcon /> View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  )
}
