'use client'

import { useState, useEffect, useRef } from 'react'
import '@/styles/portfolio.css'

// Navigation Component
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo">
          Alex Morgan
        </a>
        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="navbar-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div
          className="navbar-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  )
}

// Hero Section
function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Alex Morgan</h1>
          <p className="hero-subtitle">Full Stack Developer & UI/UX Designer</p>
          <p className="hero-tagline">
            Creating elegant digital experiences with clean code and thoughtful design. 
            Passionate about building products that make a difference.
          </p>
        </div>
        <div className="hero-image-wrapper">
          <img
            src="/images/profile.png"
            alt="Alex Morgan - Professional Portrait"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  )
}

// About Section
function AboutSection() {
  return (
    <section id="about" className="about section">
      <div className="section-header">
        <h2 className="section-title">About Me</h2>
      </div>
      <div className="about-container">
        <p className="about-text">
          I&apos;m a passionate developer and designer with over 5 years of experience creating 
          digital solutions that blend functionality with aesthetics. My expertise spans full-stack 
          development, UI/UX design, and creative problem-solving. I believe in writing clean, 
          maintainable code and designing intuitive user experiences. When I&apos;m not coding, 
          you&apos;ll find me exploring new technologies, contributing to open-source projects, 
          or mentoring aspiring developers.
        </p>
      </div>
    </section>
  )
}

// Portfolio/Experience Section
function PortfolioSection() {
  const projects = [
    {
      title: 'E-Commerce Platform Redesign',
      description: 'Led the complete redesign of a major e-commerce platform, improving conversion rates by 35% and reducing bounce rate significantly.',
      date: 'January 2024 - March 2024',
      image: '/images/project1.png',
    },
    {
      title: 'Mobile Banking App',
      description: 'Designed and developed a user-friendly mobile banking application with seamless transaction flows and enhanced security features.',
      date: 'September 2023 - December 2023',
      image: '/images/project2.png',
    },
    {
      title: 'SaaS Dashboard Analytics',
      description: 'Built a comprehensive analytics dashboard for a SaaS product, enabling real-time data visualization and business insights.',
      date: 'May 2023 - August 2023',
      image: '/images/project3.png',
    },
    {
      title: 'Healthcare Patient Portal',
      description: 'Developed a secure patient portal connecting healthcare providers with patients, featuring appointment scheduling and medical records access.',
      date: 'January 2023 - April 2023',
      image: '/images/project4.png',
    },
  ]

  return (
    <section id="portfolio" className="portfolio section">
      <div className="section-header">
        <h2 className="section-title">Portfolio</h2>
      </div>
      <div className="portfolio-grid">
        {projects.map((project, index) => (
          <article key={index} className="portfolio-card">
            <div className="portfolio-image-wrapper">
              <img
                src={project.image}
                alt={project.title}
                className="portfolio-image"
              />
            </div>
            <div className="portfolio-content">
              <span className="portfolio-date">{project.date}</span>
              <h3 className="portfolio-title">{project.title}</h3>
              <p className="portfolio-description">{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

// Gallery Section
function GallerySection() {
  const images = [
    { src: '/images/gallery1.png', alt: 'Tech Conference Speaker' },
    { src: '/images/gallery2.png', alt: 'Coding Workshop' },
    { src: '/images/gallery3.png', alt: 'Award Ceremony' },
    { src: '/images/gallery4.png', alt: 'Networking Event' },
    { src: '/images/gallery5.png', alt: 'Hackathon' },
    { src: '/images/gallery6.png', alt: 'Product Launch' },
  ]

  return (
    <section id="gallery" className="gallery section">
      <div className="section-header">
        <h2 className="section-title">Gallery</h2>
      </div>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <div key={index} className="gallery-item">
            <img src={image.src} alt={image.alt} className="gallery-image" />
            <div className="gallery-overlay">
              <span className="gallery-icon">+</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// Skills Section
function SkillsSection() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js', 'HTML5', 'CSS3', 'JavaScript'],
    },
    {
      title: 'Backend Development',
      skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'GraphQL', 'REST APIs', 'Docker'],
    },
    {
      title: 'Design & Tools',
      skills: ['Figma', 'Adobe XD', 'Git', 'VS Code', 'AWS', 'Vercel', 'CI/CD'],
    },
  ]

  return (
    <section id="skills" className="skills section">
      <div className="section-header">
        <h2 className="section-title">Skills</h2>
      </div>
      <div className="skills-container">
        {skillCategories.map((category, index) => (
          <div key={index} className="skills-category">
            <h3 className="skills-category-title">{category.title}</h3>
            <div className="skills-list">
              {category.skills.map((skill, skillIndex) => (
                <span key={skillIndex} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// Contact Section
function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="contact section">
      <div className="section-header">
        <h2 className="section-title">Get In Touch</h2>
      </div>
      <div className="contact-container">
        <div className="contact-info">
          <div className="contact-item">
            <div className="contact-icon">✉</div>
            <div>
              <p className="contact-label">Email</p>
              <a href="mailto:alex.morgan@email.com" className="contact-value">
                alex.morgan@email.com
              </a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📱</div>
            <div>
              <p className="contact-label">WhatsApp</p>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-value"
              >
                +1 (234) 567-890
              </a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div>
              <p className="contact-label">Location</p>
              <p className="contact-value">San Francisco, CA</p>
            </div>
          </div>
          <div className="social-links">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub"
            >
              GH
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
            >
              LI
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Twitter"
            >
              TW
            </a>
            <a
              href="https://dribbble.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Dribbble"
            >
              DR
            </a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="message" className="form-label">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              className="form-textarea"
              placeholder="Tell me about your project..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit" className="form-button">
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

// Footer Component
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-copyright">
          © {new Date().getFullYear()} Alex Morgan. All rights reserved.
        </p>
        <div className="footer-links">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            LinkedIn
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Twitter
          </a>
        </div>
      </div>
    </footer>
  )
}

// Main Page Component
export default function Home() {
  return (
    <main className="main-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      <GallerySection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
