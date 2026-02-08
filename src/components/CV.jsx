import Section from './Section'
import './CV.css'

const contact = {
  location: 'Israel',
  email: 'Nadinhalavy@gmail.com',
  github: 'https://github.com/nadeenhalabi1',
  linkedin: 'https://www.linkedin.com/in/nadeen-halabi-1143662b0/',
  portfolio: '',
}

const profile = `Software Engineering graduate (B.Sc.) with hands-on experience in full-stack development, machine learning, and microservices. Built systems using Python, Java, JavaScript/React, and Node.js; worked with NLP, ML-based ranking, and real-time analytics. Fast learner, detail-oriented, and looking for a software developer role where I can contribute from day one and grow with the team.`



const education = [
  { period: '2025–2026', title: 'Full-Stack Development and AI', place: 'Lotus – Women’s Hi-Tech Hub' },
  { period: '2021–2026', title: 'B.Sc. in Software Engineering', place: 'Braude College, Karmiel', note: 'GPA 82' },
  { period: '2017–2020', title: 'Bagrut Certificate', place: 'Ironi H, Haifa' },
]

const courses = [
  { name: 'Information Security and Cryptography', grade: 100 },
  { name: 'Seminar in Cryptography Theory', grade: 100 },
  { name: 'Data Mining and ML Systems', grade: 99 },
  { name: 'Operating Systems', grade: 88 },
  { name: 'Computer Networks', grade: 88 },
  { name: 'Algorithms', grade: 86 },
  { name: 'Introduction to Artificial Intelligence', grade: 82 },
]

const experience = [
  {
    period: '2020–2025',
    role: 'Office Secretary',
    company: 'Fadel Halabi & Sons Ltd.',
    description: 'Ongoing management of the office, responsibility for efficient workflow processes while maintaining order and organization.',
  },
]

const projects = [
  {
    name: 'GoNature',
    desc: 'Park management system based on JAVA. The system enables online reservations and allows managers to view various statistics.',
  },
  {
    name: 'System For Project Management',
    desc: 'Developed a system in Google Colab using PYTHON, enabling the analysis of JSON files and transforming the data into relevant graphs.',
  },
  {
    name: 'Resume Screening',
    desc: 'An intelligent system for resume screening and ranking, enabling recruiters to manage separate job positions, with dedicated criteria, weights, and a customized fit profile defined for each role. The system presents a ranked list of candidates with an overall fit score, a detailed breakdown by criteria, and access to a comprehensive candidate profile. The system supports multi-format resume uploads, automated text extraction, and unstructured content analysis, performs candidate-to-job matching using a ranking mechanism based on Machine Learning principles, and integrates AI capabilities for natural language processing, skill extraction, and fit inference. In addition, JWT-based authentication and authorization mechanism',
  },
  {
    name: 'EduCore AI – Management Reporting Microservice',
    desc: '(Fullstack & AI Project) Part of a large-scale microservices-based system simulating an educational platform. Responsible for developing the Management Reporting Microservice, which handles data aggregation, cache-based storage, and real-time analytics for staff performance and system usage. Includes an AI-supported module that provides automated insights and comments on generated reports, enhancing decision-making and overall system efficiency. Integrated with other services through a unified data exchange protocol',
  },
]

const skillsGrouped = {
  'Programming': ['Python', 'C', 'C#', 'Java', 'JavaScript', 'HTML', 'CSS'],
  'Frontend': ['React', 'HTML', 'CSS'],
  'Backend': ['Node.js', 'Java', 'Python'],
  'Data': ['SQL', 'MongoDB', 'Cache'],
  'Tools': ['Git', 'Google Colab'],
}

const languages = [
  { lang: 'Hebrew', level: 'Fluent' },
  { lang: 'Arabic', level: 'Fluent' },
  { lang: 'English', level: 'Good' },
]

const sectionIds = ['profile', 'education', 'experience', 'projects', 'skills', 'languages']

