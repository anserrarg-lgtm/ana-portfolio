import React from 'react'
import { createPortal } from 'react-dom'
import '../styles/mobile.css'
// La animación de la palabra "sentido" del hero es la misma del desktop.
import { SentidoAnimation } from './Home'
// Íconos del diagrama del pipeline de Beacon (los mismos que usa desktop).
import { Building2, Phone, Settings2, Handshake, User, ArrowLeft, ArrowRight, ArrowDown } from 'lucide-react'

// ---- Assets ----
import anaPhoto from '../assets/ana.png'
import cardBeacon from '../assets/card-beacon.webp'
import cardTheaveling from '../assets/card-theaveling.webp'
import cardTheavelingMini from '../assets/card-theaveling-mini.webp'
import cardHuella from '../assets/card-huella.webp'
import procesoBea1 from '../assets/proceso-beacon-1.webp'
// Piezas del carrusel de benchmark de Beacon (las mismas que usa desktop):
// capturas de Partnerstack/Crossbeam/Impartner, el mockup y el video demo.
import partnerstack from '../assets/partnerstack.webp'
import crossbeam from '../assets/crossbeam.webp'
import impartner from '../assets/impartner.webp'
import mockupBeacon from '../assets/mockup-beacon.webp'
import demoBeacon from '../assets/demo-beacon.mp4'
import pipelineImg from '../assets/pipeline-orbit.png'
import notificacionesImg from '../assets/Notificaciones.png'
import pulsecheckImg from '../assets/Pulsecheck.png'
import primeraImg from '../assets/primera.png'
import segundaImg from '../assets/segunda.png'
import terceraImg from '../assets/tercera.png'
import cuartaImg from '../assets/cuarta.png'
import logoGithub from '../assets/github.png'
import logoTally from '../assets/tally.png'
import logoChatgpt from '../assets/chatgpt.png'
import logoNotebooklm from '../assets/notebooklm.png'
import logoClaude from '../assets/claude.png'
import logoLovable from '../assets/lovable.png'
import logoVercel from '../assets/vercel.png'
import logoFigma from '../assets/figma.png'
import notionIcon from '../assets/notion-icon.png'
import beaconHand from '../assets/beacon-hand.png'
// Íconos de herramientas (versión solo-ícono, igual que desktop, para el
// cuadro de "Flujo de trabajo con IA").
import iconTally from '../assets/icon-tally.png'
import iconGranola from '../assets/icon-granola.png'
import iconNotebooklm from '../assets/icon-notebooklm.png'
import iconClaude from '../assets/icon-claude.png'
import iconLovable from '../assets/icon-lovable.png'
import iconGithub from '../assets/icon-github.png'
import iconVercel from '../assets/icon-vercel.png'
import iconChatgpt from '../assets/icon-chatgpt.png'
import iconClaudeCode from '../assets/icon-claudecode.png'
import theavelingWordmark from '../assets/theaveling-wordmark.png'
import moodbar01 from '../assets/moodbar/moodbar-01.webp'
import moodbar02 from '../assets/moodbar/moodbar-02.webp'
import moodbar03 from '../assets/moodbar/moodbar-03.webp'
import moodbar04 from '../assets/moodbar/moodbar-04.webp'
import moodbar05 from '../assets/moodbar/moodbar-05.webp'
import theaSpacingAnnotated from '../assets/thea-spacing-annotated.webp'
import theaChorusLineScroll from '../assets/thea-chorusline-scroll.jpg'
import theaIphoneBezel from '../assets/thea-iphone-bezel.png'
import collage01 from '../assets/collage/collage-01.jpg'
import collage02 from '../assets/collage/collage-02.jpg'
import collage03 from '../assets/collage/collage-03.jpg'
import collage04 from '../assets/collage/collage-04.jpg'
import collage05 from '../assets/collage/collage-05.jpg'
import collage06 from '../assets/collage/collage-06.jpg'
import collage07 from '../assets/collage/collage-07.jpg'
import collage08 from '../assets/collage/collage-08.jpg'
import collage09 from '../assets/collage/collage-09.jpg'
import collage10 from '../assets/collage/collage-10.jpg'
import collage11 from '../assets/collage/collage-11.jpg'
import collage12 from '../assets/collage/collage-12.jpg'
import cardCuradoTheaveling from '../assets/curar-cards/card-01-consagracion-otono.png'
import cardMasReservados from '../assets/curar-cards/card-03-mas-reservados-casa-silencios.png'
import cardMasDescubrimientos from '../assets/curar-cards/card-02-descubrimiento-chorus-line.png'
import mariaJosePhoto from '../assets/mariajose.png'
import juanSebastianPhoto from '../assets/juansebastian.png'
import mariaSofiaPhoto from '../assets/mariasofia.png'
import huellaLogo1 from '../assets/huella-logo-1.png'
import huellaLogo2 from '../assets/huella-logo-2.png'
import huellaLogo3 from '../assets/huella-logo-3.png'
import huellaLogo4 from '../assets/huella-logo-4.png'
import huellaLogo5 from '../assets/huella-logo-5.png'
import huellaScreenReporteFotos from '../assets/huella-screen-reporte-fotos.png'
import huellaScreenHome from '../assets/huella-screen-home.png'
import huellaScreenNotificaciones from '../assets/huella-screen-notificaciones.png'
import huellaContrasteAntes from '../assets/huella-contraste-antes.png'
import huellaContrasteAhora from '../assets/huella-contraste-ahora.png'
import huellaAnaAvatar from '../assets/huella-ana-avatar.png'
import huellaWhatsapp1 from '../assets/huella-whatsapp-1.png'
import huellaWhatsapp2 from '../assets/huella-whatsapp-2.png'
import huellaWhatsapp3 from '../assets/huella-whatsapp-3.png'

// Datos de proyectos (de Home.jsx)
const PROJECTS = [
  {
    id: 'beacon',
    name: 'Beacon',
    tags: 'Investigación UX ✳ Estrategia de Producto ✳ Producto SaaS ✳ Desarrollo con IA aplicada',
    desc: 'Beacon es una herramienta web que diseñé desde cero con IA para ayudar a equipos comerciales B2B a no perder de vista oportunidades de hasta USD 400.000 anuales. Ayuda a detectar oportunidades en riesgo antes de que afecten las ventas y las comisiones.',
    insight: 'Una venta no siempre se pierde. A veces, simplemente deja de ser visible.',
    img: cardBeacon,
    liveUrl: 'https://das-b2b.vercel.app',
    status: 'Completado',
    role: 'Product Designer',
    duration: '3 meses · 2026',
    panelTags: ['Channel Sales', 'B2B', 'Pipeline', 'Partners', 'Visibilidad'],
  },
  {
    id: 'theaveling',
    name: 'Theaveling',
    tags: 'Investigación UX ✳ Diseño de Interfaz ✳ Prototipado ✳ Testing',
    desc: 'Hay una escena artística detrás de cada ciudad. Pero, ¿cómo la descubres cuando no sabes dónde mirar? Diseñé Theaveling para acercar esa escena a quienes quieren descubrirla, con una selección curada de experiencias escénicas y culturales.',
    insight: 'La escena cultural está ahí. Lo difícil es saber dónde encontrarla.',
    img: cardTheaveling,
    liveUrl: 'https://theaveling.vercel.app',
    status: 'Completado',
    role: 'Product Designer',
    duration: '4 meses · 2026',
    panelTags: ['Descubrimiento', 'Curaduría', 'Cultura independiente', 'Escena local'],
  },
  {
    id: 'huella',
    // En la card NO va el nombre: va el titular en negrita (ver `heading`). En
    // el panel del case sí aparece con este nombre completo.
    name: 'Bitácora Huella',
    // La card muestra este titular en negrita, con el mismo tamaño/color que
    // los nombres de Beacon y Theaveling.
    heading: 'Una experiencia de diseño construida junto a desarrolladores',
    tags: 'Investigación UX ✳ Estrategia de Producto ✳ Diseño de Interfaz ✳ Colaboración con desarrollo',
    desc: 'Una bitácora sobre cómo la investigación, las decisiones de producto y la colaboración con desarrollo dieron forma a una propuesta digital: desde definir su alcance hasta preparar una experiencia visual compartida.',
    insight: 'Diseñar en conjunto también implica decidir qué vale la pena construir.',
    img: cardHuella,
    liveUrl: null,
    // 2026-11-28, a pedido de Ana: igual que el botón del panel derecho de
    // Huella en desktop ("Ver prototipo", link al prototipo de Figma). Como
    // Huella no tiene `liveUrl`, este es el enlace que usa su CTA en el panel.
    prototypeUrl: 'https://www.figma.com/proto/KphzvE2hPhFfBZrAZkx2k2/Huella?node-id=11-2&p=f&viewport=46%2C331%2C0.25&t=DB69khhEi4VNx9Zl-0&scaling=contain&content-scaling=fixed&starting-point-node-id=1674%3A1179',
    status: 'Archivado',
    role: 'Product Designer',
    duration: '3 meses · 2025',
    panelTags: ['Pet Tech', 'Adopción y rescate animal', 'MVP', 'Diseño y desarrollo'],
  },
]

// Orden de casos para navegación PREV/NEXT
const CASE_ORDER = ['beacon', 'theaveling', 'huella']

// Efecto máquina de escribir (el mismo que usa el desktop con TypingText)
function useTypewriter(text, speed = 45, active = true) {
  const [out, setOut] = React.useState('')
  const [done, setDone] = React.useState(false)
  React.useEffect(() => {
    if (!active) return
    setOut('')
    setDone(false)
    let i = 0
    const id = setInterval(() => {
      i += 1
      setOut(text.slice(0, i))
      if (i >= text.length) {
        setDone(true)
        clearInterval(id)
      }
    }, speed)
    return () => clearInterval(id)
  }, [text, speed, active])
  return { text: out, done }
}

