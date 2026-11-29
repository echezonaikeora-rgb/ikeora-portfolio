import Reveal from './Reveal'
import { useState } from 'react'
import './App.css'

function App() {
  const [entered, setEntered] = useState(false)

  return (
    <main className="portfolio">
      {!entered ? (
        <section className="intro-screen">
          <div className="intro-grid" />
          <div className="intro-glow" />

          <div className="intro-top">
            <span>IE<span className="blue-dot">.</span></span>
            <span>INDEPENDENT CREATIVE DEVELOPER</span>
          </div>

          <div className="orb-scene">
            <div className="orb-ring ring-one" />
            <div className="orb-ring ring-two" />
            <div className="orb-ring ring-three" />
            <div className="core-orb">
              <div className="orb-shine" />
            </div>
            <div className="orb-light" />
          </div>

          <div className="intro-content">
            <p className="intro-label">A NEW DIGITAL PERSPECTIVE</p>

            <h1>
              IKEORA
              <span>ECHEZONA.</span>
            </h1>

            <p className="intro-description">
              DESIGNING DIGITAL EXPERIENCES
              <br />
              BEYOND EXPECTATION.
            </p>

            <button
              className="enter-button"
              onClick={() => setEntered(true)}
            >
              <span>ENTER EXPERIENCE</span>
              <span className="enter-arrow">↗</span>
            </button>
          </div>

          <button
            className="skip-button"
            onClick={() => setEntered(true)}
          >
            SKIP INTRO <span>↗</span>
          </button>

          <div className="intro-footer">
            <span>PORTFOLIO / 2026</span>
            <span>DESIGN · DEVELOPMENT · INTERACTION</span>
          </div>
        </section>
      ) : (
        <section className="home-screen">
          <nav className="navbar">
            <a href="#" className="nav-brand">
              IE<span>.</span>
            </a>

            <div className="nav-links">
              <a href="#work">WORK</a>
              <a href="#about">ABOUT</a>
              <a href="#contact">CONTACT</a>
            </div>
          </nav>

          <section className="hero-section">
            <p className="hero-eyebrow">
              INDEPENDENT CREATIVE DEVELOPER
            </p>

            <h1>
              BUILDING
              <br />
              <span>BEYOND</span> THE
              <br />
              ORDINARY<span className="blue-dot">.</span>
            </h1>

            <p className="hero-description">
              IKEORA ECHEZONA — I DESIGN AND DEVELOP
              <br />
              DIGITAL EXPERIENCES THAT MAKE AN IMPRESSION.
            </p>

            <a href="#work" className="discover-link">
              DISCOVER MY WORK <span>↓</span>
            </a>
          </section>

          <Reveal id="work" className="work-section">
  <div className="work-heading">
    <div>
      <p>01 / SELECTED WORK</p>
      <h2>
        DIGITAL<br />
        <span>EXPERIENCES.</span>
      </h2>
    </div>
    <span className="work-count">01 — 01</span>
  </div>

  <div className="project-showcase">
    <div className="project-image">
     <img
  src="/images/ice-automotive-preview.png"
  alt="ICE Automotive website preview"
/>
      <span className="project-image-label">ICE / AUTOMOTIVE</span>
      <span className="project-image-number">01</span>
    </div>

    <div className="project-information">
      <div>
        <p className="project-category">
          AUTOMOTIVE · WEB DESIGN · DEVELOPMENT
        </p>
        <h3>ICE AUTOMOTIVE</h3>
        <p className="project-description">
          A premium electric automotive digital experience.
          Featuring cinematic motion, interactive vehicle
          exploration and a responsive interface.
        </p>
      </div>

      <a
        href="https://ice-gen.vercel.app"
        target="_blank"
        rel="noreferrer"
        className="project-visit"
      >
        EXPLORE LIVE PROJECT <span>↗</span>
      </a>
    </div>
  </div>

  <div className="project-coming">
    <span>02 / NEXT PROJECT</span>
    <p>MORE EXPERIENCES IN THE MAKING.</p>
    <span className="coming-symbol">+</span>
  </div>
</Reveal>

          <Reveal id="about" className="about-section">
  <div className="about-heading">
    <p>02 / THE CREATOR</p>
    <h2>
      NOT JUST CODE.
      <br />
      <span>CREATIVE THINKING.</span>
    </h2>
  </div>

  <div className="about-content">
    <div className="about-intro">
      <span className="about-number">IE / 001</span>
      <h3>
        HELLO, I'M
        <br />
        IKEORA ECHEZONA<span>.</span>
      </h3>
    </div>

    <div className="about-description">
      <p>
        I'm an aspiring creative developer passionate about
        building digital experiences that combine thoughtful
        design, technology and interaction.
      </p>
      <p>
        I enjoy exploring new ideas, experimenting with
        motion and creating websites that feel distinctive,
        intuitive and memorable.
      </p>
      <p>
        My goal is simple: turn ambitious ideas into
        meaningful digital experiences.
      </p>
    </div>
  </div>

  <div className="skills-heading">
    <p>MY CREATIVE TOOLKIT</p>
    <span>TOOLS & TECHNOLOGIES</span>
  </div>

  <div className="skills-grid">
    {[
      ['01', 'HTML & CSS', 'WEB STRUCTURE & STYLING'],
      ['02', 'JAVASCRIPT', 'INTERACTIVE EXPERIENCES'],
      ['03', 'REACT', 'FRONTEND DEVELOPMENT'],
      ['04', 'TYPESCRIPT', 'TYPED APPLICATIONS'],
      ['05', 'GIT & GITHUB', 'VERSION CONTROL'],
      ['06', 'RESPONSIVE DESIGN', 'MULTI-DEVICE EXPERIENCES'],
    ].map(([number, name, description]) => (
      <div className="skill-card" key={number}>
        <span>{number}</span>
        <h3>{name}</h3>
        <p>{description}</p>
        <div className="skill-line" />
      </div>
    ))}
  </div>
</Reveal>

          <Reveal id="contact" className="contact-section">
  <p className="contact-eyebrow">03 / HAVE A PROJECT IN MIND?</p>

  <h2>
    LET'S MAKE
    <br />
    SOMETHING
    <br />
    <span>MATTER.</span>
  </h2>

  <p className="contact-description">
    Have an idea, a project or an opportunity?
    Let's connect and create something worth experiencing.
  </p>

  <div className="contact-actions">
    <a
      href="mailto:echezonaikeora@gmail.com"
      className="contact-button"
    >
      SEND AN EMAIL <span>↗</span>
    </a>

    <a
      href="https://wa.me/2349074711466"
      target="_blank"
      rel="noreferrer"
      className="contact-whatsapp"
    >
      CONNECT ON WHATSAPP <span>↗</span>
    </a>
  </div>

  <div className="contact-email">
    <span>OR REACH ME DIRECTLY</span>
    <a href="mailto:echezonaikeora@gmail.com">
      ECHEZONAIKEORA@GMAIL.COM
    </a>
  </div>
</Reveal>

          <footer>
            IKEORA ECHEZONA © 2026
          </footer>
        </section>
      )}
    </main>
  )
}

export default App