
import { useEffect, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react'
import './App.css'

const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'Our Work', href: '#work' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

const featuredCategories = [
  {
    category: 'maternity',
    title: 'A Beautiful Beginning',
    label: 'MATERNITY',
    className: 'work-tall',
  },
  {
    category: 'portraits',
    title: 'Quiet Expressions',
    label: 'PORTRAITS',
    className: 'work-short',
  },
  {
    category: 'birthdays',
    title: 'Little Celebrations',
    label: 'BIRTHDAYS',
    className: 'work-short',
  },
  {
    category: 'baby-showers',
    title: 'Celebrating New Beginnings',
    label: 'BABY SHOWERS',
    className: 'work-tall',
  },
]

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.9,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navbar">
      <a
        href="#home"
        className="brand"
        aria-label="The Candid Company home"
        onClick={() => setMenuOpen(false)}
      >
        <span>tcc</span>
        <span className="brand-mark-dot" />
      </a>

      <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
        {navigation.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.name}
          </a>
        ))}

        <a
          href="#contact"
          className="nav-booking"
          onClick={() => setMenuOpen(false)}
        >
          LET'S TALK <ArrowUpRight size={15} />
        </a>
      </nav>

      <button
        className="menu-toggle"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  )
}


function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero hero-fullscreen" id="home">
      <div className="hero-background">
        <img
          src="/images/maternity/TheCandidCompanyBangalore-SharmadaxAwneet-Maternity-19.jpg"
          alt="The Candid Company maternity photography"
          fetchPriority="high"
        />
        <div className="hero-background-overlay" />
      </div>

      <div className="hero-topline">
        <span>INDEPENDENT CREATIVE PHOTOGRAPHY STUDIO</span>
        <span>BASED ON STORIES, DRIVEN BY ART.</span>
      </div>

      <div className="brand-hero">
        <motion.h1
          className="brand-title"
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          the candid company
          <span className="brand-dot" aria-hidden="true" />
        </motion.h1>

        <motion.div
          className="brand-subtitle"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span className="brand-location">bangalore</span>
          <p>for the moments that matter.</p>
        </motion.div>
      </div>

      <div className="hero-bottom">
        <span>ART. EMOTION. STORYTELLING.</span>
        <a href="#about">
          SCROLL TO DISCOVER <ArrowDown size={15} />
        </a>
        <span>EST. 2026</span>
      </div>
    </section>
  )
}