// Devuelve [ref, inView]: true la primera vez que el elemento entra en pantalla
function useInView(threshold = 0.3) {
  const ref = React.useRef(null)
  const [inView, setInView] = React.useState(false)
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

// Botones de "Tres opciones" del caso Beacon. Es la misma animación que en
// desktop (PulseButtons de Home.jsx): el resaltado va rotando cada 1.5s.
function MobilePulseButtons() {
  const [active, setActive] = React.useState(0)
  React.useEffect(() => {
    const t = setInterval(() => setActive(i => (i + 1) % 3), 1500)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="mbl-pulse-buttons">
      {['Deal cerrado', 'En negociación', 'Bloqueado'].map((label, i) => (
        <div key={i} className={`mbl-pulse-btn ${active === i ? 'is-active' : ''}`}>{label}</div>
      ))}
    </div>
  )
}

// Diagrama del flujo de diseño de Beacon. En desktop es una columna vertical
// junto al texto; en mobile no cabe completo, así que se muestra en horizontal
// y cada paso se va iluminando y acercando (zoom) en bucle, uno tras otro.
const MOBILE_DISCOVERY_STEPS = [
  { label: 'Idea', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7B58F8" strokeWidth="1.5" strokeLinecap="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg> },
  { label: 'Discovery', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7B58F8" strokeWidth="1.5" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg> },
  { label: 'Claude Code', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B0FF92" strokeWidth="1.5" strokeLinecap="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>, highlight: true },
  { label: 'Producto', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7B58F8" strokeWidth="1.5" strokeLinecap="round"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg> },
  { label: 'Feedback', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7B58F8" strokeWidth="1.5" strokeLinecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg> },
  { label: 'Iteración', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7B58F8" strokeWidth="1.5" strokeLinecap="round"><polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" /></svg> }
]

function MobileDiscoveryFlow() {
  const [active, setActive] = React.useState(0)
  React.useEffect(() => {
    const t = setInterval(() => setActive(i => (i + 1) % MOBILE_DISCOVERY_STEPS.length), 1400)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="mbl-discovery-track">
      {MOBILE_DISCOVERY_STEPS.map((item, i) => (
        <React.Fragment key={item.label}>
          <div className={`mbl-discovery-item${active === i ? ' is-active' : ''}`}>
            {item.icon}
            <span className={`mbl-discovery-label${item.highlight ? ' is-highlight' : ''}`}>{item.label}</span>
          </div>
          {i < MOBILE_DISCOVERY_STEPS.length - 1 && (
            <svg className="mbl-discovery-arrow" width="16" height="12" viewBox="0 0 16 12" fill="none">
              <line x1="0" y1="6" x2="11" y2="6" stroke="#F5F7F7" strokeWidth="2.5" strokeLinecap="round" />
              <polyline points="6.5 2 11 6 6.5 10" stroke="#F5F7F7" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </svg>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

// Tarjetas de color de "El color también tenía una función.". Es la misma
// animación que en desktop: las 4 pantallas de la paleta se turnan cada 2.5s
// con glow, blur y un leve desplazamiento, apiladas en el mismo sitio.
const MOBILE_COLOR_CARDS = [
  { src: primeraImg, color: '#7B58F8' },
  { src: segundaImg, color: '#B0FF92' },
  { src: terceraImg, color: '#4488ff' },
  { src: cuartaImg, color: '#FF6B35' }
]

function MobileColorCards() {
  const [step, setStep] = React.useState(0)
  React.useEffect(() => {
    const t = setInterval(() => setStep(s => (s + 1) % MOBILE_COLOR_CARDS.length), 2500)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="mbl-color-cards">
      {/* Spacer invisible: fija el alto del contenedor según la proporción real
          de la imagen (las tarjetas reales van en position:absolute). */}
      <img src={MOBILE_COLOR_CARDS[0].src} alt="" aria-hidden="true" className="mbl-color-cards__spacer" />
      {MOBILE_COLOR_CARDS.map((item, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            background: 'rgba(255,255,255,0.04)',
            border: `1px solid ${item.color}40`,
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: step === i ? `0 0 60px ${item.color}40, 0 0 120px ${item.color}20` : `0 0 20px ${item.color}15`,
            opacity: step === i ? 1 : 0,
            transform: step === i ? 'translateX(0) scale(1)' : 'translateX(20px) scale(0.97)',
            filter: step === i ? 'blur(0px) brightness(1)' : 'blur(4px) brightness(0.8)',
            transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
        >
          <img src={item.src} alt="" style={{ width: '100%', display: 'block' }} />
        </div>
      ))}
    </div>
  )
}

// Collage de "Sobre mí": mismo orden de "tiro" y mismos puestos fijos que el
// desktop (fotos primero, los dos videos al final). En mobile se dibuja
// dentro del mismo lienzo de 820x600 y se escala para entrar en pantalla.
const COLLAGE_MEDIA = [
  { type: 'image', src: collage04 },
  { type: 'image', src: collage01 },
  { type: 'image', src: collage05 },
  { type: 'image', src: collage02 },
  { type: 'image', src: collage03 },
  { type: 'image', src: collage06 },
  { type: 'image', src: collage07 },
  { type: 'image', src: collage08 },
  { type: 'image', src: collage09 },
  { type: 'image', src: collage10 },
  { type: 'image', src: collage11 },
  { type: 'image', src: collage12 },
  { type: 'video', src: '/videos/collage-13.mp4' },
  { type: 'video', src: '/videos/collage-14.mp4' },
]

const COLLAGE_POSITIONS = [
  { x: 0, y: -10, rot: -2 },
  { x: 150, y: 25, rot: 4 },
  { x: -160, y: 15, rot: -5 },
  { x: -40, y: 60, rot: 3 },
  { x: 55, y: -55, rot: -3 },
  { x: -95, y: -35, rot: 5 },
  { x: 100, y: 65, rot: -2 },
  { x: -140, y: -65, rot: 2 },
  { x: 165, y: -20, rot: -4 },
  { x: -30, y: 85, rot: 3 },
  { x: 30, y: -85, rot: -2 },
  { x: 125, y: 90, rot: 4 },
  { x: -190, y: 80, rot: -3 },
  { x: 210, y: -75, rot: 2 },
]

// Collage automático de "Sobre mí" en mobile: las fotos se van sumando de a
// una ("tip, tip, tip") cada 1.9s; los videos (al final) avanzan cuando
// terminan. Al llegar al final da la vuelta y arranca de nuevo.
function MobileCollage() {
  const wrapRef = React.useRef(null)
  const videoRefs = React.useRef({})
  const [index, setIndex] = React.useState(0)
  const [scale, setScale] = React.useState(1)
  const [started, setStarted] = React.useState(false)

  // Escala el lienzo de 820x600 según el ancho disponible.
  React.useEffect(() => {
    const compute = () => {
      const w = wrapRef.current ? wrapRef.current.clientWidth : window.innerWidth
      setScale(Math.min(1, (w - 16) / 820))
    }
    compute()
    window.addEventListener('resize', compute)
    return () => window.removeEventListener('resize', compute)
  }, [])

  // La secuencia no arranca al abrir el panel sino cuando el collage entra en
  // pantalla (≥60% visible): así las fotos empiezan a aparecer justo al llegar
  // a esa parte, en vez de venir ya avanzadas desde arriba.
  React.useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true)
          io.disconnect()
        }
      },
      { threshold: 0.6 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Auto-avance: las fotos cada 1.9s; los videos por su onEnded.
  React.useEffect(() => {
    if (!started) return
    const current = COLLAGE_MEDIA[index]
    if (!current || current.type !== 'image') return
    const id = setTimeout(() => setIndex((prev) => (prev + 1) % COLLAGE_MEDIA.length), 1900)
    return () => clearTimeout(id)
  }, [index, started])

  // Reproduce el video activo (muteado, para que el autoplay no se bloquee).
  React.useEffect(() => {
    if (!started) return
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (!el) return
      if (Number(key) === index) {
        if (el.paused) {
          el.currentTime = 0
          el.muted = true
          el.play().catch(() => {})
        }
      } else if (!el.paused) {
        el.pause()
      }
    })
  }, [index])

  return (
    <div ref={wrapRef} className="mbl-collage" style={{ height: 600 * scale }}>
      <div
        className="mbl-collage__canvas"
        style={{ transform: `scale(${scale})` }}
      >
        {COLLAGE_MEDIA.map((item, i) => {
          const isPlaced = i <= index
          const pos = COLLAGE_POSITIONS[i % COLLAGE_POSITIONS.length]
          const cardStyle = {
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) translate(${pos.x}px, ${pos.y}px) rotate(${pos.rot}deg)`,
            opacity: started && isPlaced ? 1 : 0,
            zIndex: i + 1,
            boxShadow: isPlaced ? '0 18px 40px rgba(0,0,0,0.4)' : 'none',
            transition: 'opacity 0.05s linear',
          }
          if (item.type === 'video') {
            return (
              <video
                key={i}
                ref={(el) => {
                  videoRefs.current[i] = el
                }}
                src={item.src}
                playsInline
                muted
                preload="auto"
                onEnded={() => setIndex((prev) => (prev + 1) % COLLAGE_MEDIA.length)}
                style={{
                  ...cardStyle,
                  maxWidth: '380px',
                  maxHeight: '460px',
                  width: 'auto',
                  height: 'auto',
                  objectFit: 'contain',
                  borderRadius: '20px',
                }}
              />
            )
          }
          return (
            <img
              key={i}
              src={item.src}
              alt=""
              style={{
                ...cardStyle,
                maxWidth: '380px',
                maxHeight: '460px',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
                borderRadius: '20px',
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

// Sección "Conectemos" (video + barra + correo + footer). Se extrajo a
// componente para poder repetirla idéntica al final del home Y al final de la
// página "Sobre mí" (prop `flush`: se sale del padding de esa página para
// verse full-bleed, igual que en el home).
function ConectemosSection({ id, flush = false, emailCopied, onCopyEmail }) {
  return (
    <section id={id} className={`mbl-contact${flush ? ' mbl-contact--flush' : ''}`}>
      <video
        src="/videos/conectemos-koi.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="mbl-contact__video-bg"
      />
      <div className="mbl-contact__overlay" />
      <div className="mbl-contact__inner">
        <div className="mbl-contact__bar">
          <span className="mbl-contact__bar-title">{'> Conectemos/'}</span>
          <span className="mbl-contact__bar-meta">
            <span className="mbl-contact__bar-star">✳</span>BOGOTÁ &middot; COLOMBIA
          </span>
        </div>
        <span className="mbl-contact__eyebrow">¿Hablamos de un problema interesante?</span>
        <div className="mbl-contact__email-row">
          <a href="mailto:anserrarg@gmail.com" className="mbl-contact__email">
            anserrarg@gmail.com
          </a>
          <button className="mbl-contact__copy-icon" onClick={onCopyEmail} aria-label="Copiar correo">
            {emailCopied ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </button>
        </div>
        <div className="mbl-contact__footer">
          <div className="mbl-contact__links">
            <a href="https://www.linkedin.com/in/anaserrano15" target="_blank" rel="noopener noreferrer" className="mbl-contact__link">
              LinkedIn
            </a>
            <a href="https://drive.google.com/file/d/1nglCbouQRlRcLGpGIxKW45FiVi63f8RQ/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="mbl-contact__link">
              CV
            </a>
          </div>
          <div className="mbl-contact__copy">
            © Ana María Serrano<br />
            Hecho con demasiado cuidado
          </div>
        </div>
      </div>
    </section>
  )
}

// Flecha dentro del círculo del botón (igual que en el desktop). El trazo usa
// currentColor para que se amolde al color del botón: tinta sobre claro
// (#1A1A1A) y claro sobre el fondo oscuro de los casos (mbl-btn--case).
function BtnArrow() {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
      <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

// Card de proyecto en mobile. Adapta a mobile el "momento" del hover de
// desktop (imagen oscurecida + frase insight tipeada) pero disparado al
// entrar en pantalla, una sola vez, y sin ocultar tags/título/desc/botón.
function MobileProjectCard({ p, onOpen }) {
  const cardRef = React.useRef(null)
  const [peek, setPeek] = React.useState(false)
  const [typed, setTyped] = React.useState('')
  const playedRef = React.useRef(false)
  const timersRef = React.useRef([])

  React.useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const insight = p.insight || ''
    const timers = timersRef.current
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6 && !playedRef.current) {
            playedRef.current = true
            observer.disconnect()
            // "Momento": se oscurece la imagen y se tipea la frase
            setPeek(true)
            let i = 0
            const typing = setInterval(() => {
              i++
              setTyped(insight.slice(0, i))
              if (i >= insight.length) {
                clearInterval(typing)
                timers.push(
                  setTimeout(() => {
                    setPeek(false)
                    timers.push(setTimeout(() => setTyped(''), 450))
                  }, 1800)
                )
              }
            }, 45)
            timers.push(typing)
          }
        })
      },
      { threshold: [0.6] }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      timers.forEach((t) => {
        clearInterval(t)
        clearTimeout(t)
      })
    }
  }, [p.insight])

  return (
    <div ref={cardRef} className="mbl-project-card" onClick={() => onOpen(p.id)}>
      <div className="mbl-project-card__img-wrap">
        <img
          src={p.img}
          alt={p.name}
          className={`mbl-project-card__img${peek ? ' is-dimmed' : ''}`}
        />
        <div className={`mbl-project-card__moment${peek ? ' is-visible' : ''}`}>
          <p className="mbl-project-card__moment-label">// insight:</p>
          <p className="mbl-project-card__moment-text">
            {typed}
            <span className="mbl-project-card__moment-cursor" />
          </p>
        </div>
      </div>
      <div className="mbl-project-card__body">
        {/* Mismo orden que las cards de desktop: nombre → línea divisoria →
            tags → descripción. (Huella no lleva nombre: va tags → titular.) */}
        {p.heading ? (
          <>
            <p className="mbl-project-card__tags">{p.tags}</p>
            <h3 className="mbl-project-card__heading">{p.heading}</h3>
          </>
        ) : (
          <>
            {/* Nombre y, al lado (igual que desktop), el botón "Ver la app
                en vivo" en las cards que lo tienen. */}
            <div className="mbl-project-card__name-row">
              <h3
                className={`mbl-project-card__name ${
                  p.id === 'theaveling' ? 'mbl-project-card__name--thea' : ''
                }`}
              >
                {p.name}
              </h3>
              {p.liveUrl && (
                <a
                  className="mbl-btn mbl-btn--sm"
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="mbl-btn__label">Ver la app en vivo</span>
                  <span className="mbl-btn__circle">
                    <BtnArrow />
                  </span>
                </a>
              )}
            </div>
            <div className="mbl-project-card__divider" />
            <p className="mbl-project-card__tags">{p.tags}</p>
          </>
        )}
        <p
          className={`mbl-project-card__desc${
            p.id === 'huella' ? ' mbl-project-card__desc--soft' : ''
          }`}
        >
          {p.desc}
        </p>
      </div>
    </div>
  )
}

export default function MobileHome() {
  const [activeCase, setActiveCase] = React.useState(null)
  const [activeLink, setActiveLink] = React.useState('Intro')
  const [emailCopied, setEmailCopied] = React.useState(false)
  const [huellaLogoFrame, setHuellaLogoFrame] = React.useState(0)
  const [menuOpen, setMenuOpen] = React.useState(false)
  // "Sobre mí" no está en el scroll: se abre como página aparte desde el menú.
  const [aboutOpen, setAboutOpen] = React.useState(false)
  // La página de Proyectos es una pantalla aparte (igual al home pero sin la
  // intro) y se abre solo desde el menú, como "Sobre mí". En el scroll del
  // intro no aparece su encabezado ("> Projects/" + nota): quedan solo las cards.
  const [projectsOpen, setProjectsOpen] = React.useState(false)
  // En las páginas aparte ("Sobre mí" / "Proyectos"), al scrollear la barra de
  // la nav se desvanece y solo el cuadro de la hamburguesa queda flotando con
  // el marco brutalista (borde + sombra offset).
  const [boxedNav, setBoxedNav] = React.useState(false)
  // Entrada de los cases: `caseScrollRef` es el contenedor que scrollea
  // (.mbl-case) y `caseAnchorRef` el elemento de anclaje desde donde arranca
  // el scroll automático (misma idea que imageRef / huellaImageRef en
  // desktop). Ver el efecto de entrada más abajo.
  const caseScrollRef = React.useRef(null)
  const caseAnchorRef = React.useRef(null)
  // El panel de info de arriba (nombre, año/roles, CTA) es el contenido que en
  // desktop vive en el panel derecho. En mobile entra PRIMERO (sin cortina) y,
  // recién cuando termina, arranca la cortina del contenido. Ver el efecto de
  // entrada más abajo.
  const [caseInfoIn, setCaseInfoIn] = React.useState(false)
  // Cortina del contenido (divider + contenido visual + nav inferior): a
  // diferencia de desktop, no arranca al abrir sino después del panel de info.
  const [caseContentIn, setCaseContentIn] = React.useState(false)
  // Al scrollear hacia abajo dentro del caso, el panel de info se esconde hacia
  // arriba y quedan dos controles fijos: el CTA como bolita con la flecha en la
  // esquina superior izquierda y el cerrar (misma X y mismo círculo) arriba a
  // la derecha. Al volver arriba, el panel reaparece en su sitio.
  // `caseIntroRef` evita que el scroll automático de entrada dispare solo este
  // estado mientras se está abriendo el caso.
  const [caseScrolled, setCaseScrolled] = React.useState(false)
  const caseIntroRef = React.useRef(false)
  // Alto del panel de info: se usa como umbral de scroll (el contenido llega
  // justo al tope cuando ya se scrolleó ese alto, así no queda un hueco arriba
  // al esconder el panel).
  const caseInfoHeightRef = React.useRef(160)
  // CTA del panel blanco ("Ver la app en vivo") y su círculo con la flecha.
  // Al scrollear, la flecha "se desprende" del botón y vuela hasta la bolita
  // fija de arriba a la izquierda: guardamos la última posición visible del
  // círculo para iniciar ahí la animación (ver `caseCtaCircleRef`).
  const caseCtaCircleRef = React.useRef(null)
  const caseCtaRectRef = React.useRef(null)
  const floatCtaRef = React.useRef(null)
  const [splashPhase, setSplashPhase] = React.useState('visible')
  // Sección a la que se saltó desde el menú, para animarla entrando desde
  // abajo (ver el efecto más abajo).
  const [navTarget, setNavTarget] = React.useState(null)

  // Textos con efecto de tipeo, disparados cuando entran en pantalla
  const [notesRef, notesInView] = useInView(0.4)
  const heroNotes = useTypewriter(
    '// working notes:\n> buscando sentido antes de diseñar soluciones.',
    40,
    notesInView && splashPhase !== 'visible'
  )
  // "> Projects/" se escribe letra por letra al abrir la página de Proyectos
  // desde el menú (misma mecánica que el desktop: projectsText).
  const projectsTitle = useTypewriter('> Projects/', 70, projectsOpen)

  // Blackout de entrada: mismo look del splash del desktop (panel negro +
  // favicon que pulsa), el panel se corta hacia arriba y el favicon se disuelve.
  React.useEffect(() => {
    const t1 = setTimeout(() => setSplashPhase('closing'), 700)
    const t2 = setTimeout(() => setSplashPhase('done'), 2300)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  // Bloquear scroll del body cuando hay un caso abierto, el menú desplegado o
  // la página de "Sobre mí" abierta
  React.useEffect(() => {
    document.documentElement.classList.add('mbl-active')
    const lock = activeCase || menuOpen || aboutOpen || projectsOpen
    document.body.style.overflow = lock ? 'hidden' : ''
    document.documentElement.style.overflow = lock ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      document.documentElement.classList.remove('mbl-active')
    }
  }, [activeCase, menuOpen, aboutOpen, projectsOpen])

  // Al elegir una sección desde el menú: salto directo (sin animar el scroll,
  // que hacía "pasar por encima" todas las secciones intermedias) y la sección
  // destino entra deslizándose desde abajo. Se hace en un efecto para que corra
  // recién después de que se destrabe el scroll (el menú abierto deja el body
  // con overflow:hidden, ver el efecto de arriba).
  React.useEffect(() => {
    if (!navTarget) return
    const el = document.getElementById(navTarget)
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' })
      el.animate(
        [
          { transform: 'translateY(64px)', opacity: 0 },
          { transform: 'translateY(0)', opacity: 1 }
        ],
        { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      )
    }
    setNavTarget(null)
  }, [navTarget])

  // Animación del logo de Huella (5 frames)
  React.useEffect(() => {
    if (activeCase !== 'huella') return
    let i = 0
    const id = setInterval(() => {
      i += 1
      setHuellaLogoFrame(i)
      if (i >= 4) clearInterval(id)
    }, 280)
    return () => clearInterval(id)
  }, [activeCase])

  // Cualquier salto a una sección desde el menú cierra las páginas aparte
  // ("Sobre mí" / "Proyectos") si estaban abiertas.
  const scrollTo = (id) => {
    setActiveLink(id)
    setMenuOpen(false)
    setAboutOpen(false)
    setProjectsOpen(false)
    setNavTarget(id)
  }

  const openCase = (id) => {
    setActiveCase(id)
    setHuellaLogoFrame(0)
  }

  // "Sobre mí" abre como página aparte (entra deslizándose desde abajo).
  const openAbout = () => {
    setActiveLink('Sobre mí')
    setMenuOpen(false)
    setProjectsOpen(false)
    setBoxedNav(false)
    setAboutOpen(true)
  }

  // "Proyectos" también abre como página aparte: la misma pantalla del home
  // pero sin la intro.
  const openProjects = () => {
    setActiveLink('Proyectos')
    setMenuOpen(false)
    setAboutOpen(false)
    setBoxedNav(false)
    setProjectsOpen(true)
  }

  // Al scrollear una página aparte, el cuadro de la hamburguesa se "encaja"
  // (ver boxedNav).
  const handlePageScroll = (e) => setBoxedNav(e.currentTarget.scrollTop > 8)

  const closeCase = () => setActiveCase(null)

  const navigateCase = (dir) => {
    const idx = CASE_ORDER.indexOf(activeCase)
    const next = CASE_ORDER[(idx + dir + CASE_ORDER.length) % CASE_ORDER.length]
    setActiveCase(next)
    setHuellaLogoFrame(0)
    // Al cambiar de caso no corre la entrada, así que el estado flotante se
    // reinicia a mano (el panel vuelve a su sitio).
    caseIntroRef.current = false
    setCaseScrolled(false)
    caseCtaRectRef.current = null
    // reset scroll del overlay
    requestAnimationFrame(() => {
      const overlay = document.querySelector('.mbl-case')
      if (overlay) overlay.scrollTop = 0
    })
  }

  // Navega directamente a un caso por id (usado desde las mini-cards de cierre).
  const goToCase = (id) => {
    if (id === activeCase) return
    setActiveCase(id)
    setHuellaLogoFrame(0)
    caseIntroRef.current = false
    setCaseScrolled(false)
    caseCtaRectRef.current = null
    requestAnimationFrame(() => {
      const overlay = document.querySelector('.mbl-case')
      if (overlay) overlay.scrollTop = 0
    })
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText('anserrarg@gmail.com').then(() => {
      setEmailCopied(true)
      setTimeout(() => setEmailCopied(false), 2000)
    })
  }

  const project = activeCase ? PROJECTS.find((p) => p.id === activeCase) : null

  // Detecta el scroll dentro del overlay del caso para esconder el panel de info
  // y mostrar los controles flotantes (ver `caseScrolled`). Se reinicia al
  // cambiar de caso y se ignora mientras corre el scroll automático de entrada.
  // El umbral es el alto del propio panel: recién cuando el contenido llegó al
  // tope (ya se scrolleó ese alto) conviene esconderlo.
  React.useEffect(() => {
    if (!project) return
    const panel = caseScrollRef.current
    if (!panel) return
    setCaseScrolled(false)
    caseCtaRectRef.current = null
    const measure = () => {
      const info = panel.querySelector('.mbl-case__info')
      if (info) caseInfoHeightRef.current = info.offsetHeight
    }
    measure()
    // Re-medir tras cargar las fuentes (el título cambia el alto del panel).
    const measureTimer = setTimeout(measure, 400)
    const onScroll = () => {
      if (caseIntroRef.current) return
      // Guardar la última posición visible del círculo del CTA del panel: de
      // ahí parte el "vuelo" de la flecha hacia la esquina.
      const circle = caseCtaCircleRef.current
      if (circle) {
        const r = circle.getBoundingClientRect()
        if (r.bottom > 0 && r.top < window.innerHeight) caseCtaRectRef.current = r
      }
      setCaseScrolled(panel.scrollTop > caseInfoHeightRef.current)
    }
    panel.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(measureTimer)
      panel.removeEventListener('scroll', onScroll)
    }
  }, [project])

  // "Vuelo" de la flecha: al activarse `caseScrolled`, la bolita del CTA
  // arranca en la última posición visible del círculo del botón del panel y se
  // desliza (sin fundido: mantiene su fill) hasta la esquina superior izquierda
  // donde queda fija durante el scroll. Usa la Web Animations API en
  // useLayoutEffect para que el primer frame ya salga desde el botón (sin
  // parpadeo en la esquina).
  React.useLayoutEffect(() => {
    const el = floatCtaRef.current
    if (!el) return
    if (!caseScrolled) {
      el.getAnimations().forEach((a) => a.cancel())
      return
    }
    const from = caseCtaRectRef.current
    if (!from) return
    // La bolita fija está en (18, 18) con 34px => centro (35, 35).
    const toX = 18 + 17
    const toY = 18 + 17
    const dx = from.left + from.width / 2 - toX
    const dy = from.top + from.height / 2 - toY
    el.animate(
      [
        { transform: `translate(${dx}px, ${dy}px)` },
        { transform: 'translate(0px, 0px)' },
      ],
      { duration: 520, easing: 'cubic-bezier(0.33, 1, 0.68, 1)' }
    )
  }, [caseScrolled])

  // Entrada del case (mobile):
  //   1) Entra el panel de info de arriba (nombre → año/roles → CTA y cerrar),
  //      sin cortina.
  //   2) Casi al mismo tiempo (apenas arranca el panel), arranca la cortina del
  //      contenido (divider + contenido visual + nav) junto con el scroll
  //      automático: abre anclado en el elemento clave (caseAnchorRef) y sube
  //      hasta el tope mientras corre la cortina -- misma mecánica que
  //      ProjectTransition / Huella en desktop (1400ms, easeOutCubic, soltando
  //      el control apenas la persona scrollea).
  // Corre solo al abrir: al navegar con Prev/Next el overlay no se remonta,
  // así que `caseOpen` no cambia y no se repite (igual que en desktop).
  const caseOpen = !!project
  React.useLayoutEffect(() => {
    if (!caseOpen) return
    const panel = caseScrollRef.current
    if (!panel) return
    let cancelled = false
    let userTookScroll = false
    // Mientras corre el scroll automático de entrada, el listener de scroll no
    // debe activar el estado "scrolleado" (el panel se escondería al abrir).
    caseIntroRef.current = true

    // 1) Panel de info: se muestra su estado oculto y en el siguiente tick se
    //    dispara su entrada escalonada (sin cortina).
    setCaseInfoIn(false)
    setCaseContentIn(false)
    const infoTick = setTimeout(() => setCaseInfoIn(true), 60)

    const releaseScrollToUser = () => { userTookScroll = true }
    panel.addEventListener('wheel', releaseScrollToUser, { passive: true })
    panel.addEventListener('touchstart', releaseScrollToUser, { passive: true })
    panel.addEventListener('touchmove', releaseScrollToUser, { passive: true })
    panel.addEventListener('keydown', releaseScrollToUser)

    const getStart = () => {
      const anchor = caseAnchorRef.current
      if (!anchor) return 0
      return Math.max(
        0,
        anchor.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop
      )
    }

    // Dejar el contenido ya anclado (queda recortado por la cortina, así que no
    // se ve) para que no aparezca en el tope cuando se destape.
    panel.scrollTop = getStart()

    const duration = 1400
    const startContent = () => {
      if (cancelled) return
      // 2) Cortina del contenido + scroll automático, juntos.
      setCaseContentIn(true)
      const anchorPos = getStart()
      const startTime = performance.now()
      const animate = (now) => {
        const t = Math.min(1, (now - startTime) / duration)
        const eased = 1 - Math.pow(1 - t, 3)
        if (!userTookScroll) panel.scrollTop = anchorPos * (1 - eased)
        if (t < 1) {
          requestAnimationFrame(animate)
        } else {
          // Terminó la entrada: a partir de acá el scroll es del usuario y el
          // estado flotante puede activarse.
          caseIntroRef.current = false
          setCaseScrolled(panel.scrollTop > caseInfoHeightRef.current)
        }
      }
      requestAnimationFrame(animate)
    }

    // 2) Arranca casi junto con el panel de info (mismo tick): medir con las
    //    fuentes listas (tope 350ms) y doble rAF, igual que en desktop.
    const contentTimer = setTimeout(() => {
      let fontsReady = Promise.resolve()
      if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
        fontsReady = document.fonts.ready.catch(() => {})
      }
      const fontsTimeout = new Promise((resolve) => setTimeout(resolve, 350))
      Promise.race([fontsReady, fontsTimeout]).then(() => {
        requestAnimationFrame(() => requestAnimationFrame(() => startContent()))
      })
    }, 60)

    return () => {
      cancelled = true
      clearTimeout(infoTick)
      clearTimeout(contentTimer)
      panel.removeEventListener('wheel', releaseScrollToUser)
      panel.removeEventListener('touchstart', releaseScrollToUser)
      panel.removeEventListener('touchmove', releaseScrollToUser)
      panel.removeEventListener('keydown', releaseScrollToUser)
    }
  }, [caseOpen])

  return (
    <div className="mbl-root">
      {/* ===== SPLASH / BLACKOUT DE ENTRADA (igual que desktop) ===== */}
      {splashPhase !== 'done' && (
        <>
          <div className={`mbl-splash__panel ${splashPhase === 'closing' ? 'is-closing' : ''}`} />
          <div className="mbl-splash__favicon-wrap">
            <img
              src="/favicon.png"
              alt=""
              className={`mbl-splash__favicon ${splashPhase === 'closing' ? 'is-closing' : ''} ${
                splashPhase === 'visible' ? 'is-pulsing' : ''
              }`}
            />
          </div>
        </>
      )}

      {/* ===== NAV (hamburguesa) ===== */}
      <nav className="mbl-nav">
        <button
          className="mbl-nav__name"
          onClick={() => scrollTo('intro')}
          aria-label="Ir a la intro"
        >
          Ana María<br />Serrano
        </button>
        <button
          className="mbl-nav__toggle"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M3 7H21M3 12H21M3 17H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="mbl-menu">
          {/* Header del panel: nombre a la izquierda, cerrar a la derecha
              (mismo círculo con X que cierran los cases en desktop) */}
          <div className="mbl-menu__header">
            <span className="mbl-menu__brand">
              Ana María<br />Serrano
            </span>
            <button className="mbl-menu__close" onClick={() => setMenuOpen(false)} aria-label="Cerrar menú">
              {/* non-scaling-stroke: el trazo de la X se mantiene en 1.5px sin
                  importar el tamaño al que se renderice el ícono, así coincide
                  con el borde del círculo (mismo trazo) en los dos botones. */}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </button>
          </div>

          <div className="mbl-menu__links">
            {['Intro', 'Proyectos', 'Sobre mí', 'Conectemos'].map((link) => (
              <button
                key={link}
                className={`mbl-menu__link ${activeLink === link ? 'active' : ''}`}
                onClick={() => {
                  if (link === 'Sobre mí') openAbout()
                  else if (link === 'Proyectos') openProjects()
                  else scrollTo(link.toLowerCase())
                }}
              >
                {link}
              </button>
            ))}
          </div>

          {/* Separación con los accesos externos */}
          <div className="mbl-menu__divider" />

          <div className="mbl-menu__extras">
            <a
              className="mbl-menu__extra"
              href="https://drive.google.com/file/d/1nglCbouQRlRcLGpGIxKW45FiVi63f8RQ/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <span className="mbl-menu__extra__pill">CV</span>
              <span className="mbl-menu__extra__circle">
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                  <path d="M4 10L10 4M10 4H5.5M10 4V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
            <a
              className="mbl-menu__extra"
              href="https://www.linkedin.com/in/anaserrano15"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <span className="mbl-menu__extra__pill">LinkedIn</span>
              <span className="mbl-menu__extra__circle">
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                  <path d="M4 10L10 4M10 4H5.5M10 4V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      )}

      {/* ===== HERO ===== */}
      <section id="intro" className="mbl-section">
        <div className="mbl-hero__eyebrow">✳ Product Designer</div>
        <h1 className="mbl-hero__title">
          Hola soy Ana, y nunca doy por terminada una interfaz hasta que incluso el{' '}
          <span className="mbl-hero__br">border radius</span> tenga{' '}
          <SentidoAnimation />
        </h1>
        <p className="mbl-hero__subtitle">
          Porque cada detalle influye en la forma en que las personas entienden, perciben y confían en un producto.
        </p>
        <div className="mbl-hero__notes" ref={notesRef}>
          {heroNotes.text}
          {!heroNotes.done && <span className="mbl-cursor mbl-cursor--notes" />}
        </div>
      </section>

      {/* ===== PROYECTOS (cards del scroll) =====
          En el home se ven solo las cards; el encabezado "> Projects/" vive en
          la página de Proyectos que se abre desde el menú (ver más abajo). */}
      <section id="proyectos" className="mbl-section mbl-section--projects">
        {PROJECTS.map((p) => (
          <MobileProjectCard key={p.id} p={p} onOpen={openCase} />
        ))}
      </section>

      {/* ===== SOBRE MÍ =====
          No forma parte del scroll: se abre como página aparte desde el menú
          hamburguesa y entra deslizándose desde abajo. */}
      {aboutOpen && (
        <div className="mbl-about mbl-about--page" onScroll={handlePageScroll}>
          {/* Nav de la página: solo la hamburguesa (aquí sobre fondo oscuro).
              Sin nombre ni equis. Al scrollear, la barra se desvanece y queda
              solo el cuadro de la hamburguesa con el marco brutalista. */}
          <nav className={`mbl-nav mbl-nav--minimal mbl-nav--dark ${boxedNav ? 'mbl-nav--boxed' : ''}`}>
            <button
              className="mbl-nav__toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3 7H21M3 12H21M3 17H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </nav>
          <div className="mbl-about__ticker">
            <span>{'> readme.md   '.repeat(20)}</span>
          </div>
          <img src={anaPhoto} alt="Ana Serrano" className="mbl-about__photo" />
          <div className="mbl-about__bio">
            <h2 className="mbl-about__title">No llegué al diseño desde el diseño.</h2>
            <p className="mbl-about__p">
              <strong>Me formé en artes visuales y dramáticas, entre la escenografía, la composición y el color.</strong> Esa formación me enseñó a desarrollar un ojo crítico y una sensibilidad visual que no dependen de las tendencias: a entender por qué algo funciona, qué comunica y cómo cada detalle transforma una experiencia.
            </p>
            <p className="mbl-about__p">
              <strong>Antes de diseñar productos, trabajé en Customer Experience.</strong> Estar del otro lado de la pantalla me enseñó que una buena experiencia no termina en Figma ni cuando un producto sale al aire. Termina cuando una persona entiende, confía, queda satisfecha y quiere volver.
            </p>
            <p className="mbl-about__p">
              <strong>Hoy combino ese criterio visual con una mirada de producto y una obsesión por entender cómo funcionan las cosas.</strong> La IA me permite llevar esa mezcla mucho más lejos: explorar, prototipar y construir soluciones reales sin tener que elegir entre detalle y estructura, creatividad y negocio.
            </p>
          </div>
          <MobileCollage />
          <div className="mbl-about__extra">
            <h2 className="mbl-about__title">También sé hacer cosas que no son interfaces.</h2>
            <p className="mbl-about__p" style={{ fontWeight: 500, color: '#F5F2EE' }}>
              Por ejemplo:
            </p>
            <div className="mbl-about__extra-list">
              <p className="mbl-about__extra-item">{'> Veo teatro.'}</p>
              <p className="mbl-about__extra-item">{'> También hago.'}</p>
              <p className="mbl-about__extra-item">{'> Viajo.'}</p>
              <p className="mbl-about__extra-item">{'> Paso tiempo con (molesto a mi) perro.'}</p>
              <p className="mbl-about__extra-item">{'> Hago fotos.'}</p>
              <p className="mbl-about__extra-item">{'> Desaparezco de internet por unas horas.'}</p>
            </div>
            <p className="mbl-about__p" style={{ fontWeight: 500, color: '#F5F2EE', marginTop: 24 }}>
              No necesariamente en ese orden :)
            </p>
          </div>
          {/* Cierre de la página: la misma sección Conectemos del home, tal
              cual, como footer de "Sobre mí" (flush = full-bleed). */}
          <ConectemosSection flush emailCopied={emailCopied} onCopyEmail={copyEmail} />
        </div>
      )}

      {/* ===== PROYECTOS (página aparte) =====
          Igual a la pantalla del home pero sin la intro: entra deslizándose
          desde abajo (como "Sobre mí") y lleva su propio encabezado. */}
      {projectsOpen && (
        <div className="mbl-projects--page" onScroll={handlePageScroll}>
          {/* Misma nav que la página de "Sobre mí": solo la hamburguesa,
              en clave clara porque el fondo es blanco. Al scrollear, la barra
              se desvanece y queda solo el cuadro con el marco brutalista. */}
          <nav className={`mbl-nav mbl-nav--minimal ${boxedNav ? 'mbl-nav--boxed' : ''}`}>
            <button
              className="mbl-nav__toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3 7H21M3 12H21M3 17H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </nav>
          <div className="mbl-projects__head">
            <div className="mbl-projects__title">
              {projectsTitle.text}
              {!projectsTitle.done && <span className="mbl-projects__caret" />}
            </div>
            <p className="mbl-projects__note">
              Donde las notas terminan convirtiéndose en producto.
            </p>
          </div>
          {PROJECTS.map((p) => (
            <MobileProjectCard key={p.id} p={p} onOpen={openCase} />
          ))}
          <ConectemosSection flush emailCopied={emailCopied} onCopyEmail={copyEmail} />
        </div>
      )}

      {/* ===== CONECTEMOS ===== */}
      <ConectemosSection id="conectemos" emailCopied={emailCopied} onCopyEmail={copyEmail} />

      {/* ===== CASE STUDY OVERLAY ===== */}
      {project && (
        <div className={`mbl-case mbl-case--${project.id}`} ref={caseScrollRef}>
          {/* Panel de info ARRIBA (referencia Viita Watches). Es el contenido
              que en desktop vive en el panel derecho. En mobile entra PRIMERO,
              sin cortina. */}
          <div className={`mbl-case__info ${caseInfoIn ? 'mbl-case__info--in' : ''}`}>
            <button className="mbl-case__close" onClick={closeCase} aria-label="Cerrar">
              {/* Mismo trazo que el cierre del menú: non-scaling-stroke evita
                  que la X engorde al escalarse el ícono dentro del círculo. */}
              <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </button>
            <h1 className="mbl-case__title">{project.name}</h1>
            {/* Etiquetas (✳), igual que el panel derecho de desktop. */}
            <div className="mbl-case__tags">
              {project.panelTags.map((tag) => (
                <div className="mbl-case__line" key={tag}>
                  <p className="mbl-case__tag">✳ {tag}</p>
                </div>
              ))}
            </div>
            {/* Estado/rol/duración y CTA: en desktop van a la misma altura
                (meta a la izquierda, botón a la derecha); en mobile se agrupan
                en una fila al pie del panel. */}
            <div className="mbl-case__footer">
              <div className="mbl-case__meta-wrap">
                <div className="mbl-case__line">
                  <p className="mbl-case__meta mbl-case__meta--status">{project.status}</p>
                </div>
                <div className="mbl-case__line">
                  <p className="mbl-case__meta mbl-case__meta--role">{project.role}</p>
                </div>
                <div className="mbl-case__line">
                  <p className="mbl-case__meta mbl-case__meta--duration">{project.duration}</p>
                </div>
              </div>
              {(project.liveUrl || project.prototypeUrl) && (
                <a
                  href={project.liveUrl || project.prototypeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mbl-btn mbl-btn--case"
                >
                  <span className="mbl-btn__label">
                    {project.id === 'huella' ? 'Ver prototipo' : 'Ver la app en vivo'}
                  </span>
                  <span className="mbl-btn__circle" ref={caseCtaCircleRef}>
                    <BtnArrow />
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* Controles fijos que aparecen al scrollear el caso (ver
              `caseScrolled`): el CTA reducido a la bolita con la flecha, arriba
              a la izquierda, y el cerrar (misma X y círculo) arriba a la
              derecha. Ambos con relleno para que se lean sobre el contenido. */}
          <div className={`mbl-case__floats ${caseScrolled ? 'is-visible' : ''}`}>
            {(project.liveUrl || project.prototypeUrl) && (
              <a
                href={project.liveUrl || project.prototypeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mbl-case__float-btn mbl-case__float-cta"
                aria-label={project.id === 'huella' ? 'Ver prototipo' : 'Ver la app en vivo'}
                ref={floatCtaRef}
              >
                <BtnArrow />
              </a>
            )}
            <button
              className="mbl-case__float-btn mbl-case__float-close"
              onClick={closeCase}
              aria-label="Cerrar"
            >
              <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </button>
          </div>

          {/* Divider + contenido visual ABAJO: entran DESPUÉS del panel de info,
              con la cortina de izquierda a derecha (caseContentIn). */}
          <div className={`mbl-case__body ${caseContentIn ? 'mbl-case__body--in' : ''}`}>
            <div className="mbl-case__divider" />

            {/* Contenido visual ABAJO */}
            <div className="mbl-case__content">
              {/* Nombre del caso repetido al inicio del contenido, en su
                  tipografía original y color, igual que el panel izquierdo de
                  desktop (Satoshi/Beacon, Sansita/Theaveling, Poppins/Huella). */}
              <p className={`mbl-case__content-name mbl-case__content-name--${project.id}`}>
                {project.name}
              </p>
              {project.id === 'beacon' && <BeaconContent anchorRef={caseAnchorRef} onOpenCase={goToCase} />}
              {project.id === 'theaveling' && <TheavelingContent anchorRef={caseAnchorRef} />}
              {project.id === 'huella' && <HuellaContent huellaLogoFrame={huellaLogoFrame} anchorRef={caseAnchorRef} />}
            </div>
          </div>

          {/* Nav inferior (caso anterior / siguiente): entra junto con el
              contenido. Solo las flechas dentro de un círculo; el texto visible
              se quita y queda en aria-label para lectores de pantalla. */}
          <div className={`mbl-case__nav ${caseContentIn ? 'mbl-case__nav--in' : ''}`}>
            <button
              className="mbl-case__nav-btn"
              onClick={() => navigateCase(-1)}
              aria-label="Caso anterior"
            >
              <span className="mbl-case__nav-circle">
                <ArrowLeft size={16} strokeWidth={1.75} />
              </span>
            </button>
            <button
              className="mbl-case__nav-btn"
              onClick={() => navigateCase(1)}
              aria-label="Caso siguiente"
            >
              <span className="mbl-case__nav-circle">
                <ArrowRight size={16} strokeWidth={1.75} />
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* ============================================================
   BEACON — contenido del caso de estudio
   ============================================================ */
// Citas de las entrevistas de Beacon. Son los mismos dos grupos de tres citas
// que muestra el carrusel de desktop (Home.jsx, const `quotes`).
const BEACON_QUOTES = [
  [
    { text: '"Las herramientas que usamos no están optimizadas para que esa búsqueda se realice de una manera rápida."', name: 'Carlos', role: 'Channel Account Manager' },
    { text: '"Si hubiese una manera donde se nos notifique, por medio de las herramientas que usamos, que ya una venta está generando atribución, en lugar de nosotros tener que buscar, sería beneficioso."', name: 'Mariana', role: 'Digital Account Specialist' },
    { text: '"Si no se cierra en un marco de tiempo, ese dinero de la venta no nos atribuye a nosotros."', name: 'Laura', role: 'Channel Account Manager' },
  ],
  [
    { text: '"Lo mas frustrante es que el cliente o el partner no respondan seguido o no mantengan la conversación activa. Muchas oportunidades se caen por eso"', name: 'Andrés', role: 'Channel Account Manager' },
    { text: '"Si me ha pasado, no he podido reclamar lo de esa compra y queda cerrada como lost, pierdo esa opp, pierdo tambien para mis métricas. Por eso intento tener cuidado."', name: 'Diego', role: 'Channel Account Manager' },
    { text: '"Yo personalmente manejo partner grandes, muchas opps quedan perdidas porque no me da el tiempo de revisar cada una con un manager diferente, entonces podría reorganizar mejor"', name: 'Sofía', role: 'Channel Account Manager' },
  ],
]

// Benchmark competitivo del carrusel (mismos textos/íconos que desktop):
// para los slides 1-3, las tres columnas (✓ qué hace, ✔ para quién es bueno,
// ✖ qué no cubre) de Partnerstack, Crossbeam e Impartner.
const BEACON_BENCHMARK = [
  [
    { icon: '✓', text: 'Automatiza afiliados y pagos.' },
    { icon: '✔', text: 'Excelente para SaaS.' },
    { icon: '✖', text: 'El seguimiento operativo no es su prioridad.' },
  ],
  [
    { icon: '✓', text: 'Descubre oportunidades compartidas.' },
    { icon: '✔', text: 'Muy bueno para generar negocio.' },
    { icon: '✖', text: 'No dice qué pasó con un deal existente.' },
  ],
  [
    { icon: '✓', text: 'Gestiona programas de partners.' },
    { icon: '✔', text: 'Procesos corporativos.' },
    { icon: '✖', text: 'Depende de que todos alimenten el sistema.' },
  ],
]

// Info del último slide (video de Beacon): las tres cosas que el producto
// resuelve, igual que en desktop.
const BEACON_OUTCOMES = [
  'Ver qué oportunidades requieren atención.',
  'Saber cuándo actuar.',
  'Recuperar la visibilidad sin perseguir información.',
]

const BEACON_DECISION_SLIDES = [pipelineImg, notificacionesImg, pulsecheckImg]

function BeaconContent({ anchorRef, onOpenCase }) {
  // Carrusel de citas. En móvil NO auto-avanza: las 3 citas del grupo van
  // apiladas, así que el usuario pasa al otro grupo con las flechas ← →.
  const [quoteIndex, setQuoteIndex] = React.useState(0)
  const lastQuote = quoteIndex === BEACON_QUOTES.length - 1
  const [decisionGalleryOpen, setDecisionGalleryOpen] = React.useState(false)
  const [decisionSlideIndex, setDecisionSlideIndex] = React.useState(0)

  // En mobile la galería rota sola. Cualquier toque fuera del punto que la
  // abrió la cierra, sin bloquear el scroll ni los demás controles del caso.
  React.useEffect(() => {
    if (!decisionGalleryOpen) return undefined
    const timer = window.setInterval(() => {
      setDecisionSlideIndex((index) => (index + 1) % BEACON_DECISION_SLIDES.length)
    }, 2000)
    const dismissOutside = (event) => {
      if (event.target.closest?.('.mbl-beacon-decision-trigger')) return
      setDecisionGalleryOpen(false)
    }
    document.addEventListener('pointerdown', dismissOutside, true)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('pointerdown', dismissOutside, true)
    }
  }, [decisionGalleryOpen])
  // El check de "Eso fue lo primero que quedó claro." se dibuja cuando entra
  // en pantalla (misma animación que el desktop).
  const [checkRef, checkVisible] = useInView(0.5)
  // Carrusel de benchmark (réplica del de desktop): 5 slides que auto-avanzan
  // cada 2s al entrar en pantalla (4 veces, luego se detiene). Si el usuario
  // toca un punto, el auto-avance se corta y manda él.
  const [brandIndex, setBrandIndex] = React.useState(0)
  const [isBrandTransitioning, setIsBrandTransitioning] = React.useState(false)
  const brandTimerRef = React.useRef(null)
  const brandUserInteractedRef = React.useRef(false)
  const brandVideoRef = React.useRef(null)
  const [carouselRef, carouselInView] = useInView(0.3)
  React.useEffect(() => {
    if (!carouselInView) return
    let count = 0
    const timer = setInterval(() => {
      if (brandUserInteractedRef.current) {
        clearInterval(timer)
        return
      }
      count++
      setIsBrandTransitioning(true)
      setTimeout(() => {
        setBrandIndex((i) => (i + 1) % 5)
        setTimeout(() => setIsBrandTransitioning(false), 50)
      }, 300)
      if (count >= 4) clearInterval(timer)
    }, 2000)
    brandTimerRef.current = timer
    return () => clearInterval(timer)
  }, [carouselInView])
  // El video demo (5to slide) queda siempre montado; al volver a él se
  // reinicia para que arranque desde cero (igual que en desktop).
  React.useEffect(() => {
    if (brandIndex === 4 && brandVideoRef.current) {
      brandVideoRef.current.currentTime = 0
      brandVideoRef.current.play().catch(() => {})
    }
  }, [brandIndex])
  const selectBrand = (i) => {
    brandUserInteractedRef.current = true
    if (brandTimerRef.current) clearInterval(brandTimerRef.current)
    setIsBrandTransitioning(true)
    setTimeout(() => {
      setBrandIndex(i)
      setTimeout(() => setIsBrandTransitioning(false), 50)
    }, 300)
  }
  return (
    <>
      {/* Titular de apertura, igual que en desktop: "Sin ops en la oscuridad"
          con su puntito de luz mint. Va antes del intro. */}
      <p className="mbl-case__tagline">
        Sin ops en la oscuridad
        <span className="mbl-case__tagline-dot" />
      </p>
      {/* Contexto: el intro va con la flecha al lado, igual que en desktop
          (misma flecha, mismo giro y misma animación de rebote). El texto baja
          un punto de tamaño para que la flecha tenga sitio a su lado. */}
      <div className="mbl-intro-row">
        <h2 className="mbl-h2 mbl-h2--intro">Antes de enseñarte lo que hice... déjame mostrarte el mundo que tuve que entender.</h2>
        <ArrowDown className="mbl-intro-arrow" size={48} color="#B0FF92" strokeWidth={1.5} />
      </div>
      <p className="mbl-body">
        Beacon no nació porque alguien pidiera una herramienta. <span className="mbl-accent-green">Nació porque distintas personas describían el mismo problema desde perspectivas diferentes.</span>
      </p>
      <p className="mbl-body">
        Cada entrevista iluminó una pieza distinta. <span className="mbl-accent-green">Mi trabajo fue unirlas.</span>
      </p>

      <p className="mbl-body" style={{ marginTop: 24 }}>
        <span className="mbl-accent" style={{ color: '#F5F7F7' }}>C.A.M.</span> Un Channel Account Manager es el responsable de coordinar ventas a través de partners y distribuidores.
      </p>
      <p className="mbl-body" style={{ marginTop: 16 }}>
        Su trabajo no termina cuando entrega una oportunidad. En realidad, ahí empieza la parte más difícil: seguir siendo visible dentro del proceso.
      </p>

      {/* Diagrama del flujo (mismas piezas que desktop: íconos Lucide,
          flechas SVG y contenedor con borde + fondo translúcido). */}
      <div className="mbl-diagram">
        {[
          { label: 'Vendor', icon: <Building2 size={20} color="#7B58F8" strokeWidth={1.5} />, color: 'rgba(255,255,255,0.5)' },
          { label: 'Asesor', icon: <Phone size={20} color="#7B58F8" strokeWidth={1.5} />, color: 'rgba(255,255,255,0.5)' },
          { label: 'CAM', icon: <Settings2 size={20} color="#B0FF92" strokeWidth={1.5} />, color: '#B0FF92', highlight: true },
          { label: 'Partners', icon: <Handshake size={20} color="#7B58F8" strokeWidth={1.5} />, color: 'rgba(255,255,255,0.5)' },
          { label: 'Cliente', icon: <User size={20} color="#7B58F8" strokeWidth={1.5} />, color: 'rgba(255,255,255,0.5)' },
        ].map((item, i) => (
          <React.Fragment key={i}>
            <div className="mbl-diagram__node">
              {item.icon}
              <span className="mbl-diagram__node-label" style={{ fontWeight: item.highlight ? 700 : 300, color: item.color }}>{item.label}</span>
            </div>
            {i < 4 && (
              <svg width="18" height="7" viewBox="0 0 40 16" fill="none" style={{ marginTop: 7, flexShrink: 0 }}>
                <line x1="0" y1="8" x2="34" y2="8" stroke="#F5F7F7" strokeWidth="3" strokeLinecap="round" />
                <polyline points="28 3 34 8 28 13" stroke="#F5F7F7" strokeWidth="3" strokeLinecap="round" fill="none" />
              </svg>
            )}
          </React.Fragment>
        ))}
      </div>

      <h2 className="mbl-h2" style={{ marginTop: 32 }}>El punto ciego del pipeline.</h2>
      <p className="mbl-body">
        En ecosistemas de venta por canal B2B, una vez que una oportunidad pasa al partner, el CAM pierde visibilidad sobre su estado real.
      </p>
      <p className="mbl-body" style={{ color: '#B0FF92' }}>
        No sabe si la oportunidad sigue activa, si está bloqueada o si ya se cerró.
      </p>
      <p className="mbl-body">
        Para averiguarlo tiene que reconstruir manualmente la historia del deal entre CRMs, correos, dashboards y conversaciones.
      </p>
      <div className="mbl-stat-grid mbl-stat-grid--desk">
        {[
          { num: '15 min', label: 'Seguimiento manual por oportunidad, una vez por semana.', desc: 'Tiempo promedio que un CAM invierte cada semana verificando el estado de un solo deal entre diferentes herramientas.' },
          { num: '70–80', label: 'Oportunidades activas simultáneas.', desc: 'Un volumen que hace prácticamente imposible mantener el seguimiento de forma manual.' },
          { num: '2 meses', label: 'Ventana para registrar la atribución.', desc: 'Si una venta no se registra a tiempo, la comisión puede perderse aunque el trabajo comercial ya se haya realizado.' },
          { num: 'USD 400K', label: 'Valor de una sola oportunidad.', desc: 'Un deal puede representar cientos de miles de dólares y perderse simplemente por falta de visibilidad.' },
        ].map((item, i) => (
          <div className="mbl-stat-cell mbl-stat-cell--desk" key={i}>
            <p className="mbl-stat-cell__num">{item.num}</p>
            <p className="mbl-stat-cell__label mbl-stat-cell__label--lila">{item.label}</p>
            <p className="mbl-stat-cell__desc">{item.desc}</p>
          </div>
        ))}
      </div>

      <p className="mbl-body">
        Ellos ya sabían hacer seguimiento pero las herramientas los obligaban a ir a buscar lo que debería llegar solo.
      </p>
      <p className="mbl-body" style={{ color: '#B0FF92' }}>
        Los usuarios no querían más seguimiento, querían recuperar la visibilidad.
      </p>

      <img src={procesoBea1} alt="Proceso Beacon" className="mbl-img" ref={anchorRef} />

      {/* Investigación */}
      <h2 className="mbl-h2" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>Hablé con quienes viven este problema.</h2>
      <p className="mbl-body">
        No quería empezar dibujando pantallas.
      </p>
      <p className="mbl-body">
        Primero necesitaba entender si el problema era realmente tan grande como parecía.
      </p>

      {/* Bloque de citas (carrusel + flechas + comilla de cierre). El wrapper
          lleva el aire de arriba/abajo: con `display:flex` evitamos que los
          márgenes colapsen dentro de .mbl-case__content y se pierda el de abajo. */}
      <div className="mbl-quotes-block">
        {/* Carrusel: comillas gigantes en contorno verde, las tres citas del
            grupo y al final las flechas ← → para pasar de grupo. */}
        <div className="mbl-quote-carousel">
          {BEACON_QUOTES[quoteIndex].map((q, i) => (
            <div className="mbl-quote-carousel__item" key={i}>
              <p className="mbl-quote-carousel__text">
                {/* La comilla de apertura va flotada como primer carácter de la
                    primera línea de la primera cita, para que el texto la
                    envuelva desde arriba (no es un bloque aparte). */}
                {i === 0 && <span className="mbl-quote-mark mbl-quote-mark--open">❝</span>}
                {q.text}
                <span className="mbl-quote-carousel__dot" />
              </p>
              <span className="mbl-quote-carousel__attr">— {q.name} · {q.role}</span>
            </div>
          ))}
        </div>
        <div className="mbl-quote-nav">
          <button
            type="button"
            className="mbl-quote-nav__arrow"
            onClick={() => setQuoteIndex((i) => Math.max(0, i - 1))}
            disabled={quoteIndex === 0}
            aria-label="Citas anteriores"
          >
            <ArrowLeft size={26} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            className="mbl-quote-nav__arrow"
            onClick={() => setQuoteIndex((i) => Math.min(BEACON_QUOTES.length - 1, i + 1))}
            disabled={lastQuote}
            aria-label="Siguientes citas"
          >
            <ArrowRight size={26} strokeWidth={1.75} />
          </button>
        </div>
        <span className="mbl-quote-mark mbl-quote-mark--close">❞</span>
      </div>

      {/* CTA al contexto de investigación (Notion). Va justo debajo del bloque
          de citas -- igual que en desktop --, con el mismo botón del resto del
          sitio (píldora + círculo con flecha) y en el formato chico de los CTAs
          del caso (mbl-btn--case, el mismo que "Ver la app en vivo" del panel
          de info). Sobre el fondo oscuro del caso, currentColor lo deja con
          relleno transparente, contorno y texto claros. A pedido de Ana, este
          botón va al lado IZQUIERDO: se anula el margin-left: auto de
          mbl-btn--case (el CTA del panel sí queda a la derecha). */}
      <a
        href="https://app.notion.com/p/M-todos-de-investigaci-n-Beacon-3ecf6a9b190480ebbecac014f5587491?source=copy_link"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--case"
        style={{ marginLeft: 0 }}
      >
        <span className="mbl-btn__label">
          {/* El logo de Notion toma el mismo color de la letra del botón
              (currentColor) vía máscara, en vez de mostrarse con su color
              propio. */}
          <span
            className="mbl-btn__icon"
            aria-hidden="true"
            style={{ WebkitMaskImage: `url(${notionIcon})`, maskImage: `url(${notionIcon})` }}
          />
          Contexto de investigación
        </span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>

      {/* Primer cierre del bloque de entrevistas: mismo par de frases que
          desktop, con el check que se dibuja al entrar en pantalla (misma
          animación: opacidad + stroke-dashoffset). El disparador se mide sobre
          el propio párrafo para que arranque justo al llegar a esa parte (no al
          cargar la página). "claro." y el check van en un bloque indivisible
          (white-space: nowrap) para que el check no se desprenda nunca de la
          palabra, y se alinea con ella (vertical-align negativo) para que quede
          a su lado en vez de colgar por debajo del renglón. */}
      <p ref={checkRef} className="mbl-h2" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
        Eso fue lo primero que quedó{' '}
        <span style={{ whiteSpace: 'nowrap' }}>
          claro.
          <span style={{ opacity: checkVisible ? 1 : 0, transition: 'opacity 0.5s ease' }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#B0FF92" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', marginLeft: '6px', verticalAlign: '-0.45em' }}>
              <polyline
                points="4 12 9 17 20 6"
                strokeDasharray="35"
                strokeDashoffset={checkVisible ? '0' : '35'}
                style={{ transition: 'stroke-dashoffset 1s ease 0.2s' }}
              />
            </svg>
          </span>
        </span>
      </p>
      <p className="mbl-body">
        Lo siguiente era comprobar si el mercado ya había resuelto ese problema.
      </p>

      {/* Antesala de las tarjetas 01/02/03, igual que en desktop. */}
      <h2 className="mbl-h2">Lo que empezó a repetirse.</h2>

      <div className="mbl-learn-card" style={{ marginTop: 24 }}>
        <span className="mbl-learn-card__num">01</span>
        <p className="mbl-learn-card__body">
          El problema no era gestionar más oportunidades. Era saber cuáles necesitaban atención.
        </p>
      </div>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num">02</span>
        <p className="mbl-learn-card__body">
          El seguimiento dependía de buscar información en varias herramientas desconectadas.
        </p>
      </div>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num">03</span>
        <p className="mbl-learn-card__body">
          Cada minuto dedicado a verificar un deal era tiempo que dejaban de invertir en vender.
        </p>
      </div>

      {/* Cierre de lo que empezó a repetirse: mismos valores que el texto del
          intro (mbl-h2--intro: Satoshi 500, 20px, blanco al 50%). */}
      <p className="mbl-h2 mbl-h2--intro">Pensé que alguien ya habría resuelto esto.</p>
      {/* Mismo texto que desktop: la frase central va en verde acento. */}
      <p className="mbl-body" style={{ marginTop: 12 }}>
        Encontré herramientas muy buenas.
        <br />
        <span className="mbl-accent-green">Pero descubrí que todas estaban optimizadas para resolver problemas diferentes.</span>
        <br />
        Y ahí entendí cuál era realmente el espacio de Beacon.
      </p>

      {/* Benchmark competitivo animado: réplica del carrusel de desktop con
          toda la info (5 slides: Partnerstack, Crossbeam, Impartner, el mockup
          de Beacon y el video demo). Empieza a auto-avanzar al entrar en
          pantalla y se detiene si el usuario toca un punto. Cada slide trae
          debajo su bloque de info (las 3 columnas ✓/✔/✖ en los competidores,
          la pregunta central en el mockup, y los 3 resultados en el video). */}
      <div ref={carouselRef} className="mbl-brand">
        <div className="mbl-brand__dots">
          {[0, 1, 2, 3, 4].map((i) => (
            <button
              key={i}
              type="button"
              className={`mbl-brand__dot${brandIndex === i ? ' is-active' : ''}`}
              onClick={() => selectBrand(i)}
              aria-label={`Ir al slide ${i + 1}`}
              aria-current={brandIndex === i}
            />
          ))}
        </div>

        <div className="mbl-brand__stage">
          {[partnerstack, crossbeam, impartner, mockupBeacon, demoBeacon].map((src, i) =>
            i === 4 ? (
              <div
                key={i}
                className="mbl-brand__slide"
                style={{ opacity: brandIndex === i ? 1 : 0 }}
              >
                <div className="mbl-brand__video-frame">
                  <div className="mbl-brand__video-bar">
                    <span style={{ background: '#FF5F57' }} />
                    <span style={{ background: '#FFBD2E' }} />
                    <span style={{ background: '#28C840' }} />
                  </div>
                  <video ref={brandVideoRef} autoPlay loop muted playsInline>
                    <source src={demoBeacon} type="video/mp4" />
                  </video>
                </div>
              </div>
            ) : (
              <img
                key={i}
                src={src}
                alt=""
                className="mbl-brand__img"
                style={{
                  opacity: brandIndex === i ? (isBrandTransitioning ? 0.3 : 1) : 0,
                  filter: isBrandTransitioning ? 'blur(4px) brightness(0.8)' : 'none',
                  transform: isBrandTransitioning ? 'translateX(20px)' : 'translateX(0)',
                }}
              />
            )
          )}
        </div>

        <div
          className="mbl-brand__info"
          style={{
            // Slides de benchmark (1-3): se baja apenas el texto, un mínimo,
            // para que no quede tan pegado a la imagen.
            // Slide del video (índice 4): el marco llena todo el stage y
            // el pie queda montado encima; se baja apenas para que respire.
            marginTop: brandIndex < 3 ? '-2px' : brandIndex === 4 ? '6px' : undefined,
            transform: isBrandTransitioning ? 'translateX(-20px)' : 'translateX(0)',
            opacity: isBrandTransitioning ? 0 : 1,
          }}
        >
          {brandIndex < 3 && BEACON_BENCHMARK[brandIndex].map((col, i) => (
            <div key={i} className="mbl-brand__row">
              <span className="mbl-brand__icon" style={{ color: col.icon === '✖' ? '#FF6B35' : '#B0FF92' }}>{col.icon}</span>
              <p className="mbl-brand__row-text">{col.text}</p>
            </div>
          ))}
          {brandIndex === 3 && (
            <p className="mbl-brand__note">
              Beacon fue diseñado alrededor de una única pregunta.{' '}
              <span className="mbl-accent-green">¿Qué necesita saber el CAM ahora mismo para tomar la siguiente decisión?</span>
            </p>
          )}
          {brandIndex === 4 && BEACON_OUTCOMES.map((text, i) => (
            <div key={i} className="mbl-brand__row">
              <span className="mbl-brand__icon" style={{ color: '#B0FF92' }}>✓</span>
              <p className="mbl-brand__row-text">{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Botón Notion con el análisis competitivo (Partnerstack/Crossbeam/
          Impartner, los mismos competidores del carrusel de arriba). Igual que
          en desktop, va debajo del carrusel; mismo botón que "Contexto de
          investigación" y al lado izquierdo. */}
      <a
        href="https://app.notion.com/p/An-lisis-competitivo-3edf6a9b190480918c4ac1b75e33ce8f?source=copy_link"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--case"
        style={{ marginLeft: 0, marginTop: '28px' }}
      >
        <span className="mbl-btn__label">
          <span
            className="mbl-btn__icon"
            aria-hidden="true"
            style={{ WebkitMaskImage: `url(${notionIcon})`, maskImage: `url(${notionIcon})` }}
          />
          Análisis competitivo
        </span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>

      {/* Bajada de Discovery (mismo texto que desktop). Mismos valores que el
          intro del caso: mbl-h2 mbl-h2--intro (Satoshi, 20px, blanco al 50%). */}
      <h2 className="mbl-h2 mbl-h2--intro">
        Antes de diseñar, validé la oportunidad utilizando un framework de Discovery para asegurarme de que el producto respondía a un problema real.
      </h2>

      {/* Seis preguntas que guiaron la definición del producto */}
      <h2 className="mbl-h2">Seis preguntas que guiaron la definición del producto.</h2>
      <div className="mbl-steps">
        {['¿Qué problema resuelve?', '¿Quién lo tiene?', '¿Cómo lo resuelven hoy?', '¿Qué existe?', '¿Qué oportunidad hay?', '¿Qué evidencia tengo?'].map((q, i) => (
          <div key={i} className="mbl-step">
            <span className="mbl-step__num">{String(i + 1).padStart(2, '0')}</span>
            <span className="mbl-step__text">{q}</span>
          </div>
        ))}
      </div>
      <p className="mbl-body">
        Respondiendo a estas preguntas escribí la PRD y prioricé el MVP utilizando MoSCoW. La prioridad ya no era construir mucho. Era construir únicamente lo que eliminaba el problema principal.
      </p>
      <p className="mbl-body" style={{ color: '#B0FF92' }}>
        Ya sabía qué problema resolver. Ahora tenía que decidir cómo hacerlo.
      </p>

      {/* Decisiones de producto */}
      <h2 className="mbl-h2">Decisiones que hicieron Beacon</h2>
      <p className="mbl-body" style={{ color: '#B0FF92' }}>
        La primera decisión fue dejar de pensar en listas.
      </p>
      <div className="mbl-beacon-decision-cue">
        <img className="mbl-beacon-decision-hand" src={beaconHand} alt="" />
        <button
          type="button"
          className="mbl-beacon-decision-trigger"
          aria-label="Mostrar las primeras pantallas de Beacon"
          aria-expanded={decisionGalleryOpen}
          onClick={() => {
            setDecisionSlideIndex(0)
            setDecisionGalleryOpen(true)
          }}
        >
          <span className="mbl-beacon-decision-dot" />
        </button>
      </div>
      {decisionGalleryOpen && createPortal(
        <div
          className="mbl-beacon-gallery"
          role="figure"
          aria-label="Primeras pantallas de Beacon, cuando el producto todavía se llamaba Orbit"
        >
          <div className="mbl-beacon-gallery__frame">
            {BEACON_DECISION_SLIDES.map((src, index) => (
              <div
                key={src}
                className={`mbl-beacon-gallery__slide ${decisionSlideIndex === index ? 'is-active' : ''}`}
              >
                <img src={src} alt="" />
              </div>
            ))}
            <p className="mbl-beacon-gallery__caption">
              Así se veía el producto en sus primeras pantallas — todavía bajo el nombre Orbit, cuando la idea era que orbitara alrededor de todo el ecosistema de venta por canal (CAM, agente y partner).
            </p>
          </div>
        </div>,
        document.body
      )}
      <p className="mbl-body">
        Cuando generé las primeras pantallas con IA obtuve un dashboard bastante genérico. Las oportunidades seguían apareciendo en una lista con etiquetas de estado. Era una interfaz correcta, pero no resolvía el problema que acababa de descubrir durante las entrevistas.
      </p>
      <p className="mbl-body">
        El CAM no necesitaba leer ochenta oportunidades una por una.
      </p>
      <p className="mbl-body">
        Necesitaba entender el estado de su pipeline con un solo vistazo.
      </p>
      <p className="mbl-body">
        <span className="mbl-accent-green">Ahí apareció el Kanban.</span>
      </p>
      <p className="mbl-body">
        En ese momento entendí que las columnas no debían representar etapas comerciales, sino el nivel de atención que requería cada oportunidad.
      </p>
      <div className="mbl-body-divider" />
      <p className="mbl-body" style={{ color: '#B0FF92' }}>
        Si el sistema podía preguntar, el CAM no debía hacerlo.
      </p>
      <p className="mbl-body">
        Durante las entrevistas apareció una frase varias veces.
      </p>
      <p className="mbl-body">
        <span className="mbl-accent-green">"</span>Si hubiese una manera donde se nos notifique...<span className="mbl-accent-green">"</span>
      </p>
      <p className="mbl-body">
        Ese comentario terminó convirtiéndose en la funcionalidad principal de Beacon.
      </p>
      <p className="mbl-body" style={{ color: '#B0FF92', marginTop: 28 }}>
        Así nació el Pulse Check.
      </p>
      <p className="mbl-body">
        En lugar de obligar al CAM a perseguir al partner, Beacon invierte el flujo: el sistema pregunta y la respuesta vuelve automáticamente al pipeline.
      </p>

      <p className="mbl-body" style={{ color: '#B0FF92' }}>
        Reducir fricción también era una decisión de producto.
      </p>
      <div className="mbl-body-divider" />
      <p className="mbl-body">
        En un principio pensé en construir un portal para partners.<br />
        Lo descarté rápidamente.
      </p>
      <p className="mbl-body">
        Pedirle al partner que aprendiera otra herramienta añadía exactamente la fricción que quería eliminar.
      </p>
      <p className="mbl-body">
        Por eso el partner responde desde un email, sin registrarse y sin crear una cuenta.
      </p>
      <div className="mbl-pulse-row">
        <p className="mbl-body" style={{ marginBottom: 0 }}>
          <span style={{ color: '#F5F7F7', fontWeight: 400 }}>Tres opciones.<br />Un clic.<br />Nada más.</span>
        </p>
        <MobilePulseButtons />
      </div>

      {/* Diseño */}
      <h2 className="mbl-h2">Diseñando Beacon</h2>
      <p className="mbl-body">
        <span className="mbl-accent-green">La IA no diseñó Beacon. Aceleró su construcción.</span>
      </p>
      <p className="mbl-body">
        Utilicé Claude Code para transformar decisiones de producto en interfaces funcionales.
        <span style={{ display: 'block', marginTop: 16 }}>Las primeras propuestas fueron genéricas.</span>
        <span style={{ display: 'block' }}>A partir de ahí fui iterando cada pantalla hasta que el producto reflejara el comportamiento que había identificado durante la investigación.</span>
      </p>
      <p className="mbl-body" style={{ color: '#B0FF92' }}>
        La IA ejecutó.<br />Las decisiones fueron a partir del discovery.
      </p>

      {/* Diagrama del flujo (en desktop es vertical a la derecha; aquí horizontal con animación) */}
      <MobileDiscoveryFlow />

      {/* Bloque "El color también tenía una función." — copiado de desktop:
          todo en blanco (#F5F7F7) salvo "Rojo. Amarillo. Verde." en gris. */}
      <div className="mbl-body-divider" />
      <p className="mbl-body" style={{ marginTop: 24, color: '#F5F7F7' }}>
        El color también tenía una función.<br /><br />
        Al principio utilicé un semáforo tradicional.<br />
        <span style={{ color: 'rgba(255,255,255,0.5)' }}>Rojo.</span>{' '}
        <span style={{ color: 'rgba(255,255,255,0.5)' }}>Amarillo.</span>{' '}
        <span style={{ color: 'rgba(255,255,255,0.5)' }}>Verde.</span><br /><br />
        Pronto entendí que el rojo transmitía urgencia permanente en un producto que debía generar claridad.<br /><br />
        Rediseñé completamente la paleta.<br /><br />
        El verde comunica estabilidad.<br />
        El morado representa espera.<br />
        El azul confirma.<br />
        El naranja indica que una oportunidad necesita atención, sin transmitir fracaso.
      </p>
      <MobileColorCards />
      <div className="mbl-body-divider" />

      <p className="mbl-body" style={{ marginTop: 24, color: '#B0FF92' }}>
        El MVP estuvo listo cuando...
      </p>
      <p className="mbl-body">
        No cuando todas las funcionalidades existían. Sino cuando la promesa del producto ya podía cumplirse.
      </p>
      <div className="mbl-steps">
        {['Nueva oportunidad', 'Pulse Check', 'Respuesta', 'Pipeline actualizado', 'Notificación', 'Visibilidad recuperada'].map((item, i) => (
          <div key={i} className="mbl-step">
            <span className="mbl-step__num">{String(i + 1).padStart(2, '0')}</span>
            <span className="mbl-step__text">{item}</span>
          </div>
        ))}
      </div>
      <p className="mbl-body">
        Cuando ese flujo funcionó de principio a fin, Beacon estaba listo para empezar.
      </p>

      {/* IA aplicada */}
      <h2 className="mbl-h2">Flujo de trabajo con IA</h2>
      <p className="mbl-body">
        Integré herramientas de IA en todo el proceso, desde la investigación hasta el desarrollo, para acelerar la ejecución, optimizar decisiones e iterar con mayor autonomía.<br /><span className="mbl-accent-green">Menos tiempo entre la idea y la solución, más capacidad para construir y entregar.</span>
      </p>
      <div className="mbl-tool-grid">
        {[
          { label: 'Descubrimiento', tools: [{ name: 'NotebookLM', icon: iconNotebooklm }, { name: 'Claude', icon: iconClaude }] },
          { label: 'Investigación', tools: [{ name: 'Tally', icon: iconTally }, { name: 'Granola', icon: iconGranola }, { name: 'ChatGPT', icon: iconChatgpt }] },
          { label: 'Definición', tools: [{ name: 'Claude', icon: iconClaude }, { name: 'ChatGPT', icon: iconChatgpt }, { name: 'Notion', icon: notionIcon }] },
          { label: 'Diseño', tools: [{ name: 'Claude', icon: iconClaude }, { name: 'Lovable', icon: iconLovable }] },
          { label: 'Desarrollo', tools: [{ name: 'Claude', icon: iconClaude }, { name: 'Claude Code', icon: iconClaudeCode }, { name: 'GitHub', icon: iconGithub }] },
          { label: 'Lanzamiento', tools: [{ name: 'Vercel', icon: iconVercel }, { name: 'GitHub', icon: iconGithub }] }
        ].map((cell, i) => (
          <div key={i} className="mbl-tool-cell">
            <span className="mbl-tool-cell__label">{cell.label}</span>
            <div className="mbl-tool-cell__icons">
              {cell.tools.map((tool, j) => (
                <div key={j} className="mbl-tool-cell__tool">
                  <span className="mbl-tool-cell__tool-name">{tool.name}</span>
                  <img src={tool.icon} alt="" className="mbl-tool-cell__icon" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Impacto — mismo estilo que desktop: 2x2 abierto, num verde, label lila, desc gris */}
      <h2 className="mbl-h2">¿Qué cambia con Beacon?</h2>
      <div className="mbl-stat-grid mbl-stat-grid--desk">
        <div className="mbl-stat-cell mbl-stat-cell--desk">
          <span className="mbl-stat-cell__num">13.3 h</span>
          <span className="mbl-stat-cell__label mbl-stat-cell__label--lila">Recuperadas al mes por CAM.</span>
          <span className="mbl-stat-cell__desc">Casi 2 días laborales completos, al automatizar el seguimiento y centralizar la visibilidad del pipeline.</span>
        </div>
        <div className="mbl-stat-cell mbl-stat-cell--desk">
          <span className="mbl-stat-cell__num">1 clic</span>
          <span className="mbl-stat-cell__label mbl-stat-cell__label--lila">Para conocer el estado de un deal.</span>
          <span className="mbl-stat-cell__desc">En lugar de revisar múltiples herramientas y conversaciones.</span>
        </div>
        <div className="mbl-stat-cell mbl-stat-cell--desk">
          <span className="mbl-stat-cell__num">0 cuentas</span>
          <span className="mbl-stat-cell__label mbl-stat-cell__label--lila">Que el partner necesita crear.</span>
          <span className="mbl-stat-cell__desc">Toda la interacción ocurre desde un email, reduciendo la fricción de adopción.</span>
        </div>
        <div className="mbl-stat-cell mbl-stat-cell--desk">
          <span className="mbl-stat-cell__num">100 %</span>
          <span className="mbl-stat-cell__label mbl-stat-cell__label--lila">De Pulse Checks contextualizados con IA.</span>
          <span className="mbl-stat-cell__desc">Cada mensaje se adapta automáticamente al estado de la oportunidad.</span>
        </div>
      </div>
      <p className="mbl-body">
        Beacon no busca vender más.<br /><span className="mbl-accent-green">Busca devolver el tiempo y la visibilidad que permiten vender mejor.</span>
      </p>

      {/* Beacon me enseñó... — mismo estilo del desktop (título grande gris), adaptado a mobile */}
      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300, fontSize: 22, color: 'rgba(255,255,255,0.5)', marginTop: 32, lineHeight: 1.2 }}>
        Beacon me enseñó que un buen producto no nace<br />de tener más funcionalidades.
      </p>
      <p className="mbl-body" style={{ marginTop: 16, color: 'rgba(255,255,255,0.5)' }}>
        Nace de eliminar las fricciones correctas.
      </p>
      <p className="mbl-body" style={{ marginTop: 12, color: '#B0FF92' }}>
        El diseño puede generar valor real en problemas de negocio que no son obvios ni atractivos.
      </p>

      {/* Aprendizajes */}
      <h2 className="mbl-h2">Aprendizajes</h2>
      <div className="mbl-learn-card" style={{ marginTop: 24 }}>
        <span className="mbl-learn-card__num">01</span>
        <p className="mbl-learn-card__title">El valor no siempre está en los problemas más visibles.</p>
        <p className="mbl-learn-card__body">
          Diseñar también es encontrar oportunidades en problemas que, a primera vista, no parecen atractivos. Cuando entiendes cómo funciona realmente una industria, aparecen fricciones que tienen un impacto real en el negocio.
        </p>
      </div>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num">02</span>
        <p className="mbl-learn-card__title">Investigar antes de construir cambia lo que la IA produce.</p>
        <p className="mbl-learn-card__body">
          La IA podía generar una interfaz rápidamente, pero las primeras propuestas eran genéricas. El discovery fue lo que permitió convertirla en una herramienta diseñada alrededor de un problema específico.
        </p>
      </div>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num">03</span>
        <p className="mbl-learn-card__title">La IA acelera la ejecución. El criterio sigue siendo humano.</p>
        <p className="mbl-learn-card__body">
          La IA me permitió pasar de decisiones de producto a un producto funcional mucho más rápido. Pero decidir qué construir, qué descartar y qué debía esperar siguió dependiendo del criterio detrás del producto.
        </p>
      </div>

      <p className="mbl-body" style={{ color: 'rgba(255,255,255,0.8)', marginTop: 32 }}>
        ¿Quieres ver el proceso completo? Documenté cada decisión, paso a paso.
      </p>
      <a
        href="https://app.notion.com/p/Beacon-3ecf6a9b19048045bb43c323de1c0cef?source=copy_link"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--case"
        style={{ marginLeft: 0, marginTop: 20 }}
      >
        <span className="mbl-btn__label">
          <span
            className="mbl-btn__icon"
            aria-hidden="true"
            style={{ WebkitMaskImage: `url(${notionIcon})`, maskImage: `url(${notionIcon})` }}
          />
          Documentación
        </span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>

      <p className="mbl-body" style={{ color: '#F5F7F7', marginTop: 80, textAlign: 'center', fontSize: 28, fontWeight: 300, lineHeight: 1.3 }}>
        Hay más por acá.
      </p>
      <p className="mbl-body" style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', marginTop: 8 }}>
        Mismo enfoque, otro contexto, otras decisiones.
      </p>

      <div className="mbl-mini-cards">
        <div className="mbl-mini-card" onClick={() => onOpenCase('theaveling')}>
          <img src={cardTheavelingMini} alt="Theaveling" className="mbl-mini-card__img" />
          <div className="mbl-mini-card__body">
            <p className="mbl-mini-card__tags">Investigación UX ✳ Diseño de Interfaz ✳ Prototipado ✳ Testing</p>
            <p className="mbl-mini-card__name">Theaveling</p>
            <div className="mbl-mini-card__cta">
              <span>Ver caso de estudio</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ display: 'block', flexShrink: 0 }}>
                <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="rgba(26,26,26,0.6)" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        <div className="mbl-mini-card" onClick={() => onOpenCase('huella')}>
          <img src="/huella%20card.png" alt="Huella" className="mbl-mini-card__img mbl-mini-card__img--huella" />
          <div className="mbl-mini-card__body mbl-mini-card__body--huella">
            <p className="mbl-mini-card__tags">Investigación UX ✳ Estrategia de Producto ✳ Diseño de Interfaz ✳ Colaboración con desarrollo</p>
            <p className="mbl-mini-card__name">Una experiencia de diseño construida junto a desarrolladores</p>
            <div className="mbl-mini-card__cta">
              <span>Ver bitácora</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ display: 'block', flexShrink: 0 }}>
                <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="rgba(26,26,26,0.6)" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/* ============================================================
   THEAVELING — contenido del caso de estudio
   ============================================================ */
function TheavelingContent({ anchorRef }) {
  return (
    <>
      {/* Origen */}
      <h2 className="mbl-h2">Descubre la escena artística alternativa de una ciudad.</h2>
      <p className="mbl-body">
        Viví la diferencia entre conocer una ciudad y conocer su escena.
      </p>
      <p className="mbl-body">
        <span className="mbl-accent">Theaveling empezó con una experiencia personal que abrió una pregunta.</span>
      </p>
      <p className="mbl-body">
        Cuando viajé a Buenos Aires, empecé conociendo las experiencias artísticas de los circuitos más visibles. Mi deseo era descubrir algo diferente a lo que encontraba en Avenida Corrientes, el gran corredor teatral de Buenos Aires. Había una oferta enorme, <span className="mbl-accent-teal">pero no necesariamente el tipo de experiencia artística que llamaba mi atención.</span>
      </p>
      <p className="mbl-body">
        Cuando me quedé a vivir, fui conociendo la ciudad y también a personas que me llevaron a espacios independientes, <span className="mbl-accent">teatro, danza, performance, música y otras propuestas culturales</span> <span className="mbl-accent-teal">que no habían aparecido en mis primeras búsquedas.</span>
      </p>
      <p className="mbl-body" style={{ color: '#F5F2EE', fontWeight: 500 }}>
        ¿Qué hace difícil descubrir una experiencia artístico-cultural relevante cuando quieres encontrar algo diferente?
      </p>

      {/* Investigación */}
      <h2 className="mbl-h2" ref={anchorRef}>Lo que encontré</h2>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        La escena estaba ahí. Lo difícil era saber por dónde empezar a descubrirla.
      </p>
      <p className="mbl-body">
        Hablé con personas interesadas en descubrir experiencias escénicas y culturales, que buscaban propuestas nuevas, diferentes o menos conocidas.
      </p>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        Quería entender qué hacían cuando no sabían dónde mirar.
      </p>
      <p className="mbl-body">
        Algunas exploraban por su cuenta, otras seguían recomendaciones o recurrían a personas dentro de la escena, y otras recorrían distintas fuentes online hasta encontrar algo que realmente les interesara.
      </p>

      <div className="mbl-learn-card" style={{ marginTop: 24 }}>
        <span className="mbl-learn-card__num mbl-learn-card__num--thea">01</span>
        <p className="mbl-learn-card__body">La información está fragmentada en múltiples fuentes.</p>
      </div>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num mbl-learn-card__num--thea">02</span>
        <p className="mbl-learn-card__body">El conocimiento local es clave para encontrar experiencias relevantes.</p>
      </div>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num mbl-learn-card__num--thea">03</span>
        <p className="mbl-learn-card__body">El tiempo disponible para descubrir es limitado.</p>
      </div>

      {/* Decisiones de producto */}
      <h2 className="mbl-h2">De encontrar experiencias a diseñar el descubrimiento</h2>
      <p className="mbl-body">
        El flujo pasó de ser una simple búsqueda a un proceso de descubrimiento guiado: <span className="mbl-accent-teal">Recopilar → Curar → Descubrir → Reservar</span>.
      </p>

      <p className="mbl-body" style={{ marginTop: 24 }}>
        <span className="mbl-accent-teal">Curar también es dar contexto.</span>
      </p>
      <p className="mbl-body">
        No se trataba solo de listar experiencias, sino de dar contexto para que cada una fuera entendible y relevante.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
        <img src={cardCuradoTheaveling} alt="Curado por Theaveling" className="mbl-img" style={{ margin: 0, maxWidth: 200 }} />
        <img src={cardMasReservados} alt="Más reservados" className="mbl-img" style={{ margin: 0, maxWidth: 180 }} />
        <img src={cardMasDescubrimientos} alt="Descubrimientos" className="mbl-img" style={{ margin: 0, maxWidth: 180 }} />
      </div>

      <p className="mbl-img-caption">Cards de curaduría: cada una muestra una experiencia con contexto.</p>

      {/* Mockup de scroll */}
      <div style={{ position: 'relative', marginTop: 32, borderRadius: 12, overflow: 'hidden' }}>
        <img src={theaIphoneBezel} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none', zIndex: 2, opacity: 0.3 }} />
        <img src={theaChorusLineScroll} alt="Scroll de Theaveling" className="mbl-img" style={{ margin: 0 }} />
      </div>
      <p className="mbl-img-caption">Detalle de experiencia "A Chorus Line" — scroll real de la app.</p>

      {/* Diseño */}
      <h2 className="mbl-h2">Diseño</h2>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        Una identidad que deja espacio para descubrir.
      </p>
      <p className="mbl-body">
        Theaveling necesitaba una identidad capaz de transmitir su sensibilidad artística sin convertir la interfaz en una publicación editorial ni en un catálogo turístico convencional.
      </p>
      <p className="mbl-body">
        La propuesta combina una personalidad visual reconocible con una interfaz clara y funcional. <span className="mbl-accent-teal">El objetivo era dar protagonismo a las experiencias, facilitar la lectura de la información y mantener una identidad coherente a lo largo de todo el recorrido.</span>
      </p>

      {/* Color system */}
      <p className="mbl-body" style={{ marginTop: 24, color: '#F5F7F7' }}>Paleta de color</p>
      {[
        { name: 'Thea Deep', hex: '#011414', color: 'rgb(1, 20, 20)' },
        { name: 'Thea Red', hex: '#F31006', color: '#F31006' },
        { name: 'Thea Green', hex: '#2ECCA6', color: '#2ECCA6' },
        { name: 'Off-White', hex: '#FBFBFB', color: '#FBFBFB' },
        { name: 'Thea Mint', hex: '#B8F5E3', color: '#B8F5E3' },
      ].map((c, i) => (
        <div key={i} className="mbl-color-swatch">
          <div className="mbl-color-swatch__box" style={{ background: c.color }} />
          <div className="mbl-color-swatch__info">
            <span className="mbl-color-swatch__name">{c.name}</span>
            <span className="mbl-color-swatch__hex">{c.hex}</span>
          </div>
        </div>
      ))}

      {/* Typography */}
      <p className="mbl-body" style={{ marginTop: 24, color: '#F5F7F7' }}>Tipografía</p>
      <p className="mbl-body">
        Archivo para titulares (personalidad editorial) e Instrument Sans para texto (legibilidad y claridad).
      </p>

      {/* Spacing */}
      <p className="mbl-body" style={{ marginTop: 24, color: '#F5F7F7' }}>Spacing & Grid</p>
      <img src={theaSpacingAnnotated} alt="Spacing grid" className="mbl-img" />

      {/* Moodbar */}
      <p className="mbl-body" style={{ marginTop: 24, color: '#F5F7F7' }}>Moodboard visual</p>
      <img src={theavelingWordmark} alt="Theaveling wordmark" className="mbl-img" style={{ maxWidth: 220, marginBottom: 12 }} />
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 8 }}>
        {[moodbar01, moodbar02, moodbar03, moodbar04, moodbar05].map((m, i) => (
          <img key={i} src={m} alt={`Mood ${i + 1}`} style={{ width: 140, height: 180, objectFit: 'cover', borderRadius: 10, flexShrink: 0 }} />
        ))}
      </div>

      {/* Testing */}
      <h2 className="mbl-h2">Poner a prueba el recorrido</h2>
      <p className="mbl-body">
        5 participantes probaron el recorrido de descubrimiento. Las pruebas confirmaron que la curaduría y el contexto eran clave para que las personas entendieran el valor de cada experiencia.
      </p>

      <div className="mbl-quote">
        <p className="mbl-quote__text">
          "Me gustó que cada experiencia tuviera contexto. No era solo un nombre y una foto, entendía por qué podía interesarme."
        </p>
        <div className="mbl-quote__attr">
          <img src={mariaJosePhoto} alt="" className="mbl-quote__avatar" />
          <span className="mbl-quote__name">María José · Participante</span>
        </div>
      </div>

      <div className="mbl-quote">
        <p className="mbl-quote__text">
          "La navegación era clara. Sabía en todo momento dónde estaba y cómo volver."
        </p>
        <div className="mbl-quote__attr">
          <img src={juanSebastianPhoto} alt="" className="mbl-quote__avatar" />
          <span className="mbl-quote__name">Juan Sebastián · Participante</span>
        </div>
      </div>

      <div className="mbl-quote">
        <p className="mbl-quote__text">
          "Encontré cosas que no habría encontrado buscando por mi cuenta."
        </p>
        <div className="mbl-quote__attr">
          <img src={mariaSofiaPhoto} alt="" className="mbl-quote__avatar" />
          <span className="mbl-quote__name">María Sofía · Participante</span>
        </div>
      </div>

      {/* Aprendizajes */}
      <h2 className="mbl-h2">Aprendizajes</h2>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num mbl-learn-card__num--thea">01</span>
        <p className="mbl-learn-card__title">Descubrir no es buscar.</p>
        <p className="mbl-learn-card__body">
          El diseño del descubrimiento requiere curaduría y contexto, no solo un buscador. Las personas necesitan entender por qué algo puede interesarles.
        </p>
      </div>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num mbl-learn-card__num--thea">02</span>
        <p className="mbl-learn-card__title">El conocimiento local es insustituible.</p>
        <p className="mbl-learn-card__body">
          La escena cultural se transmite a través de personas. La tecnología debe amplificar ese conocimiento, no reemplazarlo.
        </p>
      </div>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num mbl-learn-card__num--thea">03</span>
        <p className="mbl-learn-card__title">La identidad debe servir al contenido.</p>
        <p className="mbl-learn-card__body">
          Una interfaz con personalidad artística no debe competir con las experiencias que muestra. El diseño debe dejar espacio para descubrir.
        </p>
      </div>

      <p className="mbl-body" style={{ color: '#FFFFFF', marginTop: 32 }}>
        Hay más por acá.
      </p>
    </>
  )
}

/* ============================================================
   HUELLA — contenido del caso de estudio
   ============================================================ */
function HuellaContent({ huellaLogoFrame, anchorRef }) {
  const huellaLogoFrames = [huellaLogo1, huellaLogo2, huellaLogo3, huellaLogo4, huellaLogo5]
  return (
    <>
      <p className="mbl-body mbl-body--huella mbl-huella-sub">
        Retrospectiva del proceso de construcción: cómo una idea de producto fue tomando forma, encontrándose con decisiones, posibilidades y limitaciones reales.
      </p>

      {/* 00. Antes de empezar */}
      <h2 className="mbl-huella-section-label">00. Antes de empezar</h2>
      <p className="mbl-body mbl-body--huella">
        <span className="mbl-huella-accent">Había una idea, una intención y muchas posibilidades sobre la mesa.</span>
      </p>
      <p className="mbl-body mbl-body--huella">
        La idea era facilitar el encuentro de personas con animales perdidos o en adopción. Un problema que ya existía en redes sociales, pero que carecía de una estructura dedicada.
      </p>

      {/* 00.1 Huella en imágenes */}
      <h2 className="mbl-huella-section-label">00.1. Huella, en imágenes</h2>
      <p className="mbl-body mbl-body--huella">
        Construcción del isotipo y vistas de la app.
      </p>

      {/* Logo animado (5 frames) */}
      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
        <img
          src={huellaLogoFrames[huellaLogoFrame]}
          alt="Construcción del logo de Huella"
          style={{ width: 180, height: 'auto' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16 }}>
        <img src={huellaScreenHome} alt="Home Huella" className="mbl-img" style={{ margin: 0 }} />
        <img src={huellaScreenNotificaciones} alt="Notificaciones" className="mbl-img" style={{ margin: 0 }} />
      </div>
      <img src={huellaScreenReporteFotos} alt="Reporte de fotos" className="mbl-img" />

      {/* Color */}
      <p className="mbl-body mbl-body--huella" style={{ color: '#8E8E93', fontWeight: 500 }}>Paleta</p>
      {[
        { name: 'Huella Blue', hex: '#2B8095' },
        { name: 'Background', hex: '#F1F1F1' },
        { name: 'Text', hex: '#1D1B20' },
      ].map((c, i) => (
        <div key={i} className="mbl-color-swatch">
          <div className="mbl-color-swatch__box" style={{ background: c.hex }} />
          <div className="mbl-color-swatch__info">
            <span className="mbl-color-swatch__name" style={{ color: '#1D1B20' }}>{c.name}</span>
            <span className="mbl-color-swatch__hex">{c.hex}</span>
          </div>
        </div>
      ))}

      {/* Contraste */}
      <p className="mbl-body mbl-body--huella" style={{ marginTop: 24 }}>
        Accesibilidad: comparación de contraste antes y después.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <img src={huellaContrasteAntes} alt="Contraste antes" className="mbl-img" style={{ margin: 0 }} />
          <p className="mbl-img-caption" style={{ color: 'rgba(29,27,32,0.5)' }}>Antes</p>
        </div>
        <div>
          <img src={huellaContrasteAhora} alt="Contraste ahora" className="mbl-img" style={{ margin: 0 }} />
          <p className="mbl-img-caption" style={{ color: 'rgba(29,27,32,0.5)' }}>Ahora</p>
        </div>
      </div>

      {/* Comentarios */}
      <div className="mbl-quote" style={{ borderColor: 'rgba(29,27,32,0.12)' }}>
        <p className="mbl-quote__text" style={{ color: 'rgba(29,27,32,0.85)' }}>
          "Diseñar en conjunto también implica decidir qué vale la pena construir."
        </p>
        <div className="mbl-quote__attr">
          <img src={huellaAnaAvatar} alt="" className="mbl-quote__avatar" />
          <span className="mbl-quote__name" style={{ color: 'rgba(29,27,32,0.5)' }}>Ana · Bitácora</span>
        </div>
      </div>

      {/* 01. Primeras preguntas de alcance */}
      <h2 className="mbl-huella-section-label" ref={anchorRef}>01. Primeras preguntas de alcance</h2>
      <p className="mbl-body mbl-body--huella">
        ¿Por qué tendría sentido si ya existen redes sociales? ¿Dónde estaba la oportunidad?
      </p>

      {/* 02. Investigación y definición */}
      <h2 className="mbl-huella-section-label">02. Investigación y definición</h2>
      <p className="mbl-body mbl-body--huella">
        6 entrevistas, una encuesta de 17 respuestas en Argentina y un benchmark de soluciones existentes. La investigación confirmó que la fragmentación de la información y la falta de estructura eran los principales obstáculos.
      </p>

      {/* 03. Diseño y desarrollo */}
      <h2 className="mbl-huella-section-label">03. Diseño y desarrollo: trabajo compartido</h2>
      <p className="mbl-body mbl-body--huella">
        La colaboración con desarrollo fue central. Cada decisión de diseño se evaluaba junto a las posibilidades técnicas, ajustando el alcance en función de lo que era viable construir.
      </p>

      {/* WhatsApp cascade */}
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 8, marginTop: 16 }}>
        {[huellaWhatsapp1, huellaWhatsapp2, huellaWhatsapp3].map((w, i) => (
          <img key={i} src={w} alt={`WhatsApp ${i + 1}`} style={{ width: 180, height: 'auto', borderRadius: 10, flexShrink: 0 }} />
        ))}
      </div>
      <p className="mbl-img-caption" style={{ color: 'rgba(29,27,32,0.5)' }}>Iteraciones del flujo de notificaciones vía WhatsApp.</p>

      {/* 04. De las ideas a la experiencia */}
      <h2 className="mbl-huella-section-label">04. De las ideas a la experiencia</h2>
      <p className="mbl-body mbl-body--huella">
        Pasamos de conceptos abstractos a una experiencia concreta, iterando sobre cada pantalla y flujo.
      </p>

      {/* 05. Hasta dónde llegó Huella */}
      <h2 className="mbl-huella-section-label">05. Hasta dónde llegó Huella</h2>
      <p className="mbl-body mbl-body--huella">
        El proyecto llegó a un prototipo funcional en Figma. La bitácora documenta el proceso completo, desde las primeras preguntas hasta el prototipo final.
      </p>
      <a
        href="https://www.figma.com/proto/KphzvE2hPhFfBZrAZkx2k2/Huella?node-id=2810-6395&p=f&viewport=46%2C331%2C0.25&t=DB69khhEi4VNx9Zl-0&scaling=contain&content-scaling=fixed&starting-point-node-id=1674%3A1179"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--case"
        style={{ marginTop: 16 }}
      >
        <span className="mbl-btn__label">Ver prototipo</span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>

      <p className="mbl-body mbl-body--huella" style={{ marginTop: 32, color: '#1D1B20' }}>
        Hay más por acá.
      </p>
    </>
  )
}
