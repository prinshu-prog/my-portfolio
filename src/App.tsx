import { useEffect, useRef } from 'react'
import nabzImage1 from './assets/nabz.jpeg'
import nabzImage2 from './assets/nabz1.jpeg'
import ootaImage1 from './assets/ootapass-preview.png'
import ootaImage2 from './assets/ootapass-features.png'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Orb from './Orb'
import profileImage from './assets/profile.webp'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const EMAIL = 'pppralam@gmail.com' // TODO: replace with your real email

function App() {
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // matchMedia is scoped to <main>, auto-reverts everything on cleanup
    // (safe under React StrictMode) and lets us respect reduced-motion.
    const mm = gsap.matchMedia(mainRef)

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        always: '(min-width: 0px)',
      },
      (context) => {
        const { motion } = context.conditions as { motion: boolean }

        // Scroll progress bar (not a "motion" effect, so it always runs)
        gsap.to('.scroll-progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: mainRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        })

        if (!motion) return

        // Hero intro
        gsap
          .timeline()
          .from('.navbar', {
            y: -20,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
          })
          .from(
            '.hero-content .eyebrow',
            { y: 20, opacity: 0, duration: 0.6 },
            '-=0.3',
          )
          .from(
            '.hero-content h1',
            { y: 60, opacity: 0, duration: 1, ease: 'power4.out' },
            '-=0.3',
          )
          .from(
            '.hero-description',
            { y: 25, opacity: 0, duration: 0.7 },
            '-=0.5',
          )
          .from(
            '.hero-content .explore-link',
            { y: 20, opacity: 0, duration: 0.7 },
            '-=0.4',
          )

        // Achievement section scroll reveal
        gsap.fromTo(
          '.achievement-section .achievement-label, .achievement-card',
          {
            y: 40,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.achievement-section',
              start: 'top 80%',
              once: true,
            },
          },
        )


        const reveal = {
          start: 'top 85%',
          once: true,
        }

        // Section headings + description
        gsap.utils
          .toArray<HTMLElement>(
            '.about-section h2, .section-description, .projects-section h2, .skills-section h2, .achievement-section h2, .contact-section h2',
          )
          .forEach((el) => {
            gsap.from(el, {
              y: 50,
              opacity: 0,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, ...reveal },
            })
          })

        // Projects
        gsap.utils.toArray<HTMLElement>('.project').forEach((el) => {
          gsap.from(el, {
            y: 60,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, ...reveal },
          })
        })

        gsap.from('.featured-project', {
          y: 60,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.featured-project', ...reveal },
        })