export default function CV() {
  return (
    <div className="cv">
      <nav className="cv-nav" aria-label="CV sections">
        <div className="cv-nav-inner">
          {sectionIds.map((id) => (
            <a key={id} href={`#${id}`} className="cv-nav-link">
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </div>
      </nav>
      <main className="cv-main">
        <header className="cv-header">
          <div className="cv-header-top">
            <div className="cv-header-contact">
              <span className="cv-meta">{contact.location}</span>
              <a href={`mailto:${contact.email}`} className="cv-meta-link">{contact.email}</a>
              <a href={contact.github} target="_blank" rel="noreferrer noopener" className="cv-meta-link cv-meta-link--icon" aria-label="GitHub profile">
                <span className="cv-icon cv-icon--github" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" focusable="false">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </span>
                <span>GitHub</span>
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer noopener" className="cv-meta-link cv-meta-link--icon" aria-label="LinkedIn profile">
                <span className="cv-icon cv-icon--linkedin" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" focusable="false">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </span>
                <span>LinkedIn</span>
              </a>
              {contact.portfolio && (
                <a href={contact.portfolio} target="_blank" rel="noreferrer noopener" className="cv-meta-link">Portfolio</a>
              )}
            </div>
            <a href="/Nadeen_halabi_Resume%20.pdf" download="Nadeen_halabi_Resume.pdf" className="cv-cta">
              Download PDF
            </a>
          </div>
          <div className="cv-header-hero">
            <div className="cv-monogram" aria-hidden="true">NH</div>
            <div className="cv-header-name-block">
              <h1 className="cv-name">Nadeen Halabi</h1>
              <p className="cv-title">B.Sc. Software Engineering</p>
            </div>
          </div>
          <div className="cv-header-divider" aria-hidden="true" />
        </header>

       

        <Section id="profile" title="Profile">
          <p className="profile-text">{profile}</p>
        </Section>

        <Section id="education" title="Education" className="section-education">
          {education.map((item, i) => (
            <div key={i} className="entry">
              <div className="entry-head">
                <h3 className="entry-title">{item.title}</h3>
                <span className="entry-period">{item.period}{item.note ? ` · ${item.note}` : ''}</span>
              </div>
              <p className="entry-place">{item.place}</p>
            </div>
          ))}
          <div className="courses-wrap">
            <h4 className="courses-title">Notable courses</h4>
            <ul className="courses-list">
              {courses.map((c, i) => (
                <li key={i}>
                  <span className="course-name">{c.name}</span>
                  <span className="course-grade">{c.grade}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="experience" title="Employment Experience">
          {experience.map((item, i) => (
            <div key={i} className="entry">
              <div className="entry-head">
                <h3 className="entry-title">{item.role}</h3>
                <span className="entry-period">{item.period}</span>
              </div>
              <p className="entry-place">{item.company}</p>
              <p className="entry-desc">{item.description}</p>
            </div>
          ))}
        </Section>

        <Section id="projects" title="Projects">
          <div className="project-cards">
            {projects.map((item, i) => (
              <article key={i} className="project-card">
                <h3 className="project-name">{item.name}</h3>
                <p className="project-desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <p className="skills-summary"></p>
          <div className="skills-chips">
            {Object.entries(skillsGrouped).map(([groupName, list]) => (
              <div key={groupName} className="skills-chip-group">
                <span className="skills-chip-label">{groupName}</span>
                <div className="skills-chip-list">
                  {list.map((skill, j) => (
                    <span key={j} className="skill-chip">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="languages" title="Languages">
          <ul className="lang-rows">
            {languages.map((item, i) => (
              <li key={i} className="lang-row">
                <span className="lang-row-name">{item.lang}</span>
                <span className="lang-row-level">{item.level}</span>
              </li>
            ))}
          </ul>
        </Section>
      </main>
    </div>
  )
}
