import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitText from './components/SplitText'
import ScrollReveal from './components/ScrollReveal'

import hackathon from './assets/images/2026_11_18_17_19_40_IMG_3119.JPG'
import rspc from './assets/images/2026_12_13_18_48_23_IMG_4698.JPG'
import rfot from './assets/images/2026_12_13_18_48_39_IMG_4699.JPG'
import profile from './assets/images/2026_12_11_16_39_15_IMG_4658.JPG'
import portraitCutout from './assets/images/gemark-portrait.png'
import photoA from './assets/images/2026_11_15_09_42_44_IMG_2952.JPG'
import photoB from './assets/images/2026_11_18_17_19_12_IMG_3118.JPG'
import photoC from './assets/images/2026_12_10_11_06_15_IMG_4540.JPEG'
import heroCameraOperator from './assets/hero/camera-operator.jpg'
import heroRecognition from './assets/hero/recognition-moment.jpg'
import heroMediaIdentity from './assets/hero/media-identity.jpg'
import heroPlanningNotes from './assets/hero/planning-notes.jpg'
import heroEditingWorkspace from './assets/hero/editing-workspace.jpg'
import capcutLogo from './assets/logos/capcut.png'
import premiereLogo from './assets/logos/premiere-pro.jpg'
import resolveLogo from './assets/logos/davinci-resolve.png'
import afterEffectsLogo from './assets/logos/after-effects.png'
import photoshopLogo from './assets/logos/photoshop.png'
import canvaLogo from './assets/logos/canva.png'
import webDevelopmentLogo from './assets/logos/web-development.jpg'
import nelsonYanesPhoto from './assets/mentors/nelson-yanes.jpg'
import francisGalvanPhoto from './assets/mentors/francis-galvan.jpg'
import ireneDeGuzmanPhoto from './assets/mentors/irene-de-guzman.jpg'
import nightsUrl from './assets/music/nights.chorus.mp3'
import sureThingUrl from './assets/music/sure-thing.chorus.mp3'
import isimoUrl from './assets/music/isimo.chorus.mp3'

gsap.registerPlugin(ScrollTrigger)