// Nabz image cards sliding in
gsap.fromTo(
  '.nabz-image-card',
  {
    x: 100,
    opacity: 0,
  },
  {
    x: 0,
    opacity: 1,
    duration: 0.9,
    stagger: 0.25,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.nabz-gallery',
      start: 'top 80%',
      once: true,
    },
  }
)
// OotaPass image cards sliding in
gsap.fromTo(
  '.ootapass-image-card',
  {
    x: 100,
    opacity: 0,
  },
  {
    x: 0,
    opacity: 1,
    duration: 0.9,
    stagger: 0.25,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.ootapass-gallery',
      start: 'top 80%',
      once: true,
    },
  }
)
        // Skills
       gsap.fromTo(
  '.skill-card',
  { y: 45, opacity: 0 },
  {
    y: 0,
    opacity: 1,
    stagger: 0.18,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.skills-section',
      start: 'top 75%',
      once: true,
    },
  }
)

        // Achievement
        gsap.from('.achievement-section > p:not(.eyebrow)', {
          y: 25,
          opacity: 0,
          stagger: 0.15,
          duration: 0.7,
          scrollTrigger: { trigger: '.achievement-section', ...reveal },
        })

        // Contact
        gsap.from('.contact-section .explore-link', {
          y: 25,
          opacity: 0,
          duration: 0.7,
          scrollTrigger: { trigger: '.contact-section', ...reveal },
        })
      },
    )

    // Web fonts change layout after first paint, so re-measure triggers.
    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
      mm.revert()
    }
  }, [])

  return (
    <main ref={mainRef}>
      <a className="skip-link" href="#about">Skip to main content</a>
      <div className="scroll-progress" aria-hidden="true" />

      <nav className="navbar" aria-label="Main navigation">
        <a href="#home" className="nav-logo">
         PRG
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
         <a href="#contact" className="nav-cta">Let's Talk ↗</a>
        </div>
      </nav>

      <section className="hero-section" id="home">
        <div className="hero-content">
          <p className="eyebrow">PORTFOLIO — 2026</p>
          <p className="availability">
  <span></span> OPEN TO INTERESTING OPPORTUNITIES
</p>
          <h1>
  I'm Prakash.
  <br />
  I build <span>digital</span> experiences.
</h1>
          <p className="hero-description">
  Computer Science student and developer passionate
  about building meaningful products with technology,
  AI and creative problem solving.
</p>
          <a href="#projects" className="explore-link">
            EXPLORE MY WORK <span>↘</span>
          </a>
        </div>

        <div className="hero-object" aria-hidden="true">
          <Orb />
          <p className="object-label">01 — A NEW PERSPECTIVE</p>
        </div>

        <div className="hero-footer">
          <span>SCROLL TO EXPLORE</span>
          <span>BASED IN INDIA</span>
        </div>
      </section>

      <section className="about-section" id="about">
  <p className="eyebrow">01 / ABOUT</p>

  <div className="about-container">
    <div className="about-image">
      <img src={profileImage} alt="Prakash Raj Gupta" />
    </div>

    <div className="about-content">
      <h2>
        Curious by nature.
        <br />
        <span>Built to create.</span>
      </h2>

      <p className="section-description">
  I'm Prakash Raj Gupta, a Computer Science Engineering
  student who enjoys turning ideas into real-world
  applications. I'm particularly interested in software
  development, AI and building technology that solves
  meaningful problems.
</p>

<p className="section-description">
  From building Nabz, which secured first place at
  Milky Way's Rewired Hackathon, to developing OotaPass,
  I enjoy experimenting, learning new technologies and
  creating things that make a difference.
</p>
<p className="about-note">
  CURRENTLY EXPLORING — AI INTEGRATION · FULL-STACK DEVELOPMENT · SYSTEM DESIGN
</p>
    </div>
  </div>
</section>

      <section className="projects-section" id="projects">
        <p className="eyebrow">02 / SELECTED WORK</p>
        <h2>Things I've built.</h2>

        <article className="featured-project">
          <div className="project-visual nabz-gallery">
  <div className="project-visual-top">
              <span>NABZ / SYSTEM PREVIEW</span>
              <span>01</span>
            </div>

            <div className="nabz-image-track">
  <div className="nabz-image-card">
    <img src={nabzImage1} alt="Nabz application preview" />
    <span>01 / NABZ INTERFACE</span>
  </div>

  <div className="nabz-image-card">
    <img src={nabzImage2} alt="Nabz application screenshot" />
    <span>02 / SYSTEM WORKFLOW</span>
  </div>
</div>

            <div className="project-visual-bottom">
              <span>AI ASSISTED TRIAGE</span>
              <span>NOT A DIAGNOSIS</span>
            </div>
          </div>

          <div className="featured-project-info">
            <div>
              <span className="project-number">01 / HEALTHCARE AI</span>
              <h3>Nabz</h3>
              <p>
                Turning lab-report screenshots into a prioritized list to help
                doctors identify reports that may need urgent attention.
              </p>
            </div>

            <div className="project-tags">
              <span>AI</span>
              <span>OCR</span>
              <span>BACKEND</span>
              <span>HEALTHCARE</span>
            </div>
            <a
  href="https://github.com/dab1704/C1CORE-REWIRED-OFFLINE"
  target="_blank"
  rel="noreferrer"
  className="explore-link"
>
  VIEW NABZ ON GITHUB ↗
</a>
          </div>
        </article>

      <div className="project ootapass-project">

  <div className="ootapass-gallery">
    <div className="ootapass-image-card">
      <img src={ootaImage1} alt="OotaPass platform preview" />
      <span>01 / PLATFORM OVERVIEW</span>
    </div>

    <div className="ootapass-image-card">
      <img src={ootaImage2} alt="OotaPass features preview" />
      <span>02 / FOOD DISTRIBUTION</span>
    </div>
  </div>

  <div className="ootapass-content">
    <span className="project-number">02 / FOOD TECH</span>
    <h3>OotaPass</h3>

    <p>
      A surplus food redistribution platform that connects
      restaurants and food donors with nearby communities,
      helping reduce food waste while making meals more accessible.
    </p>

    <span className="project-meta">
      FOOD TECH · SOCIAL IMPACT · WEB DEVELOPMENT
    </span>

    <a
      href="https://github.com/prinshu-prog/OOTAPASS"
      target="_blank"
      rel="noreferrer"
      className="explore-link"
    >
      VIEW ON GITHUB ↗
    </a>
  </div>

</div>
      </section>

<section className="skills-section" id="skills">  <p className="eyebrow">03 / TOOLKIT</p>
  <h2>
    Tools I use.
    <br />
    <span>Skills I'm growing.</span>
  </h2>

  <div className="skills-grid">

    <div className="skill-card">
      <span className="skill-number">01</span>
      <h3>Programming</h3>
      <p>Building strong foundations through code.</p>
      <div className="skill-tags">
        <span>Python</span>
        <span>C</span>
        <span>JavaScript</span>
      </div>
    </div>

    <div className="skill-card">
      <span className="skill-number">02</span>
      <h3>Frontend</h3>
      <p>Creating responsive and interactive interfaces.</p>
      <div className="skill-tags">
        <span>React</span>
        <span>HTML</span>
        <span>CSS</span>
      </div>
    </div>

    <div className="skill-card">
      <span className="skill-number">03</span>
      <h3>Backend & Tools</h3>
      <p>Working with application logic and data.</p>
      <div className="skill-tags">
        <span>Node.js</span>
        <span>SQL</span>
        <span>Git & GitHub</span>
      </div>
    </div>

    <div className="skill-card">
      <span className="skill-number">04</span>
      <h3>AI & Applied Tech</h3>
      <p>Exploring practical AI-powered solutions.</p>
      <div className="skill-tags">
        <span>AI Integration</span>
        <span>OCR</span>
      </div>
    </div>

  </div>
</section>
<section className="achievement-section">
  <p className="eyebrow">04 / RECOGNITION</p>

  <div className="achievement-heading">
    <span>BUILT WITH TEAM C1 CORE</span>
    <h2>
      First place.
      <br />
      <span>One unforgettable build.</span>
    </h2>
  </div>

  <div className="achievement-card">
    <div className="achievement-icon">01</div>

    <div className="achievement-content">
      <span className="project-number">FIRST PLACE · 2026</span>
      <h3>Milky Way — Rewired</h3>

      <p>
        Proud to be part of Team C1 Core, where we built
        Nabz — an AI-assisted system that helps doctors
        prioritize medical reports that may need urgent attention.
      </p>

      <span className="project-meta">
        TEAM C1 CORE · HACKATHON WINNERS
      </span>

      <a
        href="https://github.com/dab1704/C1CORE-REWIRED-OFFLINE"
        target="_blank"
        rel="noreferrer"
        className="explore-link"
      >
        EXPLORE THE PROJECT ↗
      </a>
    </div>
  </div>
</section>
<section className="contact-section" id="contact">
  <p className="eyebrow">05 / GET IN TOUCH</p>

  <div className="contact-container">
    <div className="contact-main">
      <h2>
        Let's create
        <br />
        something <span>interesting.</span>
      </h2>

      <p className="contact-description">
        Have an idea, an opportunity, or just want to connect?
        I'd love to hear from you. Let's build something meaningful.
      </p>

      <a href={`mailto:${EMAIL}`} className="explore-link">
        GET IN TOUCH ↗
      </a>

      <div className="social-links">
        <a href="https://github.com/prinshu-prog" target="_blank" rel="noreferrer">
          GITHUB ↗
        </a>

        <a href="https://www.linkedin.com/in/prakash-raj-gupta-183058401" target="_blank" rel="noreferrer">
          LINKEDIN ↗
        </a>
      </div>
    </div>

    <div className="contact-card">
      <span className="contact-card-label">LET'S CONNECT</span>

      <div className="contact-status">
        <span></span>
        AVAILABLE FOR OPPORTUNITIES
      </div>

      <div className="contact-card-detail">
        <span>EMAIL</span>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>

      <div className="contact-card-detail">
        <span>LOCATION</span>
        <p>India</p>
      </div>

      <div className="contact-card-bottom">
        GOOD IDEAS START WITH A CONVERSATION.
      </div>
    </div>
  </div>
</section>



<footer>
  <span>© 2026 PRAKASH RAJ GUPTA</span>
  <span>DESIGNED & BUILT WITH CURIOSITY</span>
 <a href="#home">BACK TO TOP ↑</a>
</footer>
    </main>
  )
}

export default App
