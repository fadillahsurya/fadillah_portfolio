import { useState } from 'react'
import './App.css'
import profilePhoto from './assets/profile.png'
import trafficLogin from './assets/traffic-login.jpg'
import posPhoto from './assets/pos.jpeg'
import posInventoryPhoto from './assets/pos-invent.jpeg'
import todoImage from './assets/todolist.jpg'
import eticketImage from './assets/eticket.png'

const CV_URL =
  'https://drive.google.com/file/d/1iZEMuP3XUiXuNEhKca3AvTlHPFGQptNp/view?usp=drive_link'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const skills = [
  {
    name: 'HTML',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  },
  {
    name: 'CSS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  },
  {
    name: 'JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'React',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'Node.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'Dart',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg',
  },
  {
    name: 'Git',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  },
  {
    name: 'MongoDB',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  },
  {
    name: 'Vue',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
  },
  {
    name: 'PHP',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
  },
  {
    name: 'MySQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  },
  {
    name: 'Golang',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
  },
  {
    name: 'Python',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  {
    name: 'Machine Learning',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
  },
  {
    name: 'Figma',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
  },
]



const filters = [
  { label: 'All Projects', value: 'all' },
  { label: 'Web Apps', value: 'web app' },
  { label: 'Mobile Apps', value: 'mobile app' },
  { label: 'Dashboard', value: 'dashboard' },
  { label: 'Featured', value: 'featured' },
]

const projects = [
  {
    title: 'POS System',
    description:
      'E-commerce platform for buying and dashboard with 5 roles with a secure payment flow. The system provides an e-commerce-like experience where Customers and Partners can browse and purchase products directly through the platform. A payment gateway integration ensures secure and seamless transactions.',
    tags: ['Web App', 'Featured'],
    image: posPhoto,
    link: 'https://github.com/fadillahsurya/POS.git',
  },
  {
    title: 'Traffic Violation Detection',
    description:
      'Responsive mobile app detect traffic violation use Machine learning models with Python use database MongoDB',
    tags: ['Mobile App'],
    image: trafficLogin,
    link: 'https://github.com/fadillahsurya/deteksi_pelanggaranlalulintas.git',
  },
  {
    title: 'Dashboard customer iBank',
    description:
      'iBank Dashboard is a Single Page Application (SPA) for monitoring sales and customer activity.  The app integrates with a REST API (collection available via Postman) to authenticate users, fetch summaries, and manage customers and transactions in real time.',
    tags: ['Web App'],
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    link: 'https://github.com/fadillahsurya/project-customer-vuejs.git',
  },
  {
    title: 'POS Inventory Dashboard',
    description:
      'Web application using Laravel as the backend framework and Tailwind CSS for the frontend design. The system includes an admin dashboard that allows store owners to efficiently manage sales transactions, monitor inventory, and generate reports.',
    tags: ['Dashboard'],
    image: posInventoryPhoto,
    link: 'https://github.com/fadillahsurya/Pos-Inventory.git',
  },
  {
    title: 'Todo List App',
    description:
      'A simple and beautifully designed To-Do List App built with Flutter. The app allows users to add, edit, delete, and manage daily tasks easily using modern Flutter UI and state management with Provider.',
    tags: ['Mobile App'],
    image: todoImage,
    link: 'https://github.com/fadillahsurya/flutter-todo-list.git',
  },
  {
    title: 'E-Ticketing System Golang',
    description:
      'Public Transportation E-Ticketing API built with Golang and PostgreSQL. Includes JWT auth, terminal management, and a schema that supports e-ticketing workflows end-to-end.',
    tags: ['Web App', 'Featured'],
    image: eticketImage,
    link: 'https://github.com/fadillahsurya/e-ticket-golang.git',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')
  const closeMenu = () => setMenuOpen(false)

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'all') return true
    return project.tags.some((tag) =>
      tag.toLowerCase().includes(activeFilter),
    )
  })

  return (
    <div className="app-shell">
      <nav className="navbar">
        <div className="nav-inner">
          <span className="brand">Fadillah Surya Irawan</span>
          <button
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <header className="hero section" id="home">
        <div className="section-container">
          <div className="hero-grid">
            <div className="hero-content">
              <p className="eyebrow">Hello, welcome</p>
              <h1>
                I&apos;m <span>Fadil</span>
              </h1>
              <h2>Fresh Graduated</h2>
              <p className="description">
                Fresh Graduate Software Developer with hands-on experience in building scalable web and mobile applications.
                Driven by continuous learning and ambitious to contribute to large-scale technology environments with high impact.
              </p>
              <div className="hero-actions">
                <a
                  className="button secondary"
                  href={CV_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Download CV
                </a>
                <a className="button primary" href="#contact">
                  Get in Touch
                </a>
              </div>
              <div className="socials">
                <a
                  href="https://github.com/fadillahsurya"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/fadillah-surya-irawan-872804369/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a href="mailto:fadillahsuryairawan@gmail.com">Email</a>
              </div>
            </div>
              <div className="hero-photo">
                <div className="photo-ring">
                  <img
                    src={profilePhoto}
                    alt="Profile"
                  />
                </div>
            </div>
          </div>
        </div>
      </header>

      <section className="section about" id="about">
        <div className="section-container">
          <div className="section-header">
            <p className="eyebrow">About</p>
            <h3>Hi, I&apos;m Fadillah Surya Irawan</h3>
            <p>
              I'm a Fresh Graduated in Information
              Technology who loves building polished digital experiences,
              RESTful services, and thoughtful UI systems with Web and Mobile.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-card">
              <p className="stat-value">6+</p>
              <p className="stat-label">Projects Completed</p>
            </div>
            <div className="about-card">
              <p className="stat-value">14+</p>
              <p className="stat-label">Technologies Mastered</p>
            </div>
          </div>
          <div className="about-photo">
            <img
              src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=600&q=80"
              alt="Reading"
            />
          </div>
        </div>
      </section>

      <section className="section skills" id="skills">
        <div className="section-container">
          <div className="section-header">
            <p className="eyebrow">Languages &amp; Technologies</p>
            <h3>Tech stack I use every day</h3>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <img
                  src={skill.icon}
                  alt={skill.name}
                  loading="lazy"
                  className="skill-icon"
                />
                <p className="skill-name">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section projects" id="projects">
        <div className="section-container">
          <div className="section-header">
            <p className="eyebrow">Featured Projects</p>
            <h3>
              A showcase of my recent work, from full-stack web apps to
              innovative mobile solutions.
            </h3>
          </div>

          <div className="project-filters">
            {filters.map((filter) => (
              <button
                key={filter.value}
                className={`chip ${
                  activeFilter === filter.value ? 'active' : ''
                }`}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article className="project-card" key={project.title}>
                <div
                  className="project-media"
                  style={{ backgroundImage: `url(${project.image})` }}
                >
                  <div className="project-media-overlay" />
                  <div className="project-badges">
                    {project.tags.map((tag) => (
                      <span className="badge" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="project-body">
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <a href={project.link} className="project-link">
                    Explore Project &rarr;
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section github-cta" id="github">
        <div className="section-container">
          <div className="cta-card">
            <div>
              <p className="eyebrow">More Work</p>
              <h3>Want to see more of my work?</h3>
              <p>
                Explore my GitHub profile to find experiments, open source
                contributions, and full project repositories you can clone.
              </p>
            </div>
            <a
              className="button primary"
              href="https://github.com/fadillahsurya"
              target="_blank"
              rel="noreferrer"
            >
              Explore My GitHub&nbsp;&rarr;
            </a>
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="section-container">
          <div className="contact-card">
            <div className="section-header">
              <p className="eyebrow">Contact</p>
              <h3>Interested in collaborating?</h3>
              <p>
                Let&apos;s connect via email or follow my work on GitHub. I&apos;m
                always open to new opportunities and conversations.
              </p>
            </div>
            <div className="contact-actions">
              <a
                className="button primary"
                href="mailto:fadillahsuryairawan@gmail.com"
              >
                Email Me
              </a>
              <a
                className="button secondary"
                href="https://github.com/fadillahsurya"
                target="_blank"
                rel="noreferrer"
              >
                Visit GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