function FloatingGallery({ photographs }) {
  
  const photoPositions = [
    'floating-photo-one',
    'floating-photo-two',
    'floating-photo-three',
    'floating-photo-four',
    'floating-photo-five',
    'floating-photo-six',
    'floating-photo-seven',
    'floating-photo-eight',
    'floating-photo-nine',
    'floating-photo-ten',
    'floating-photo-eleven',
    'floating-photo-twelve',
  ]

  const preferredPhotos = [
    ['maternity', 0],
    ['birthdays', 3],
    ['portraits', 1],
    ['baby-showers', 2],
    ['maternity', 12],
    ['birthdays', 9],
    ['maternity', 24],
    ['portraits', 4],
    ['maternity', 35],
    ['baby-showers', 7],
    ['birthdays', 14],
    ['maternity', 50],
  ]


  const selectedPhotos = preferredPhotos
    .map(([category, index]) =>
      photographs.filter((photo) => photo.category === category)[index]
    )
    .filter(Boolean)

  const uniquePhotos = [...selectedPhotos]

  photographs.forEach((photo) => {
    if (
      uniquePhotos.length < 12 &&
      !uniquePhotos.some((item) => item.image === photo.image)
    ) {
      uniquePhotos.push(photo)
    }
  })

  return (
    <section className="floating-gallery">
      <div className="floating-gallery-stage">
        {photoPositions.map((position, index) => {
          const photo = uniquePhotos[index]

          if (!photo) return null

          return (
            <motion.div
              key={photo.image}
              className={`floating-photo ${position}`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.9,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img
                src={photo.image}
                alt="A captured moment by The Candid Company"
                loading="lazy"
              />
            </motion.div>
          )
        })}

        <div className="floating-gallery-text">
          <span>THE ART OF REMEMBERING</span>
          <h2>
            little moments.
            <br />
            <span>forever stories.</span>
          </h2>
          <p>Every frame holds a feeling.</p>
        </div>
      </div>
    </section>
  )
}

function Introduction() {
  return (
    <section className="intro-section" id="about">
      <Reveal>
        <span className="section-label">A LITTLE ABOUT US — 01</span>

        <div className="intro-content">
          <h2>
            Not just pictures.
            <br />
            <span>Pieces of life,</span>
            <br />
            beautifully preserved.
          </h2>

          <div className="intro-description">
            <p>
              Some moments deserve more than a memory.
              They deserve to be seen, felt and remembered.
            </p>

            <p>
              At The Candid Company, we bring together creativity,
              perspective and a love for storytelling to create
              photographs that stay with you.
            </p>

            <a href="#contact" className="text-link">
              GET TO KNOW US <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function FeaturedWork({ photographs }) {
  const featuredPhotos = featuredCategories
    .map((item) => {
      const photo = photographs.find(
        (image) => image.category === item.category
      )

      return photo ? { ...item, image: photo.image } : null
    })
    .filter(Boolean)

  return (
    <section className="work-section" id="work">
      <Reveal>
        <div className="section-heading">
          <div>
            <span className="section-label">SELECTED STORIES — 02</span>
            <h2>
              A world through
              <br />
              <span>our lens.</span>
            </h2>
          </div>

          <p>
            Different moments.
            <br />
            Different perspectives.
            <br />
            One creative vision.
          </p>
        </div>
      </Reveal>

      <div className="work-grid">
        {featuredPhotos.map((photo, index) => (
          <Reveal
            key={photo.category}
            className={`work-item ${photo.className}`}
            delay={index % 2 === 0 ? 0.1 : 0.25}
          >
            <div className="work-image-wrap">
              <img
                src={photo.image}
                alt={photo.title}
                loading="lazy"
              />

              <span className="work-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <a
                href={photo.image}
                target="_blank"
                rel="noreferrer"
                className="work-view"
                aria-label={`View ${photo.title} photograph`}
              >
                <ArrowUpRight />
              </a>
            </div>

            <div className="work-caption">
              <div>
                <span>{photo.label}</span>
                <h3>{photo.title}</h3>
              </div>
              <span>TCC COLLECTION</span>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="work-footer">
        <a href="#contact" className="outline-link">
          LET'S CREATE SOMETHING BEAUTIFUL
          <ArrowUpRight size={17} />
        </a>
      </Reveal>
    </section>
  )
}

function QuoteSection() {
  return (
    <section className="quote-section">
      <Reveal>
        <span className="section-label">OUR PHILOSOPHY — 03</span>

        <h2>
          Beauty lives in
          <br />
          the <span>in-between.</span>
        </h2>

        <p>
          The unscripted smiles. The quiet glances.
          The little things that make a moment yours.
        </p>
      </Reveal>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <Reveal>
        <span className="section-label">HAVE A STORY TO TELL? — 04</span>

        <h2>
          Let's make
          <br />
          <span>it unforgettable.</span>
        </h2>

        <a href="mailto:" className="contact-link">
          START A CONVERSATION <ArrowUpRight size={19} />
        </a>
      </Reveal>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="footer-brand" aria-label="TCC home">
        tcc<span>.</span>
      </a>

      <span>PHOTOGRAPHY · FILMS · STORIES</span>

      <a
        href="https://www.instagram.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className="instagram-link"
      >
        <span>IG</span>
        INSTAGRAM
      </a>

      <span>© 2026 THE CANDID COMPANY</span>
    </footer>
  )
}

function App() {
  const [photographs, setPhotographs] = useState([])

  useEffect(() => {
    fetch('/images/photographs.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Could not load photographs.json')
        }
        return response.json()
      })
      .then((data) => {
        setPhotographs(Array.isArray(data) ? data : [])
      })
      .catch((error) => {
        console.error('Photo loading error:', error)
      })
  }, [])

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <FloatingGallery photographs={photographs} />
        <Introduction />
        <FeaturedWork photographs={photographs} />
        <QuoteSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}

export default App