const navItems = ['Home', 'About', 'Skills', 'Work', 'Achievements', 'Multimedia', 'Mentors', 'Contact']
const heroSlides = [
  { src: heroCameraOperator, alt: 'Gemark filming with a camera stabilizer', caption: 'Behind the camera' },
  { src: heroRecognition, alt: 'Gemark at a school recognition event', caption: 'A moment of recognition' },
  { src: heroMediaIdentity, alt: 'Camera equipment and Gemark’s student press pass', caption: 'Learning through media' },
  { src: heroPlanningNotes, alt: 'A laptop and handwritten project notes', caption: 'Planning and building' },
  { src: heroEditingWorkspace, alt: 'A laptop showing a video-editing workspace', caption: 'Editing in progress' },
]
const softwareSkills = [
  { name: 'CapCut', level: 'Comfortable', type: 'video', logo: capcutLogo },
  { name: 'Adobe Premiere Pro', level: 'Familiar', type: 'video', logo: premiereLogo },
  { name: 'DaVinci Resolve', level: 'Currently learning', type: 'video', logo: resolveLogo },
  { name: 'After Effects', level: 'Basic knowledge', type: 'motion', logo: afterEffectsLogo },
  { name: 'Photoshop', level: 'Official tool', type: 'design', logo: photoshopLogo },
  { name: 'Canva', level: 'Official tool', type: 'design', logo: canvaLogo },
  { name: 'Web development', level: 'Continuously learning', type: 'code', logo: webDevelopmentLogo },
]
const mentors = [
  { name: 'Sir Nelson Yanes', role: 'Grade 11 ICT Teacher · Hackathon & TaskMate Coach', detail: 'Thank you for teaching me networking, binary, programming, and hardware in Grade 11. Your lessons helped me discover how much I enjoy ICT and sparked my love of technology. You also coached our team for the hackathon and our startup, TaskMate.', image: nelsonYanesPhoto },
  { name: 'Sir Francis Galvan', role: 'Animation Teacher · Videography & Editing Coach', detail: 'Thank you for teaching me animation in Grade 12 and guiding me in videography and editing. Your lessons introduced me to Adobe software and helped me discover my passion for editing and videography.', image: francisGalvanPhoto },
  { name: 'Ma’am Irene De Guzman', role: 'Adviser', detail: 'Thank you for your encouragement, guidance, and motivation throughout these activities and experiences.', image: ireneDeGuzmanPhoto },
]
const musicTracks = [
  { title: 'Nights', artist: 'Frank Ocean', src: nightsUrl },
  { title: 'Sure Thing', artist: 'Miguel', src: sureThingUrl },
  { title: 'Isimo', artist: 'Bleachers', src: isimoUrl },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.35)
  const [trackIndex, setTrackIndex] = useState(0)
  const [activeHeroIndex, setActiveHeroIndex] = useState(0)
  const [heroPaused, setHeroPaused] = useState(false)
  const audioRef = useRef(null)
  const heroImageRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
      audioRef.current.muted = muted
    }
  }, [volume, muted])

  useEffect(() => {
    if (heroPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      setActiveHeroIndex((current) => (current + 1) % heroSlides.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [heroPaused])

  useEffect(() => {
    const image = heroImageRef.current
    if (!image) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(image, { autoAlpha: 1, x: 0, scale: 1 })
      return
    }
    const animation = gsap.fromTo(image, { autoAlpha: 0, x: 18, scale: 0.985 }, { autoAlpha: 1, x: 0, scale: 1, duration: 0.65, ease: 'power2.out' })
    return () => animation.kill()
  }, [activeHeroIndex])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.load()
    if (playing) {
      audio.play().catch(() => setPlaying(false))
    }
  }, [trackIndex])

  useEffect(() => {
    const close = (event) => event.key === 'Escape' && setLightbox(null)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      try { await audio.play(); setPlaying(true) } catch { setPlaying(false) }
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  const nextTrack = () => {
    setTrackIndex((current) => (current + 1) % musicTracks.length)
  }

  const handleTrackEnded = () => nextTrack()

  const scrollTo = (label) => {
    document.getElementById(label.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <header className="topbar">
        <button className="brand" onClick={() => scrollTo('Home')} aria-label="Go to home">
          <span className="brand-avatar-wrap"><img src={portraitCutout} alt="" /></span>
          <small>Portfolio</small>
        </button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle menu"><span /><span /></button>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          {navItems.map((item) => <button key={item} onClick={() => scrollTo(item)}>{item}</button>)}
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Grade 12 ICT Student · Creator</p>
              <h1><SplitText>Gemark Reign G. Perez</SplitText></h1>
              <p className="hero-role">Developer <span /> Videographer <span /> Multimedia Creator</p>
              <p className="hero-description">I build for the web and frame stories for the screen—learning with intention, editing with purpose, and creating with curiosity.</p>
              <div className="hero-actions">
                <button className="button primary" onClick={() => scrollTo('Work')}>Explore my work <b>↘</b></button>
                <button className="button ghost" onClick={() => scrollTo('Contact')}>Let’s connect</button>
              </div>
            </div>
            <div className="hero-portrait">
              <div
                className="portrait-frame hero-slider"
                role="region"
                aria-label="Personal photo carousel"
                onMouseEnter={() => setHeroPaused(true)}
                onMouseLeave={() => setHeroPaused(false)}
                onFocusCapture={() => setHeroPaused(true)}
                onBlurCapture={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setHeroPaused(false)
                }}
              >
                <div className="hero-slide" ref={heroImageRef} key={activeHeroIndex}>
                  <img className="hero-slide-backdrop" src={heroSlides[activeHeroIndex].src} alt="" aria-hidden="true" />
                  <img className="hero-slide-image" src={heroSlides[activeHeroIndex].src} alt={heroSlides[activeHeroIndex].alt} />
                  <span className="hero-slide-caption">{heroSlides[activeHeroIndex].caption}</span>
                </div>
                <div className="hero-slider-controls">
                  <button
                    className="hero-arrow"
                    type="button"
                    aria-label="Show previous photo"
                    onClick={() => setActiveHeroIndex((current) => (current - 1 + heroSlides.length) % heroSlides.length)}
                  >‹</button>
                  <div className="hero-slide-dots" aria-label="Choose a photo">
                    {heroSlides.map((slide, index) => (
                      <button
                        key={slide.caption}
                        type="button"
                        aria-label={`Show photo ${index + 1}: ${slide.caption}`}
                        aria-pressed={index === activeHeroIndex}
                        className={index === activeHeroIndex ? 'active' : ''}
                        onClick={() => setActiveHeroIndex(index)}
                      />
                    ))}
                  </div>
                  <button
                    className="hero-arrow"
                    type="button"
                    aria-label="Show next photo"
                    onClick={() => setActiveHeroIndex((current) => (current + 1) % heroSlides.length)}
                  >›</button>
                </div>
              </div>
              <div className="portrait-note"><strong>Based in the Philippines</strong><span>Student · Creator · Editor</span></div>
            </div>
          </div>
          <button className="scroll-cue" onClick={() => scrollTo('About')} aria-label="Scroll to about section"><span>Scroll</span><i>↓</i></button>
        </section>

        <section className="section about" id="about">
          <ScrollReveal className="section-heading"><p className="eyebrow purple">01 / About</p><h2>A curious mind across code and camera.</h2></ScrollReveal>
          <div className="about-grid">
            <ScrollReveal className="about-image">
              <img src={hackathon} alt="Hackathon team receiving a third place recognition" />
              <div className="image-caption">Hackathon recognition · 3rd Place</div>
            </ScrollReveal>
            <ScrollReveal className="about-copy" delay={0.08}>
              <p className="lead">I’m Gemark Reign G. Perez, a Grade 12 ICT student at La Union National High School with interests in web development, UI/UX, videography, and visual storytelling.</p>
              <p>I enjoy turning ideas into clear digital experiences and real-world videos. My work currently combines continuous learning in web development with practical experience as a videographer and video editor.</p>
              <div className="fact-row">
                <div><strong>3rd</strong><span>Place hackathon</span></div>
                <div><strong>12</strong><span>Grade level</span></div>
                <div><strong>4</strong><span>Creative disciplines</span></div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="section skills" id="skills">
          <ScrollReveal className="section-heading light"><p className="eyebrow purple">02 / Skills</p><h2>Tools I use, and skills I’m growing.</h2></ScrollReveal>
          <div className="skill-layout">
            <ScrollReveal className="skill-focus"><p className="eyebrow purple">Creative toolkit</p><h3>Editing ideas into clear, engaging work.</h3><p>Comfortable in CapCut, familiar with Premiere Pro, and continuing to develop my practice across motion graphics and visual design.</p></ScrollReveal>
            <div className="skill-list">
              {softwareSkills.map(({ name, level, type, logo },index) => (
                <ScrollReveal className="skill-row" delay={index * 0.04} key={name}>
                  <span className={`skill-mark ${type}`}><img src={logo} alt="" loading="lazy" /></span>
                  <div><strong>{name}</strong><small>{level}</small></div><span className="skill-arrow">↗</span>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section work" id="work">
          <ScrollReveal className="section-heading"><p className="eyebrow purple">03 / Selected work</p><h2>Moments captured and stories shaped.</h2></ScrollReveal>
          <div className="project-grid">
            {[
              {title:'RSPC 2026',type:'Video highlights',copy:'Official regional school press conference highlights, covering a showcase of student journalism.',image:rspc,meta:'Videography · Editing'},
              {title:'RFOT 2026',type:'Same-day edit',copy:'A same-day event highlight created for the Regional Festival of Talents.',image:rfot,meta:'Videography · Same-day edit'},
              {title:'TaskMate',type:'Startup participation',copy:'TaskMate was our startup. We did not qualify for the Top 7, but gained exposure to startup work, teamwork, and presenting our idea.',image:photoA,meta:'Teamwork · Learning · Exposure'},
            ].map((project,index) => (
              <ScrollReveal className={`project-card project-${index+1}`} delay={index*0.07} key={project.title}>
                <button className="project-button" onClick={() => setLightbox({src:project.image,title:project.title})} aria-label={`View ${project.title}`}>
                  <div className="project-image"><img src={project.image} alt="" /><span>View</span></div>
                  <div className="project-info"><p>{project.type}</p><h3>{project.title}</h3><span>{project.meta}</span><p className="project-copy">{project.copy}</p></div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="section achievements" id="achievements">
          <ScrollReveal className="section-heading light"><p className="eyebrow lavender">04 / Recognition</p><h2>Learning in public. Growing through experience.</h2></ScrollReveal>
          <div className="achievement-feature">
            <ScrollReveal className="achievement-art"><img src={hackathon} alt="Third place hackathon team recognition" /><button onClick={() => setLightbox({src:hackathon,title:'3rd Place Hackathon'})}>View recognition <b>↗</b></button></ScrollReveal>
            <ScrollReveal className="achievement-copy" delay={0.08}><span className="award-number">3rd</span><p className="eyebrow lavender">Hackathon achievement</p><h3>Third place at the hackathon.</h3><p>Our team earned third place in the hackathon. Separately, our startup, TaskMate, did not qualify for the Top 7. Sir Nelson Yanes coached our team in both experiences.</p></ScrollReveal>
          </div>
        </section>

        <section className="section multimedia" id="multimedia">
          <div className="multimedia-heading"><ScrollReveal><p className="eyebrow purple">05 / Multimedia</p><h2>Behind the lens.</h2></ScrollReveal><ScrollReveal><p>Videography and editing taught me to notice movement, timing, and the details that make a scene feel alive.</p></ScrollReveal></div>
          <div className="photo-strip">
            {[photoA,photoC,profile,photoB].map((src,index) => (
              <ScrollReveal className={`photo-frame photo-${index+1}`} delay={index*0.05} key={src}><button onClick={() => setLightbox({src,title:`Multimedia frame ${index+1}`})} aria-label={`Open multimedia photo ${index+1}`}><img src={src} alt={`Multimedia portfolio frame ${index+1}`} /></button></ScrollReveal>
            ))}
          </div>
        </section>

        <section className="section mentors" id="mentors">
          <ScrollReveal className="section-heading">
            <p className="eyebrow purple">06 / With gratitude</p>
            <h2>People behind my journey.</h2>
          </ScrollReveal>
          <div className="mentor-grid">
            {mentors.map((mentor, index) => (
              <ScrollReveal className="mentor-card" delay={index * 0.06} key={mentor.name}>
                <span className="mentor-index">0{index + 1}</span>
                <div className="mentor-photo"><img src={mentor.image} alt={`${mentor.name} portrait`} loading="lazy" /></div>
                <p className="eyebrow purple">{mentor.role}</p>
                <h3>{mentor.name}</h3>
                <p>{mentor.detail}</p>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <ScrollReveal className="contact-inner"><p className="eyebrow lavender">07 / Contact</p><h2>Let’s create something thoughtful.</h2><p>Open to conversations about student projects, web development, videography, and multimedia work.</p><button className="button light" onClick={() => document.querySelector('.contact-note')?.scrollIntoView({behavior:'smooth'})}>Start a conversation <b>↗</b></button></ScrollReveal>
          <div className="contact-note"><span>Portfolio by Gemark Reign G. Perez</span><span>La Union National High School · Grade 12 ICT</span></div>
        </section>
      </main>

      <div className={`music-player ${playing?'playing':''}`}>
        <button className="music-toggle" onClick={togglePlayback} aria-label={playing?'Pause music':'Play music'}>{playing?'Ⅱ':'▶'}</button>
        <button className="next-track" onClick={nextTrack} aria-label="Play next song">›</button>
        <div className="music-copy"><strong>{playing?'Playing':'Background music'}</strong><span>{musicTracks[trackIndex].artist} · {musicTracks[trackIndex].title}</span></div>
        <div className="music-bars" aria-hidden="true"><i /><i /><i /><i /></div>
        <button className="mute" onClick={() => setMuted(!muted)} aria-label={muted?'Unmute music':'Mute music'}>{muted?'×':'♪'}</button>
        <input aria-label="Music volume" type="range" min="0" max="1" step="0.05" value={volume} onChange={(e)=>setVolume(Number(e.target.value))} />
        <audio ref={audioRef} src={musicTracks[trackIndex].src} preload="metadata" onEnded={handleTrackEnded} />
      </div>

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={lightbox.title} onClick={()=>setLightbox(null)}>
          <button className="lightbox-close" onClick={()=>setLightbox(null)} aria-label="Close image viewer">×</button>
          <img src={lightbox.src} alt={lightbox.title} onClick={(event)=>event.stopPropagation()} />
        </div>
      )}
    </>
  )
}
