import React from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import '../styles/mobile.css'
// La animación de la palabra "sentido" del hero es la misma del desktop.
import { SentidoAnimation, MOODBAR_ITEMS, TheaTypeSpecimen, HuellaCommentCard, HuellaWhatsappCascade } from './Home'
// Íconos del diagrama del pipeline de Beacon (los mismos que usa desktop).
import { Building2, Phone, Settings2, Handshake, User, ArrowLeft, ArrowRight, ArrowDown, Inbox, Filter, Compass, Ticket, Sparkle } from 'lucide-react'

// ---- Assets ----
import anaPhoto from '../assets/ana.png'
import cardBeacon from '../assets/card-beacon.webp'
import cardTheaveling from '../assets/card-theaveling.webp'
import cardTheavelingMini from '../assets/card-theaveling-mini.webp'
import cardBeaconMini from '../assets/card-beacon-mini.webp'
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
import iconArena from '../assets/icon-arena.png'
import iconUxtweak from '../assets/icon-uxtweak.png'
import notionIcon from '../assets/notion-icon.png'
import beaconHand from '../assets/beacon-hand.png'
import usabilityTestVideo from '../assets/usability-test.mp4'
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
import camilaPhoto from '../assets/camila.png'
import manuelaPhoto from '../assets/manuela.png'
import valentinPhoto from '../assets/valentin.png'
import federicoPhoto from '../assets/federico.png'
import marcelaPhoto from '../assets/marcela.png'
import danielaPhoto from '../assets/daniela.png'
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
            <a href="https://drive.google.com/file/d/1WsKjkS67rwQBnH7t6eknHDtQ7XtdaqFP/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="mbl-contact__link">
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
    setActiveCase(null)
    requestAnimationFrame(() => {
      setActiveCase(next)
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
  // desliza (sin fundido: mantiene su fill) hasta quedar debajo del botón de
  // cerrar (arriba a la derecha) durante el scroll. Usa la Web Animations API
  // en useLayoutEffect para que el primer frame ya salga desde el botón (sin
  // parpadeo en la esquina).
  React.useLayoutEffect(() => {
    const el = floatCtaRef.current
    if (!el) return
    el.getAnimations().forEach((a) => a.cancel())
    if (!caseScrolled) return
    const from = caseCtaRectRef.current
    if (!from) return
    const to = el.getBoundingClientRect()
    const dx = from.left + from.width / 2 - (to.left + to.width / 2)
    const dy = from.top + from.height / 2 - (to.top + to.height / 2)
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
            <span className="mbl-menu__brand mbl-menu__brand--favicon">
              <img src="/favicon.png" alt="Ana María Serrano" style={{ width: 28, height: 28, display: 'block' }} />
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
              href="https://drive.google.com/file/d/1WsKjkS67rwQBnH7t6eknHDtQ7XtdaqFP/view?usp=sharing"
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
          <nav className={`mbl-nav mbl-nav--minimal mbl-nav--dark ${boxedNav ? 'mbl-nav--boxed' : ''}`} style={{ justifyContent: 'space-between' }}>
            <button
              className="mbl-nav__favicon"
              onClick={() => { setAboutOpen(false); setProjectsOpen(false); scrollTo('intro') }}
              aria-label="Ir a la intro"
            >
              <img src="/favicon.png" alt="Ana María Serrano" style={{ width: 24, height: 24, display: 'block' }} />
            </button>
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
          <nav className={`mbl-nav mbl-nav--minimal ${boxedNav ? 'mbl-nav--boxed' : ''}`} style={{ justifyContent: 'space-between' }}>
            <button
              className="mbl-nav__favicon"
              onClick={() => { setAboutOpen(false); setProjectsOpen(false); scrollTo('intro') }}
              aria-label="Ir a la intro"
            >
              <img src="/favicon.png" alt="Ana María Serrano" style={{ width: 24, height: 24, display: 'block' }} />
            </button>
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
        <div key={project.id} className={`mbl-case mbl-case--${project.id}`} ref={caseScrollRef}>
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
              `caseScrolled`): el cerrar (misma X y círculo) arriba a la derecha,
              y el CTA reducido a la bolita con la flecha justo debajo. Ambos
              con relleno para que se lean sobre el contenido. */}
          <div className={`mbl-case__floats ${caseScrolled ? 'is-visible' : ''}`}>
            <button
              className="mbl-case__float-btn mbl-case__float-close"
              onClick={closeCase}
              aria-label="Cerrar"
            >
              <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </button>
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
              {project.id === 'theaveling' && <TheavelingContent anchorRef={caseAnchorRef} onOpenCase={openCase} />}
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
        Sin ops en la{' '}
        <span style={{ whiteSpace: 'nowrap' }}>
          oscuridad
          <span className="mbl-case__tagline-dot" />
        </span>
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
      <div className="mbl-diagram" style={{ overflowX: 'hidden', justifyContent: 'space-between', paddingLeft: 10, paddingRight: 14, gap: 4, boxSizing: 'border-box' }}>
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
        <span className="mbl-btn__label">Contexto de investigación</span>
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
        <span className="mbl-btn__label">Análisis competitivo</span>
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
        <span className="mbl-btn__label">Documentación</span>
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
            <p className="mbl-mini-card__name">Bitácora Huella</p>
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
const THEA_QUOTES = [
  [
    { quote: '"Son muy de nicho entonces tienes acceso a ellas solo si estás ahí dentro."', name: 'Valentín', photo: valentinPhoto },
    { quote: '"Yo creo que la información no está en un mismo lugar, está muy regada…"', name: 'Camila', photo: camilaPhoto },
    { quote: '"Invierto mucho tiempo y a veces ni siquiera encuentro cosas que me interesen de verdad…"', name: 'Manuela', photo: manuelaPhoto },
  ],
  [
    { quote: '"No conocer los lugares donde se presentan estos descubrimientos."', name: 'Federico', photo: federicoPhoto },
    { quote: '"Solo encuentro algo realmente relevante cuando hay algún festival, entonces la info circula más, me parece."', name: 'Marcela', photo: marcelaPhoto },
    { quote: '"Que me toca buscar mucho a veces."', name: 'Daniela', photo: danielaPhoto },
  ],
]

function TheaCurarStrip() {
  const wrapRef = React.useRef(null)
  const trackRef = React.useRef(null)
  const progressRef = React.useRef(0)

  React.useEffect(() => {
    const wrap = wrapRef.current
    const track = trackRef.current
    if (!wrap || !track) return

    let scrollEl = wrap.parentElement
    while (scrollEl && scrollEl !== document.body) {
      const ov = getComputedStyle(scrollEl).overflowY
      if (ov === 'auto' || ov === 'scroll') break
      scrollEl = scrollEl.parentElement
    }
    const target = scrollEl || window

    const applyTransform = () => {
      const visibleW = wrap.clientWidth - 96
      const maxShift = Math.max(0, track.scrollWidth - visibleW)
      track.style.transform = `translate3d(${-progressRef.current * maxShift}px, 0, 0)`
    }

    const handleDelta = (deltaY, e) => {
      const rect = wrap.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const inZone = rect.top <= vh * 0.38 && rect.bottom >= vh * 0.35
      if (!inZone) return

      if (deltaY > 0 && progressRef.current < 1) {
        e.preventDefault()
        progressRef.current = Math.min(1, progressRef.current + deltaY / 300)
        applyTransform()
      } else if (deltaY < 0 && progressRef.current > 0) {
        e.preventDefault()
        progressRef.current = Math.max(0, progressRef.current + deltaY / 300)
        applyTransform()
      }
    }

    const onWheel = (e) => handleDelta(e.deltaY, e)

    let lastTouchY = null
    const onTouchStart = (e) => {
      if (e.touches.length === 1) lastTouchY = e.touches[0].clientY
    }
    const onTouchMove = (e) => {
      if (e.touches.length !== 1 || lastTouchY === null) return
      const currentY = e.touches[0].clientY
      const deltaY = lastTouchY - currentY
      lastTouchY = currentY
      handleDelta(deltaY, e)
    }
    const onTouchEnd = () => { lastTouchY = null }

    target.addEventListener('wheel', onWheel, { passive: false })
    target.addEventListener('touchstart', onTouchStart, { passive: true })
    target.addEventListener('touchmove', onTouchMove, { passive: false })
    target.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('resize', applyTransform, { passive: true })

    return () => {
      target.removeEventListener('wheel', onWheel)
      target.removeEventListener('touchstart', onTouchStart)
      target.removeEventListener('touchmove', onTouchMove)
      target.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('resize', applyTransform)
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      style={{
        overflow: 'hidden',
        margin: '24px -20px',
        padding: '0 20px',
      }}
    >
      <p className="mbl-body" style={{ color: '#F5F2EE', fontWeight: 700, marginBottom: 20 }}>
        Las cards son el primer filtro.
      </p>
      <div
        ref={trackRef}
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: 14,
          width: 'max-content',
          willChange: 'transform',
        }}
      >
        {[
          { label: 'CURADO POR THEAVELING', src: cardCuradoTheaveling, alt: 'Curado por Theaveling', width: 210 },
          { label: 'MÁS RESERVADOS', src: cardMasReservados, alt: 'Más reservados', width: 185 },
          { label: 'DESCUBRIMIENTOS', src: cardMasDescubrimientos, alt: 'Descubrimientos', width: 170 },
        ].map((c, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10, flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkle size={12} color="#2ECCA6" fill="#2ECCA6" strokeWidth={0} />
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: '0.08em', color: '#F5F2EE', whiteSpace: 'nowrap' }}>
                {c.label}
              </span>
            </div>
            <img src={c.src} alt={c.alt} style={{ display: 'block', width: c.width, height: 'auto', borderRadius: 12 }} />
          </div>
        ))}
      </div>
    </div>
  )
}

function TheaMoodbarStrip() {
  const wrapRef = React.useRef(null)
  const trackRef = React.useRef(null)
  const progressRef = React.useRef(0)

  React.useEffect(() => {
    const wrap = wrapRef.current
    const track = trackRef.current
    if (!wrap || !track) return

    const RISE_END = 0.25
    const RISE_PX = 56

    let scrollEl = wrap.parentElement
    while (scrollEl && scrollEl !== document.body) {
      const ov = getComputedStyle(scrollEl).overflowY
      if (ov === 'auto' || ov === 'scroll') break
      scrollEl = scrollEl.parentElement
    }
    const target = scrollEl || window

    const applyTransform = () => {
      const p = progressRef.current
      const riseP = Math.min(1, p / RISE_END)
      const slideP = Math.min(1, Math.max(0, (p - RISE_END) / (1 - RISE_END)))
      const y = (1 - riseP) * RISE_PX
      const xStart = Math.round(wrap.clientWidth * 0.32)
      const visibleW = wrap.clientWidth - 96
      const maxShift = Math.max(0, track.scrollWidth - visibleW)
      const x = xStart - slideP * (maxShift + xStart)
      track.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    applyTransform()

    const handleDelta = (deltaY, e) => {
      const rect = wrap.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const inZone = rect.top <= vh * 0.60 && rect.bottom >= vh * 0.25
      if (!inZone) return

      if (deltaY > 0 && progressRef.current < 1) {
        e.preventDefault()
        progressRef.current = Math.min(1, progressRef.current + deltaY / 520)
        applyTransform()
      } else if (deltaY < 0 && progressRef.current > 0) {
        e.preventDefault()
        progressRef.current = Math.max(0, progressRef.current + deltaY / 520)
        applyTransform()
      }
    }

    const onWheel = (e) => handleDelta(e.deltaY, e)

    let lastTouchY = null
    const onTouchStart = (e) => {
      if (e.touches.length === 1) lastTouchY = e.touches[0].clientY
    }
    const onTouchMove = (e) => {
      if (e.touches.length !== 1 || lastTouchY === null) return
      const currentY = e.touches[0].clientY
      const deltaY = lastTouchY - currentY
      lastTouchY = currentY
      handleDelta(deltaY, e)
    }
    const onTouchEnd = () => { lastTouchY = null }

    target.addEventListener('wheel', onWheel, { passive: false })
    target.addEventListener('touchstart', onTouchStart, { passive: true })
    target.addEventListener('touchmove', onTouchMove, { passive: false })
    target.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('resize', applyTransform, { passive: true })

    return () => {
      target.removeEventListener('wheel', onWheel)
      target.removeEventListener('touchstart', onTouchStart)
      target.removeEventListener('touchmove', onTouchMove)
      target.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('resize', applyTransform)
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      style={{
        overflowX: 'clip',
        margin: '16px -20px 24px',
        padding: '44px 20px 90px',
      }}
    >
      <div
        ref={trackRef}
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: 14,
          width: 'max-content',
          willChange: 'transform',
        }}
      >
        {MOODBAR_ITEMS.map((item, i) => (
          <div key={item.id} style={{ flexShrink: 0, width: 175, position: 'relative' }}>
            {i === 0 && (
              <img
                src={theavelingWordmark}
                alt="Theaveling"
                style={{ position: 'absolute', bottom: 'calc(100% + 6px)', left: 0, width: 150, height: 'auto' }}
              />
            )}
            <img
              src={item.image}
              alt=""
              style={{ display: 'block', width: '100%', height: 220, objectFit: 'cover', borderRadius: 12 }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function TheavelingContent({ anchorRef, onOpenCase }) {
  const [quoteIndex, setQuoteIndex] = React.useState(0)
  const [testVideoOpen, setTestVideoOpen] = React.useState(false)
  const lastQuote = quoteIndex === THEA_QUOTES.length - 1
  return (
    <>
      {/* Origen */}
      <h2 className="mbl-h2">Descubre la escena artística alternativa de una ciudad.</h2>
      <p className="mbl-thea-lead" style={{ marginTop: 12 }}>
        Viví la diferencia entre conocer una ciudad y conocer su escena.
      </p>
      <p className="mbl-body">
        <span className="mbl-accent">Theaveling empezó con una experiencia personal que abrió una pregunta.</span>
      </p>
      <p className="mbl-body">
        Cuando viajé a Buenos Aires, empecé conociendo las experiencias artísticas de los circuitos más visibles. Mi deseo era descubrir algo diferente a lo que encontraba en Avenida Corrientes, el gran corredor teatral de Buenos Aires. <span className="mbl-accent-teal">Había una oferta enorme, pero no necesariamente el tipo de experiencia artística que llamaba mi atención.</span>
      </p>
      <p className="mbl-body">
        En ese momento, mi desconocimiento hacía que dependiera de lo más conocido o fácil de encontrar. Al adentrarme en la ciudad, descubrí que había mucho más.
      </p>
      <p className="mbl-body">
        Cuando me quedé a vivir, fui conociendo la ciudad y también a personas que me llevaron a espacios independientes, <span className="mbl-accent">teatro, danza, performance, música y otras propuestas culturales</span> <span className="mbl-accent-teal">que no habían aparecido en mis primeras búsquedas.</span>
      </p>
      <p className="mbl-body">
        El acceso a esa escena llegó, en gran parte, a través de personas que ya sabían dónde mirar.
      </p>
      <p className="mbl-body">
        Ahí apareció una pregunta:
      </p>
      <p className="mbl-body" style={{ color: '#F5F2EE', fontWeight: 500 }}>
        ¿Qué hace difícil descubrir una experiencia artístico-cultural relevante cuando quieres encontrar algo diferente?
      </p>

      {/* Investigación */}
      <p className="mbl-thea-lead">
        Esa experiencia fue el punto de partida.<br />
        La investigación tenía que decirme qué había realmente detrás.
      </p>
      <p className="mbl-body" style={{ marginTop: 20 }}>
        Hablé con personas interesadas en descubrir experiencias escénicas y culturales, que buscaban propuestas nuevas, diferentes o menos conocidas.
      </p>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        Quería entender qué hacían cuando no sabían dónde mirar.
      </p>
      <p className="mbl-body">
        Algunas exploraban por su cuenta, otras seguían recomendaciones o recurrían a personas dentro de la escena, y otras recorrían distintas fuentes online hasta encontrar algo que realmente les interesara.
      </p>

      <h2 className="mbl-h2" ref={anchorRef}><span className="mbl-thea-bar" aria-hidden="true" />Lo que encontré</h2>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        La escena estaba ahí. Lo difícil era saber por dónde empezar a descubrirla.
      </p>

      <div className="mbl-quote-carousel" style={{ marginTop: 24 }}>
        {THEA_QUOTES[quoteIndex].map((q, i) => (
          <div className="mbl-quote-carousel__item" key={i}>
            <p className="mbl-quote-carousel__text">
              <span style={{ color: '#2ECCA6' }}>{q.quote.charAt(0)}</span>
              {q.quote.slice(1, -1)}
              <span style={{ color: '#2ECCA6' }}>{q.quote.slice(-1)}</span>
            </p>
            <div className="mbl-quote__attr" style={{ marginTop: 10 }}>
              <img src={q.photo} alt={q.name} className="mbl-quote__avatar" style={{ width: 44, height: 44 }} />
              <span className="mbl-quote__name">— {q.name}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mbl-quote-nav mbl-quote-nav--thea">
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
          onClick={() => setQuoteIndex((i) => Math.min(THEA_QUOTES.length - 1, i + 1))}
          disabled={lastQuote}
          aria-label="Siguientes citas"
        >
          <ArrowRight size={26} strokeWidth={1.75} />
        </button>
      </div>

      <a
        href="https://app.notion.com/p/Entrevistas-Theaveling-1a5f6a9b19048048bc19e69f946917fe?source=copy_link"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--case"
        style={{ marginTop: 40, marginLeft: 0, marginRight: 'auto' }}
      >
        <span className="mbl-btn__label">Contexto de entrevistas</span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>
      <p className="mbl-thea-lead" style={{ marginTop: 40, marginBottom: 0 }}>
        Tres cosas hacían especialmente difícil el descubrimiento:
      </p>

      <div className="mbl-learn-card" style={{ marginTop: 32 }}>
        <span className="mbl-learn-card__num mbl-learn-card__num--thea">01</span>
        <p className="mbl-learn-card__body">La información está fragmentada.</p>
      </div>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num mbl-learn-card__num--thea">02</span>
        <p className="mbl-learn-card__body">El conocimiento local abre puertas.</p>
      </div>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num mbl-learn-card__num--thea">03</span>
        <p className="mbl-learn-card__body">Encontrar algo relevante cuesta tiempo.</p>
      </div>

      <p className="mbl-thea-lead" style={{ marginTop: 36 }}>
        Pero había algo más.
      </p>
      <p className="mbl-body">
        Las personas no buscaban simplemente una actividad.<br />
        Buscaban señales que les permitieran reconocer si aquello podía ser para ellas.
      </p>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        Descubrir no era solamente encontrar. Era saber qué valía la pena mirar.
      </p>

      {/* Decisiones de producto */}
      <h2 className="mbl-h2"><span className="mbl-thea-bar" aria-hidden="true" />De encontrar experiencias a diseñar el descubrimiento</h2>
      <p className="mbl-body">
        Si la oferta ya existía, el reto no podía ser simplemente acumularla.
      </p>
      <p className="mbl-body">
        El reto estaba en diseñar <span className="mbl-accent-teal">cómo una persona llega hasta algo que todavía no conoce, pero que podría interesarle.</span>
      </p>
      <p className="mbl-thea-lead">
        Ahí cambió el enfoque.
      </p>
      <p className="mbl-body" style={{ color: '#F5F2EE', fontWeight: 500 }}>
        ¿Cómo pasar de recopilar experiencias a crear una forma de descubrirlas?
      </p>

      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: '4px',
        marginTop: '28px',
        marginBottom: '24px',
        width: '100%',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '12px',
        padding: '14px 10px',
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        boxSizing: 'border-box',
      }}>
        {[
          { label: 'Recopilar', icon: <Inbox size={22} color="#2ECCA6" strokeWidth={1.5} /> },
          { label: 'Curar', icon: <Filter size={22} color="#2ECCA6" strokeWidth={1.5} /> },
          { label: 'Descubrir', icon: <Compass size={22} color="#2ECCA6" strokeWidth={1.5} /> },
          { label: 'Reservar', icon: <Ticket size={22} color="#2ECCA6" strokeWidth={1.5} /> },
        ].map((item, i) => (
          <React.Fragment key={i}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
              {item.icon}
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300, fontSize: '12px', color: '#F5F2EE' }}>{item.label}</span>
            </div>
            {i < 3 && (
              <svg width="18" height="12" viewBox="0 0 40 16" fill="none" style={{ marginTop: '6px', flexShrink: 0 }}>
                <line x1="0" y1="8" x2="34" y2="8" stroke="#F5F7F7" strokeWidth="3" strokeLinecap="round" />
                <polyline points="28 3 34 8 28 13" stroke="#F5F7F7" strokeWidth="3" strokeLinecap="round" fill="none" />
              </svg>
            )}
          </React.Fragment>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0px', marginTop: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Recopilar', desc: 'La oferta cultural ya existe, pero está distribuida entre espacios, cuentas, plataformas y comunidades.' },
          { label: 'Curar', desc: 'No todo necesita la misma visibilidad. Había que seleccionar y dar contexto.' },
          { label: 'Descubrir', desc: 'La persona no necesariamente sabe qué está buscando. El producto tenía que ayudarle a reconocer algo que podía interesarle.' },
          { label: 'Reservar', desc: 'El descubrimiento debía poder convertirse en una experiencia concreta.' },
        ].map((item, i) => (
          <React.Fragment key={i}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '6px', padding: '12px 0' }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: '#2ECCA6' }}>{item.label}</span>
              <p className="mbl-body" style={{ margin: 0, textAlign: 'center' }}>{item.desc}</p>
            </div>
            {i < 3 && (
              <span style={{ color: '#2ECCA6', fontSize: '16px', lineHeight: 1 }}>↓</span>
            )}
          </React.Fragment>
        ))}
      </div>
      <p className="mbl-body">
        Theaveling no necesitaba mostrarlo todo. <span className="mbl-accent-teal">Necesitaba diseñar una mejor forma de llegar a experiencias que podían ser relevantes para cada persona.</span>
      </p>
      <p className="mbl-thea-lead">
        La investigación cambió la pregunta inicial.
      </p>
      <p className="mbl-body" style={{ color: '#F5F2EE', fontWeight: 700, marginTop: 28 }}>
        Antes
      </p>
      <p className="mbl-body">
        Theaveling partía de una idea más amplia de descubrimiento:
      </p>
      <p className="mbl-body">
        ¿Cómo ayudar a las personas a encontrar y conectar con experiencias artísticas y culturales?
      </p>
      <p className="mbl-body" style={{ color: '#F5F2EE', fontWeight: 700, marginTop: 28 }}>
        Después
      </p>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        ¿Cómo ayudar a las personas a descubrir experiencias artísticas y culturales relevantes cuando todavía no conocen la escena ni saben por dónde empezar?
      </p>
      <p className="mbl-body" style={{ color: '#F5F2EE', fontWeight: 500 }}>
        Theaveling dejó de ser una plataforma centrada en encontrar experiencias y empezó a diseñar la forma en que una persona entra en una escena artística y cultural que todavía no conoce.
      </p>
      <div className="mbl-body-divider" />
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        No todo se descubre de la misma manera.
      </p>
      <p className="mbl-body">
        Organicé la experiencia alrededor de distintas puertas de entrada al descubrimiento, según lo que una persona puede querer explorar.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', width: '100%', margin: '32px auto' }}>
        {[
          { label: 'TODO', items: ['Curado por Theaveling', 'Más reservados', 'Descubrimientos'] },
          { label: 'ESCENA', items: ['Teatro', 'Danza', 'Performance', 'Música'] },
          { label: 'CULTURA', items: ['Cine local', 'Cineclub', 'Charlas', 'Talleres', 'Festivales'] },
        ].map((group, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', letterSpacing: '0.1em', color: '#F5F2EE', textAlign: 'center' }}>{group.label}</span>
            <span style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '8px', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300, fontSize: '15px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, textAlign: 'center' }}>
              {group.items.map((term, j) => (
                <React.Fragment key={j}>
                  {j > 0 && <Sparkle size={12} color="#2ECCA6" fill="#2ECCA6" strokeWidth={0} />}
                  <span>{term}</span>
                </React.Fragment>
              ))}
            </span>
          </div>
        ))}
      </div>
      <p className="mbl-body">
        <span className="mbl-accent-teal">Cada entrada responde a una intención diferente:</span> dejarse guiar por una selección, explorar lo más reservado, encontrar nuevos descubrimientos o entrar directamente por una disciplina o tipo de propuesta.
      </p>
      <a
        href="https://app.notion.com/p/Sitemap-Theaveling-3eef6a9b19048009a898f668635ec529?source=copy_link"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--case"
        style={{ marginTop: 24, marginLeft: 0, marginRight: 'auto' }}
      >
        <span className="mbl-btn__label">Arquitectura</span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>
      <p className="mbl-thea-lead" style={{ marginTop: 40 }}>
        Llegar a este punto, también fue posible analizando si alguien más había encontrado esta oportunidad.
      </p>
      <p className="mbl-body" style={{ marginTop: 24 }}>
        Entender primero cómo cambió el enfoque de Thea era necesario para saber por qué hacía algo tan diferente a todo lo que encontré en el mercado.
      </p>
      <p className="mbl-body">
        Las plataformas no daban el mismo valor a la oferta. Algunas agregaban, otras organizaban, otras transaccionaban y otras introducían un criterio editorial.
      </p>
      <p className="mbl-body">
        Ahí encontré el espacio para Theaveling: <span className="mbl-accent-teal">no solo reunir experiencias, sino decidir cómo hacerlas visibles y descubribles.</span>
      </p>
      <a
        href="https://app.notion.com/p/An-lisis-competitivo-3f3f6a9b190480bd8d94f40829481218?source=copy_link"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--case"
        style={{ marginTop: 24, marginLeft: 0, marginRight: 'auto' }}
      >
        <span className="mbl-btn__label">Análisis competitivo</span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>

      <div className="mbl-body-divider" />
      <p className="mbl-body" style={{ marginTop: 24 }}>
        <span className="mbl-accent-teal">Curar también es dar contexto.</span>
      </p>
      <p className="mbl-body">
        Una experiencia no se vuelve relevante solo por aparecer en pantalla. Para reconocer si puede interesarle, una persona necesita entender qué la hace particular y qué puede esperar de ella.
      </p>
      <p className="mbl-body">
        Curar no era solamente seleccionar experiencias.<br />
        <span className="mbl-accent-teal">También implicaba decidir cómo presentarlas, qué información destacar y qué contexto necesitaba cada propuesta para despertar interés.</span>
      </p>
      <TheaCurarStrip />

      <p className="mbl-body">
        No todas las experiencias se presentan desde la misma lógica. Cada variante responde a una intención distinta: <span className="mbl-accent-teal">destacar una selección editorial, mostrar las experiencias más reservadas o dar visibilidad a nuevos descubrimientos.</span>
      </p>

      <p className="mbl-thea-lead">
        Pero la card no podía contarlo todo.
      </p>
      <p className="mbl-body">
        Una card puede despertar curiosidad, <span className="mbl-accent-teal">pero la persona necesita más información para decidir si quiere vivir esa experiencia.</span>
      </p>

      {/* Mockup de scroll */}
      <div style={{ position: 'relative', width: 268, maxWidth: '100%', margin: '32px auto 0' }}>
        <div
          style={{
            position: 'absolute',
            top: '3.2%',
            bottom: '3.2%',
            left: '5.5%',
            right: '5.5%',
            borderRadius: 34,
            overflowY: 'auto',
            overflowX: 'hidden',
            WebkitOverflowScrolling: 'touch',
            background: '#010101',
            zIndex: 2,
          }}
        >
          <img
            src={theaChorusLineScroll}
            alt="Scroll de Theaveling"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
        <img
          src={theaIphoneBezel}
          alt=""
          aria-hidden="true"
          style={{
            position: 'relative',
            width: '100%',
            height: 'auto',
            display: 'block',
            pointerEvents: 'none',
            zIndex: 5,
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))',
          }}
        />
      </div>

      <p className="mbl-body" style={{ marginTop: 24 }}>
        La página de detalle amplía la información sin perder el carácter de la propuesta. Su función es ayudar a la persona a comprender qué encontrará y valorar si esa experiencia conecta con sus intereses.
      </p>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        El objetivo era que una persona pudiera entender qué iba a encontrar, reconocer si conectaba con sus intereses y decidir si quería avanzar.
      </p>
      <div className="mbl-body-divider" />
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        Descubrir tenía que llevar a algún lugar.
      </p>
      <p className="mbl-body">
        El descubrimiento no terminaba al encontrar una experiencia interesante. La persona necesitaba un camino claro para conocerla, decidir si quería vivirla y avanzar hacia la reserva.
      </p>
      <p className="mbl-body">
        Descubrir <span className="mbl-accent-teal">→</span> conocer <span className="mbl-accent-teal">→</span> decidir <span className="mbl-accent-teal">→</span> reservar
      </p>
      <a
        href="https://app.notion.com/p/Userflow-3f2f6a9b190480748051f94d94e8b697?source=copy_link"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--case"
        style={{ marginTop: 24, marginLeft: 0, marginRight: 'auto' }}
      >
        <span className="mbl-btn__label">Userflow</span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>

      <h2 className="mbl-h2"><span className="mbl-thea-bar" aria-hidden="true" />La interfaz tenía que sentirse como la escena que estaba intentando descubrir.</h2>
      <p className="mbl-body">
        El lenguaje visual de Theaveling debía alejarse de la lógica de un catálogo turístico y transmitir una escena cultural independiente, contemporánea y cuidadosamente curada.
      </p>

      {/* Diseño */}
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        Una identidad que deja espacio para descubrir.
      </p>
      <p className="mbl-body">
        Theaveling necesitaba una identidad capaz de transmitir su sensibilidad artística sin convertir la interfaz en una publicación editorial ni en un catálogo turístico convencional.
      </p>
      <p className="mbl-body">
        La propuesta combina una personalidad visual reconocible con una interfaz clara y funcional. <span className="mbl-accent-teal">El objetivo era dar protagonismo a las experiencias, facilitar la lectura de la información y mantener una identidad coherente a lo largo de todo el recorrido.</span>
      </p>
      <TheaMoodbarStrip />
      <a
        href="https://www.are.na/share/gNDXevY"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--case"
        style={{ marginTop: -24, marginLeft: 0, marginRight: 'auto' }}
      >
        <span className="mbl-btn__label">Moodbar</span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>

      {/* Color system */}
      <p className="mbl-body" style={{ marginTop: 28, color: '#2ECCA6' }}>
        Del concepto al sistema visual.
      </p>
      <p className="mbl-body">
        El sistema visual se construyó para mantener una identidad reconocible sin quitar protagonismo al contenido cultural.
      </p>
      <p className="mbl-body">
        Un sistema de luces y sombras, como en un escenario. <span className="mbl-accent-teal">La oscuridad sostiene; la luz aparece solo donde hace falta.</span> Thea mint no decora: señala. Aparece en estados y elementos concretos que necesitan destacar.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', rowGap: 20, columnGap: 6, margin: '44px 0' }}>
        {[
          { name: 'Thea Deep', hex: '#011414' },
          { name: 'Thea Red', hex: '#F31006' },
          { name: 'Thea Green', hex: '#112C2C' },
          { name: 'Off-White', hex: '#FBFBFB' },
          { name: 'Thea Mint', hex: '#2ECCA6' },
        ].map((c) => {
          const isDeep = c.hex === '#011414'
          const isOffWhite = c.hex === '#FBFBFB'
          return (
            <div key={c.hex} style={{ position: 'relative', width: 'calc(33.333% - 4px)' }}>
              <div
                style={{
                  width: 66,
                  aspectRatio: '1',
                  borderRadius: 10,
                  background: c.hex,
                  boxShadow: isOffWhite
                    ? 'inset 0 0 0 1px rgba(0,0,0,0.1)'
                    : isDeep
                      ? 'inset 0 0 0 2px rgba(255,255,255,0.18)'
                      : 'inset 0 0 0 1px rgba(255,255,255,0.08)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: 33,
                  transform: 'translateY(-50%)',
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 11, color: isOffWhite ? '#8A9494' : '#FBFBFB', lineHeight: 1.2 }}>
                  {c.name}
                </div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: 10, color: isOffWhite ? '#8A9494' : 'rgba(251,251,251,0.75)', marginTop: 2 }}>
                  {c.hex}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Typography */}
      <p className="mbl-body" style={{ marginTop: 28, color: '#2ECCA6' }}>
        La tipografía debía equilibrar personalidad y legibilidad.
      </p>
      <p className="mbl-body">
        Archivo aporta carácter a los títulos y a los elementos que introducen la experiencia; Instrument Sans resuelve la lectura de información y las interacciones.
      </p>
      <p className="mbl-body">
        En lugar de utilizar la misma jerarquía en todas las situaciones, definí escalas tipográficas para títulos, texto, botones, navegación y metadatos.
      </p>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        No compiten entre sí.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 40, marginTop: 32, marginBottom: 32 }}>
        <TheaTypeSpecimen
          label="Archivo — varía en escala"
          glyph="Aa"
          fontFamily="'Archivo', sans-serif"
          rows={[
            { tag: 'Display XL · 72px', sample: 'Descubre lo inesperado', weight: 100, sampleSize: '26px' },
            { tag: 'Display L · 52px', sample: 'La escena alternativa', weight: 100, sampleSize: '22px' },
            { tag: 'Display M · 40px', sample: 'Teatro, danza y performance', weight: 100, sampleSize: '18px' },
            { tag: 'Display S · 30px', sample: '¡Reserva confirmada!', weight: 100, sampleSize: '15px' },
          ]}
        />
        <TheaTypeSpecimen
          label="Instrument Sans — varía en peso"
          glyph="Gg"
          fontFamily="'Instrument Sans', sans-serif"
          rows={[
            { tag: 'Regular · metadata', sample: 'Teatro Pradillo · Bogotá — 18 Oct – 20 Oct', weight: 400, sampleSize: '16px' },
            { tag: 'Medium · texto funcional', sample: 'Ver ticket', weight: 500, sampleSize: '18px' },
            { tag: 'SemiBold · título (Reservation Card)', sample: 'Materia en Suspensión', weight: 600, sampleSize: '18px' },
          ]}
        />
      </div>

      {/* Spacing */}
      <p className="mbl-body" style={{ marginTop: 28, color: '#2ECCA6' }}>
        La coherencia también está en el espacio.
      </p>
      <p className="mbl-body">
        Definí una escala de espaciado y reglas de composición para mantener relaciones consistentes entre los elementos. <span className="mbl-accent-teal">La cuadrícula se adapta a cada formato, mientras que el espaciado establece distintos niveles de proximidad entre la información, los componentes y las secciones.</span>
      </p>
      <img src={theaSpacingAnnotated} alt="Spacing grid" className="mbl-img" />

      <p className="mbl-body" style={{ marginTop: 28, color: '#2ECCA6' }}>
        Las mismas reglas, en toda la experiencia.
      </p>
      <p className="mbl-body">
        Los fundamentos visuales se traducen en componentes y patrones reutilizables que mantienen la coherencia de la interfaz. Botones, campos de entrada, estados de feedback y elementos de navegación siguen criterios compartidos de apariencia y comportamiento.
      </p>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        El resultado es un sistema documentado que conecta las decisiones visuales con su aplicación en el producto.
      </p>

      <div style={{ marginTop: 28, marginBottom: 8, width: '100%' }}>
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 12,
          color: '#2ECCA6',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          margin: '0 0 12px',
        }}>
          Design System — en vivo
        </p>
        <div className="mbl-figma-embed-wrapper" style={{ width: '100%', borderRadius: 12, overflow: 'hidden' }}>
          <iframe
            style={{ border: 'none', display: 'block', width: '100%', height: 360, borderRadius: 12 }}
            width="100%"
            height="360"
            src="https://embed.figma.com/design/Bas9SSdMLitN1S37kjFeOy/Design-System-Theaveling?node-id=0-1&embed-host=share"
            allowFullScreen
            title="Design System Theaveling"
          />
        </div>
      </div>

      <p className="mbl-thea-lead" style={{ marginTop: 12 }}>
        También diseñé más allá de Figma.
      </p>
      <p className="mbl-body">
        <span className="mbl-accent-teal">Durante el proyecto combiné herramientas de diseño con inteligencia artificial para explorar, desarrollar y llevar las decisiones de diseño más allá del prototipo.</span>
      </p>
      <p className="mbl-body">
        La IA formó parte de mi proceso de trabajo, ayudándome a avanzar en la construcción del producto mientras mantenía el foco en las decisiones de experiencia, estructura e interfaz.
      </p>

      <div className="mbl-tools-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginTop: 24, marginBottom: 32 }}>
        {[
          { label: 'Descubrimiento', tools: [{ name: 'NotebookLM', icon: iconNotebooklm }, { name: 'ChatGPT', icon: iconChatgpt }] },
          { label: 'Investigación', tools: [{ name: 'UXtweak', icon: iconUxtweak }, { name: 'ChatGPT', icon: iconChatgpt }, { name: 'Granola', icon: iconGranola }] },
          { label: 'Definición', tools: [{ name: 'Notion', icon: notionIcon }, { name: 'ChatGPT', icon: iconChatgpt }] },
          { label: 'Diseño', tools: [{ name: 'Figma', icon: logoFigma }, { name: 'Are.na', icon: iconArena }, { name: 'Claude', icon: iconClaude }] },
          { label: 'Desarrollo', tools: [{ name: 'Claude', icon: iconClaude }, { name: 'Cowork', icon: iconClaude }, { name: 'GitHub', icon: iconGithub }] },
          { label: 'Lanzamiento', tools: [{ name: 'Vercel', icon: iconVercel }, { name: 'GitHub', icon: iconGithub }] },
        ].map((cell, i) => (
          <div key={i} className="mbl-tool-cell">
            <span className="mbl-tool-cell__label" style={{ color: '#2ECCA6' }}>{cell.label}</span>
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

      {/* Testing */}
      <p className="mbl-thea-lead" style={{ marginTop: 44, marginBottom: 20 }}>
        Después de diseñar la experiencia, necesitaba comprobar cómo las personas interactuaban con Theaveling:
      </p>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        si podían descubrir una propuesta de su interés, comprender la información disponible y avanzar en el proceso de reserva.
      </p>
      <h2 className="mbl-h2"><span className="mbl-thea-bar" aria-hidden="true" />Poner a prueba el recorrido.</h2>
      <p className="mbl-body">
        Probé el prototipo con cinco personas de Bogotá para observar cómo descubrían experiencias artísticas y qué valor encontraban en la información presentada.
      </p>

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginTop: 24 }}>
        <p className="mbl-body" style={{ color: '#F5F7F7', fontWeight: 500, margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Sparkle size={12} color="#2ECCA6" fill="#2ECCA6" strokeWidth={0} style={{ flexShrink: 0 }} />
          <span>Un recorrido que pudieron completar</span>
        </p>
        <div
          onClick={() => setTestVideoOpen(true)}
          role="button"
          tabIndex={0}
          aria-label="Ver video de prueba de usabilidad"
          style={{ position: 'relative', width: 10, height: 10, flexShrink: 0, marginTop: -2, marginRight: 16, cursor: 'pointer' }}
        >
          <svg width="9" height="9" viewBox="0 0 10 10" style={{ display: 'block', flexShrink: 0, transform: 'translateX(-17px)' }}>
            <circle cx="5" cy="5" r="5" fill="#CC1F1F" />
          </svg>
          <img
            src={beaconHand}
            alt=""
            style={{
              position: 'absolute',
              left: -22,
              top: '50%',
              transform: 'translateY(-30%)',
              width: 78,
              height: 'auto',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
      {testVideoOpen && createPortal(
        <div
          onClick={() => setTestVideoOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(10, 10, 9, 0.72)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            padding: 20,
          }}
        >
          <video
            src={usabilityTestVideo}
            autoPlay
            loop
            muted
            playsInline
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'auto',
              height: 'auto',
              maxWidth: '90vw',
              maxHeight: '82vh',
              borderRadius: 20,
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
            }}
          />
        </div>,
        document.body
      )}
      <p className="mbl-body">
        Las cinco personas completaron la tarea hasta el final del recorrido de reserva. Durante las pruebas aparecieron algunas confusiones con elementos propios del demo, pero los comentarios también permitieron identificar qué aspectos de la propuesta resultaban útiles para descubrir y evaluar experiencias.
      </p>

      <p className="mbl-body" style={{ color: '#F5F7F7', fontWeight: 500, marginTop: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Sparkle size={12} color="#2ECCA6" fill="#2ECCA6" strokeWidth={0} style={{ flexShrink: 0 }} />
        <span>Descubrir sin tener que buscar en tantos lugares</span>
      </p>
      <div className="mbl-quote">
        <p className="mbl-quote__text">
          "Intuitiva, relevante. Creo que no hubiera encontrado tan fácil una experiencia así y no en un mismo lugar, buenas opciones, lo que también destaca es que tiene una ficha muy completa."
        </p>
        <div className="mbl-quote__attr">
          <img src={mariaJosePhoto} alt="" className="mbl-quote__avatar" />
          <span className="mbl-quote__name">María José</span>
        </div>
      </div>
      <p className="mbl-body">
        Reunir propuestas en un mismo lugar fue un aspecto valorado de la experiencia. El comentario también destaca la ficha como parte de ese valor: no se trata únicamente de encontrar opciones, <span className="mbl-accent-teal">sino de disponer de información sobre ellas sin tener que reconstruirla a partir de distintas fuentes.</span>
      </p>

      <p className="mbl-body" style={{ color: '#F5F7F7', fontWeight: 500, marginTop: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Sparkle size={12} color="#2ECCA6" fill="#2ECCA6" strokeWidth={0} style={{ flexShrink: 0 }} />
        <span>El conocimiento local influye en lo que descubres</span>
      </p>
      <div className="mbl-quote">
        <p className="mbl-quote__text">
          "Como no conozco mucho la ciudad lo más probable es que esta app me sirva para darme una idea de los lugares y planes a los que tengo que ir."
        </p>
        <div className="mbl-quote__attr">
          <img src={juanSebastianPhoto} alt="" className="mbl-quote__avatar" />
          <span className="mbl-quote__name">Juan Sebastián</span>
        </div>
      </div>
      <p className="mbl-body">
        El descubrimiento también depende del conocimiento que una persona tenga de la ciudad. <span className="mbl-accent-teal">Theaveling podía servir como punto de partida para orientarse y explorar propuestas que todavía no conoce.</span>
      </p>

      <p className="mbl-body" style={{ color: '#F5F7F7', fontWeight: 500, marginTop: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Sparkle size={12} color="#2ECCA6" fill="#2ECCA6" strokeWidth={0} style={{ flexShrink: 0 }} />
        <span>La información ayuda a tomar una decisión.</span>
      </p>
      <div className="mbl-quote">
        <p className="mbl-quote__text">
          "Me interesó el contenido y toda la información que brinda la ficha. Sí te hace elegir con más seguridad."
        </p>
        <div className="mbl-quote__attr">
          <img src={mariaSofiaPhoto} alt="" className="mbl-quote__avatar" />
          <span className="mbl-quote__name">María Sofía</span>
        </div>
      </div>
      <p className="mbl-body">
        La ficha no solo amplía la información de una experiencia: también ayuda a evaluarla. Este comentario refuerza la importancia de ofrecer <span className="mbl-accent-teal">contexto suficiente para que una persona pueda decidir si una propuesta le interesa antes de reservar.</span>
      </p>

      <p className="mbl-body" style={{ color: '#F5F7F7', fontWeight: 500, marginTop: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Sparkle size={12} color="#2ECCA6" fill="#2ECCA6" strokeWidth={0} style={{ flexShrink: 0 }} />
        <span>¿Qué me dejaron las pruebas?</span>
      </p>
      <p className="mbl-body">
        Las pruebas reforzaron dos aspectos de la propuesta: <span className="mbl-accent-teal">facilitar el descubrimiento mediante una oferta reunida y ofrecer información suficiente para evaluar cada experiencia.</span>
      </p>
      <p className="mbl-body">
        El recorrido de reserva también pudo completarse con el prototipo, aunque esto no significa que todas las decisiones de diseño estén validadas ni que el comportamiento sea equivalente al de un producto en funcionamiento.
      </p>
      <a
        href="https://app.notion.com/p/Registro-de-pruebas-de-usabilidad-3faf6a9b19048064ab16f1005f27e11b?source=copy_link"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--case"
        style={{ marginTop: 24, marginLeft: 0, marginRight: 'auto' }}
      >
        <span className="mbl-btn__label">Registro de pruebas</span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>

      {/* Aprendizajes */}
      <p className="mbl-thea-lead" style={{ marginTop: 44, marginBottom: 20 }}>¿Qué cambió en mi manera de entender y abordar el problema después de trabajar en Theaveling?</p>
      <p className="mbl-body">
        Cada decisión de diseño parte de una pregunta, pero no todas las respuestas aparecen al principio. A lo largo de Theaveling, la investigación, las decisiones de producto y las pruebas fueron cambiando mi manera de entender el problema y de abordar sus soluciones.
      </p>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        Estos son algunos de los aprendizajes que me llevo del proyecto.
      </p>

      <div className="mbl-learn-card" style={{ marginTop: 36 }}>
        <span className="mbl-learn-card__num mbl-learn-card__num--thea">01</span>
        <p className="mbl-learn-card__title">Diseñar no siempre significa añadir más</p>
        <p className="mbl-learn-card__body">
          Al principio, el reto podía parecer una cuestión de reunir experiencias culturales en una plataforma. La investigación me ayudó a entender que <span className="mbl-accent-teal">el valor no estaba en mostrarlo todo, sino en facilitar el descubrimiento de propuestas que podían resultar relevantes.</span>
        </p>
        <p className="mbl-learn-card__body" style={{ marginTop: 8 }}>
          Aprendí que diseñar también implica decidir qué mostrar, cómo organizarlo y qué merece recibir atención.
        </p>
      </div>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num mbl-learn-card__num--thea">02</span>
        <p className="mbl-learn-card__title">La información también forma parte de la experiencia</p>
        <p className="mbl-learn-card__body">
          Descubrir una propuesta despierta interés, pero comprenderla permite valorar si realmente vale la pena. Por eso, <span className="mbl-accent-teal">la forma de presentar una experiencia, el contexto que la acompaña y la información disponible son parte de la experiencia de usuario, no elementos secundarios de la interfaz.</span>
        </p>
        <p className="mbl-learn-card__body" style={{ marginTop: 8 }}>
          En Theaveling, esto se tradujo en una relación entre las tarjetas, las fichas de detalle y el recorrido hacia la reserva.
        </p>
      </div>
      <div className="mbl-learn-card">
        <span className="mbl-learn-card__num mbl-learn-card__num--thea">03</span>
        <p className="mbl-learn-card__title">Una interfaz coherente necesita algo más que buenas decisiones visuales</p>
        <p className="mbl-learn-card__body">
          Construir una identidad visual fue solo una parte del trabajo. También tuve que traducirla en reglas de tipografía, espaciado, composición y componentes reutilizables, <span className="mbl-accent-teal">para que las decisiones mantuvieran su sentido a lo largo del producto.</span>
        </p>
        <p className="mbl-learn-card__body" style={{ marginTop: 8 }}>
          Las pruebas me recordaron, además, que diseñar un recorrido desde mi propia perspectiva no basta: es necesario observar cómo lo interpretan otras personas y distinguir entre las dificultades del prototipo y las de la experiencia diseñada.
        </p>
      </div>

      <p className="mbl-thea-lead" style={{ marginTop: 44, marginBottom: 20 }}>
        Diseñar con sentido es conectar las decisiones.
      </p>
      <p className="mbl-body">
        En Theaveling, aprendí a mirar más allá de las pantallas: entender qué necesitaba resolver el producto, decidir cómo debía funcionar y cuidar cómo se expresaba cada decisión en la interfaz.
      </p>
      <p className="mbl-body" style={{ color: '#2ECCA6' }}>
        Porque el detalle importa, pero importa todavía más cuando responde a algo.
      </p>
      <p className="mbl-body" style={{ marginTop: 44, color: 'rgba(255,255,255,0.8)' }}>
        El proceso completo, paso a paso, desde la primera entrevista hasta la última decisión de interfaz.
      </p>
      <a
        href="https://app.notion.com/p/Theaveling-3ecf6a9b19048018b9a9dc3c7eead8e3"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--case"
        style={{ marginTop: 20, marginLeft: 0, marginRight: 'auto' }}
      >
        <span className="mbl-btn__label">Documentación</span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>

      <p className="mbl-body" style={{ fontSize: 26, fontWeight: 400, color: '#FFFFFF', marginTop: 64, textAlign: 'center' }}>
        Hay más por acá.
      </p>
      <p className="mbl-body" style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: 8, textAlign: 'center' }}>
        Mismo enfoque, otro contexto, otras decisiones.
      </p>

      <div className="mbl-mini-cards">
        <div className="mbl-mini-card" onClick={() => onOpenCase('beacon')}>
          <img src={cardBeaconMini} alt="Beacon" className="mbl-mini-card__img" />
          <div className="mbl-mini-card__body">
            <p className="mbl-mini-card__tags">Investigación UX ✳ Estrategia de Producto ✳ Producto SaaS ✳ Desarrollo con IA aplicada</p>
            <p className="mbl-mini-card__name">Beacon</p>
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
            <p className="mbl-mini-card__name">Bitácora Huella</p>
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
   HUELLA — contenido del caso de estudio
   ============================================================ */
function HuellaContent({ huellaLogoFrame, anchorRef }) {
  const huellaLogoFrames = [huellaLogo1, huellaLogo2, huellaLogo3, huellaLogo4, huellaLogo5]
  const logoSectionRef = React.useRef(null)
  const [logoVisible, setLogoVisible] = React.useState(false)

  React.useEffect(() => {
    const el = logoSectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLogoVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.75 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <>
      <p className="mbl-body mbl-body--huella mbl-huella-sub" style={{ fontWeight: 500 }}>
        Retrospectiva del proceso de construcción: cómo una idea de producto fue tomando forma, encontrándose con decisiones, posibilidades y limitaciones reales.
      </p>

      {/* 00. Antes de empezar */}
      <h2 className="mbl-huella-section-label">00. Antes de empezar</h2>
      <p className="mbl-body mbl-body--huella">
        <span className="mbl-huella-accent">Había una idea, una intención y muchas posibilidades sobre la mesa.</span>
      </p>
      <p className="mbl-body mbl-body--huella">
        Huella buscaba facilitar el encuentro entre personas y animales perdidos o en adopción. Cuando me compartieron la propuesta, todavía había varias preguntas que no podíamos resolver simplemente diseñando una pantalla.
      </p>
      <p className="mbl-body mbl-body--huella">
        Algunas ideas necesitaban cambiar, otras tenían que aterrizarse y varias decisiones nos llevaron a conversar más de una vez sobre lo que realmente queríamos construir.
      </p>
      <p className="mbl-body mbl-body--huella" style={{ fontWeight: 500, color: '#2B8095' }}>
        Trabajé en este proyecto desde la investigación, la definición de la experiencia y el diseño de interfaz, en colaboración con otras personas de diseño y desarrollo.
      </p>
      <p className="mbl-body mbl-body--huella">
        Lo que sigue es un recorrido por algunas de esas conversaciones y decisiones. No necesariamente en el orden en que sucedieron, sino siguiendo las preguntas que fueron dando forma al proyecto.
      </p>

      {/* 00.1 Huella en imágenes */}
      <h2 className="mbl-huella-section-label">00.1. Huella, en imágenes</h2>
      <p className="mbl-body mbl-body--huella">
        Una pequeña postal del proyecto: producto, identidad y proceso.
      </p>
      <div
        ref={logoSectionRef}
        style={{
          display: 'flex',
          justifyContent: 'center',
          margin: '24px 0',
          opacity: logoVisible ? 1 : 0,
          transform: logoVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.85s ease 0.12s, transform 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.12s',
        }}
      >
        <img src="/Logo.svg" alt="Logo Huella" style={{ maxWidth: '100%', height: 'auto', display: 'block' }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, margin: '24px 0' }}>
        {[
          { src: '/Home.png', alt: 'Home Huella' },
          { src: '/Nuevo%20reporte.png', alt: 'Nuevo reporte Huella' },
        ].map((screen, i) => (
          <div key={i} style={{ position: 'relative', width: '100%' }}>
            <div
              style={{
                position: 'absolute',
                top: '3%',
                bottom: '3%',
                left: '5.8%',
                right: '5.8%',
                borderRadius: 20,
                overflow: 'hidden',
                background: '#F1F1F1',
                zIndex: 2,
              }}
            >
              <img src={screen.src} alt={screen.alt} style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center center', display: 'block' }} />
            </div>
            <img
              src={theaIphoneBezel}
              alt=""
              aria-hidden="true"
              style={{ position: 'relative', width: '100%', height: 'auto', display: 'block', pointerEvents: 'none', zIndex: 5 }}
            />
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'start', margin: '24px 0' }}>
        <div>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: 13, color: '#1D1B20', margin: 0 }}>Colores</p>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 400, fontSize: 9, color: '#4A474D', margin: '2px 0 8px', lineHeight: 1.3 }}>
            Paleta base, estados y semáforo
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 5 }}>
            {[
              { name: 'Azul Confianza', hex: '#2B8095' },
              { name: 'Azul Calma', hex: '#2B8095', swatch: 'rgba(43,128,149,0.2)' },
              { name: 'Azul Lealtad', hex: '#1D5766' },
              { name: 'Morado Zoomies', hex: '#A64ADC' },
              { name: 'Blanco Hogar', hex: '#F1F1F1', border: true },
              { name: 'Negro Hocico', hex: '#1D1B20' },
              { name: 'Gris Bigote', hex: '#56555A' },
              { name: 'Gris Siamés', hex: '#8E8E93' },
              { name: 'Gris Suave', hex: '#8E8E93', swatch: 'rgba(142,142,147,0.2)', border: true },
              { name: 'Blanco Algodón', hex: '#FDFDFD', border: true },
              { name: 'Semáforo rojo', hex: '#F8390C' },
              { name: 'Semáforo amarillo', hex: '#F9D111' },
              { name: 'Semáforo verde', hex: '#24AD64' },
            ].map((c, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '1',
                    borderRadius: 8,
                    background: c.swatch || c.hex,
                    border: c.border ? '1px solid rgba(29,27,32,0.12)' : 'none',
                  }}
                />
                <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: 7.5, color: '#1D1B20', marginTop: 3, lineHeight: 1.15 }}>{c.name}</span>
                <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 400, fontSize: 7, color: '#8E8E93', lineHeight: 1.15 }}>{c.hex}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ overflow: 'hidden', borderRadius: 10 }}>
          <img src={huellaContrasteAhora} alt="Contraste de accesibilidad" style={{ width: '100%', height: 'auto', display: 'block', marginTop: '-15%' }} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'start', margin: '16px 0 28px' }}>
        <div style={{ zoom: 0.52, marginTop: 22 }}>
          <HuellaCommentCard width={320} pinStyle={{ top: '-34px', right: '8px' }} />
        </div>
        <div style={{ width: '100%', height: 115, position: 'relative' }}>
          <div style={{ transform: 'scale(0.31)', transformOrigin: 'top left', width: 'max-content' }}>
            <HuellaWhatsappCascade />
          </div>
        </div>
      </div>

      {/* 01. Primeras preguntas de alcance */}
      <h2 className="mbl-huella-section-label" ref={anchorRef}>01. Primeras preguntas de alcance</h2>
      <p className="mbl-body mbl-body--huella">
        Cuando Kevin Maggio me compartió la idea de Huella, la propuesta todavía estaba en una etapa muy inicial. La intención era crear una aplicación que ayudara con el rescate y la adopción de mascotas.
      </p>
      <p className="mbl-body mbl-body--huella">
        Mi primera reacción genuina fue preguntarme <span style={{ fontWeight: 500, color: '#2B8095' }}>por qué esta aplicación tendría sentido si ya existen las redes sociales, las cuales están llenas de publicaciones para ayudar a solucionar esto.</span> O eso creía yo; la realidad distaba bastante de eso.
      </p>
      <p className="mbl-body mbl-body--huella">
        Aunque todavía no tenía una respuesta clara, eso me llevó a la pregunta principal antes de empezar a diseñar: <span style={{ fontWeight: 500, color: '#2B8095' }}>¿dónde estaba realmente la oportunidad de Huella?</span>
      </p>

      {/* 02. Investigación y definición */}
      <h2 className="mbl-huella-section-label">02. Investigación y definición</h2>
      <p className="mbl-body mbl-body--huella">
        Para entender mejor las situaciones que Huella quería atender, realicé una investigación exploratoria que combinó encuestas, entrevistas y análisis de otras soluciones.
      </p>
      <p className="mbl-body mbl-body--huella">
        La intención era dejar de pensar únicamente desde lo que imaginábamos que podía necesitar una persona y acercarnos a experiencias reales: <span style={{ fontWeight: 500, color: '#2B8095' }}>qué sucedía cuando alguien encontraba un animal, cómo intentaba ayudarlo y qué dificultades aparecían durante ese proceso.</span>
      </p>
      <p className="mbl-body mbl-body--huella" style={{ fontWeight: 500, color: '#2B8095' }}>
        La investigación incluyó:
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8, marginBottom: 16 }}>
        {[
          'Seis entrevistas',
          'Una encuesta con 17 respuestas de distintas localidades de Argentina',
          'Un benchmark de productos relacionados con la búsqueda y recuperación de mascotas',
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <img src="/check.svg" alt="" style={{ width: 16, height: 16, flexShrink: 0, marginTop: 5 }} />
            <p className="mbl-body mbl-body--huella" style={{ margin: 0 }}>{item}</p>
          </div>
        ))}
      </div>

      {/* 02.1. Hallazgos de investigación */}
      <h3 className="mbl-huella-subsection-label">02.1. Hallazgos de investigación</h3>
      <p className="mbl-body mbl-body--huella">
        Una de las primeras cosas que apareció fue que encontrar un animal perdido o en situación de calle no era una experiencia excepcional para las personas consultadas.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, margin: '24px 0' }}>
        {[
          '16 de 17 participantes habían encontrado alguna vez un perro o gato perdido o en situación de calle.',
          '16 de 17 consideraban que resolver esa situación era muy o algo difícil.',
          'Las 17 personas señalaron ayudar al animal como una de sus principales motivaciones.',
        ].map((finding, i) => (
          <motion.div
            key={finding}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: i * 0.12, ease: 'easeOut' }}
            style={{
              position: 'relative',
              background: '#FFFFFF',
              borderRadius: 16,
              boxShadow: '0 6px 20px rgba(29,27,32,0.12)',
              padding: '28px 20px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 300,
              fontSize: 16,
              lineHeight: 1.6,
              color: '#1D1B20',
            }}
          >
            {finding.split(/(16|17)/g).map((part, partIndex) => (
              part === (i < 2 ? '16' : '17')
                ? <span key={partIndex} style={{ fontWeight: 500, color: '#2B8095' }}>{part}</span>
                : part
            ))}
            <img src="/luz.png" alt="" aria-hidden="true" style={{ position: 'absolute', top: -10, right: -10, width: 42, height: 42, objectFit: 'contain', pointerEvents: 'none' }} />
          </motion.div>
        ))}
      </div>
      <p className="mbl-body mbl-body--huella">
        También aparecieron necesidades bastante concretas alrededor de la información. Las personas no solo querían poder identificar al animal mediante una fotografía, sino conocer la zona donde había sido encontrado y entender qué estaba sucediendo con el caso.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, margin: '16px 0 24px' }}>
        {[
          { text: 'La descripción fue mencionada por 14 participantes.', image: '/descripcion.png', alt: 'Icono de descripción' },
          { text: 'La fotografía fue mencionada por 17 participantes.', image: '/fotografia.png', alt: 'Icono de fotografía' },
          { text: 'La ubicación fue mencionada por 15 participantes.', image: '/ubicacion.png', alt: 'Icono de ubicación' },
          { text: '10 personas consideraron imprescindible conocer el estado del reporte.', image: '/estado.png', alt: 'Icono del estado del reporte' },
        ].map((item, i) => (
          <motion.div
            key={item.image}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, delay: i * 0.12, ease: 'easeOut' }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: '#FFFFFF',
              borderRadius: 14,
              boxShadow: '0 4px 16px rgba(29,27,32,0.08)',
              padding: '14px 16px',
            }}
          >
            <img src={item.image} alt={item.alt} style={{ width: 32, height: 32, objectFit: 'contain', flexShrink: 0 }} />
            <p className="mbl-body mbl-body--huella" style={{ margin: 0 }}>{item.text}</p>
          </motion.div>
        ))}
      </div>
      <p className="mbl-body mbl-body--huella" style={{ fontWeight: 500, color: '#2B8095' }}>
        Más que una necesidad de publicar por publicar, empezaba a aparecer la importancia de reunir información útil y fácil de consultar.
      </p>
      <a
        href="https://app.notion.com/p/Huella-Investigaci-n-de-usuarios-405f6a9b19048011a4f7ecca1b6b1a90?source=copy_link"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--sm"
        style={{ marginTop: 12, marginBottom: 24, marginLeft: 0, marginRight: 'auto' }}
      >
        <span className="mbl-btn__label">Investigación de usuarios</span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>

      {/* 02.2. La oportunidad de Huella */}
      <h3 className="mbl-huella-subsection-label">02.2. La oportunidad de Huella</h3>
      <p className="mbl-body mbl-body--huella">
        Volví a esa pregunta que me había hecho al principio: <span style={{ fontWeight: 500, color: '#2B8095' }}>¿por qué crear una aplicación si las redes sociales ya permiten compartir este tipo de situaciones?</span>
      </p>
      <p className="mbl-body mbl-body--huella" style={{ fontWeight: 500, color: '#2B8095' }}>
        La investigación me ayudó a mirar esa pregunta desde otro lugar.
      </p>
      <p className="mbl-body mbl-body--huella">
        Quizás la oportunidad no estaba en conseguir llegar a todo el mundo, sino en ofrecer un espacio especializado donde la información tuviera una estructura y un propósito más claros.
      </p>
      <p className="mbl-body mbl-body--huella">
        Una publicación en una red social puede perderse entre muchos otros contenidos. En cambio, un aviso en el tablero de una veterinaria puede llegar a menos personas, pero a personas que probablemente tengan un interés más cercano en esa situación que un aviso en una plaza central que está lleno de personas.
      </p>
      <p className="mbl-body mbl-body--huella">
        Esa fue una de las ideas que empezó a orientar la propuesta: <span style={{ fontWeight: 500, color: '#2B8095' }}>no competir necesariamente por masividad, sino facilitar que quienes quieren ayudar puedan encontrar información relevante y entender qué está pasando.</span>
      </p>

      {/* 02.3. Ajuste de la propuesta y alcance */}
      <h3 className="mbl-huella-subsection-label">02.3. Ajuste de la propuesta y alcance</h3>
      <p className="mbl-body mbl-body--huella">
        Los hallazgos nos dieron una dirección, pero también abrieron nuevas preguntas. Ya no se trataba solamente de pensar cómo reunir publicaciones en un mismo lugar, <span style={{ fontWeight: 500, color: '#2B8095' }}>sino de explorar qué podía ofrecer Huella para que esa información fuera útil, confiable y permitiera seguir el desarrollo de cada situación.</span>
      </p>
      <p className="mbl-body mbl-body--huella">
        La propuesta inicial contemplaba distintos escenarios relacionados con el rescate y la adopción animal. Sin embargo, cada uno implicaba necesidades, actores y responsabilidades diferentes. <span style={{ fontWeight: 500, color: '#2B8095' }}>Intentar cubrirlos todos desde el comienzo podía hacer que Huella tuviera un alcance difícil de definir y de sostener.</span>
      </p>
      <div style={{ position: 'relative', width: '100%', margin: '20px 0', borderRadius: 8, overflow: 'hidden' }}>
        <img src="/map.png" alt="Mapa de la estructura de Huella" style={{ width: '100%', height: 'auto', display: 'block' }} />
        <span style={{ position: 'absolute', left: 8, bottom: 8, fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 11, fontWeight: 400, lineHeight: 1.2, color: '#56555A', background: 'rgba(255,255,255,0.85)', padding: '4px 8px', borderRadius: 4 }}>
          Mapa de sitio anterior
        </span>
      </div>
      <p className="mbl-body mbl-body--huella">
        Había más posibilidades de las que podíamos abarcar.
      </p>
      <div style={{ width: '100%', margin: '16px 0 24px', background: '#FFFFFF', borderRadius: 8, boxShadow: '0 6px 20px rgba(29,27,32,0.12)', padding: 16, boxSizing: 'border-box' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 1fr)', gap: 12, paddingBottom: 12, borderBottom: '1px solid rgba(29,27,32,0.16)' }}>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: 15, lineHeight: 1.4, color: '#1D1B20', margin: 0 }}>
            Propuesta inicial
          </p>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: 15, lineHeight: 1.4, color: '#1D1B20', margin: 0 }}>
            Decisión de alcance
          </p>
        </div>
        <div>
          {[
            { item: 'Reportes de mascotas perdidas', decision: 'Se mantuvo.' },
            { item: 'Reportes de animales encontrados', decision: 'Se mantuvo.' },
            { item: 'Publicaciones para adopción', decision: 'Se mantuvo.' },
            { item: 'Conexión y colaboración directa con fundaciones', decision: 'Quedó fuera de la primera iteración.' },
            { item: 'Gestión de hogares temporales', decision: 'Quedó fuera de la primera iteración.' },
            { item: 'Atención de emergencias y rescate especializado', decision: 'Quedó fuera.' },
            { item: 'Incorporación de otras especies, especialmente fauna silvestre', decision: 'Se limitó el producto a perros y gatos.' },
          ].map(({ item, decision }, i) => (
            <div key={item} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 1fr)', gap: 12, padding: '12px 0', borderBottom: '1px solid rgba(29,27,32,0.1)' }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300, fontSize: 13, lineHeight: 1.45, color: '#1D1B20' }}>{item}</span>
              <span style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300, fontSize: 13, lineHeight: 1.45, color: '#56555A' }}>
                <span>
                  {decision}
                  {(i < 3 || i === 6) && <img src="/check.svg" alt="" aria-hidden="true" style={{ width: 14, height: 14, objectFit: 'contain', verticalAlign: 'middle', marginLeft: 6 }} />}
                  {i >= 3 && i < 6 && <img src="/equis.svg" alt="" aria-hidden="true" style={{ width: 13, height: 13, objectFit: 'contain', verticalAlign: 'middle', marginLeft: 6 }} />}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="mbl-body mbl-body--huella">
        No eran posibilidades que descartáramos por falta de interés. Algunas requerían coordinación con organizaciones externas, otras suponían gestionar condiciones de cuidado y seguimiento, y algunas implicaban conocimientos, protocolos y responsabilidades que excedían lo que podíamos asumir.
      </p>
      <p className="mbl-body mbl-body--huella">
        También estaban las condiciones reales del proyecto: el tiempo disponible, los recursos y la capacidad técnica y operativa del equipo.
      </p>
      <p className="mbl-body mbl-body--huella" style={{ fontWeight: 500, color: '#2B8095' }}>
        Reducir el alcance no significaba abandonar el propósito inicial, sino encontrar una forma de llevarlo a la práctica.
      </p>
      <p className="mbl-body mbl-body--huella">
        Así, la primera iteración se concentró en tres situaciones: <span style={{ fontWeight: 500, color: '#2B8095' }}>mascotas perdidas, animales encontrados y publicaciones de adopción.</span> Una propuesta más acotada, pero con una base sobre la que podíamos empezar a construir.
      </p>

      {/* 03. Diseño y desarrollo */}
      <h2 className="mbl-huella-section-label">03. Diseño y desarrollo: trabajo compartido</h2>
      <p className="mbl-body mbl-body--huella">
        Una vez que empezamos a llevar la propuesta a la interfaz, el trabajo con desarrollo no consistió en diseñar todas las pantallas y entregarlas al final.
      </p>
      <p className="mbl-body mbl-body--huella">
        Fuimos avanzando de manera progresiva. Compartíamos pantallas, explicábamos qué buscábamos resolver con cada decisión y conversábamos sobre cómo podía llevarse a cabo.
      </p>
      <p className="mbl-body mbl-body--huella">
        Kevin funcionaba como interlocutor entre ambos grupos: recibía preguntas del equipo de desarrollo, las llevaba al equipo de diseño y nos ayudaba a mantener esa comunicación.
      </p>
      <p className="mbl-body mbl-body--huella">
        Esto hizo que varias decisiones se discutieran mientras todavía estaban en desarrollo: algunas soluciones se mantenían, otras necesitaban ajustes y, en ciertos casos, teníamos que replantear cómo resolver una misma necesidad. <span style={{ fontWeight: 500, color: '#2B8095' }}>Estas conversaciones nos permitían anticipar condiciones técnicas y ajustar las propuestas antes de avanzar demasiado en soluciones que podían resultar difíciles de implementar.</span>
      </p>
      <motion.img
        src="/llamadav-optimized.jpg"
        alt="Videollamada de coordinación entre los equipos de diseño y desarrollo"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 12, marginTop: 16, marginBottom: 24 }}
      />

      {/* 04. De las ideas a la experiencia */}
      <h2 className="mbl-huella-section-label">04. De las ideas a la experiencia</h2>
      <p className="mbl-body mbl-body--huella">
        A medida que la propuesta fue tomando forma, empezamos a llevar esas decisiones a la experiencia. <span style={{ fontWeight: 500, color: '#2B8095' }}>Algunas necesidades tenían una respuesta más directa; otras nos llevaron a explorar distintas alternativas antes de encontrar una manera de resolverlas.</span>
      </p>
      <p className="mbl-body mbl-body--huella">
        No todas las ideas podían materializarse tal como las habíamos imaginado. Entre lo que queríamos ofrecer y lo que podíamos construir, algunas soluciones cambiaron, otras se simplificaron y algunas quedaron para más adelante.
      </p>

      <h3 className="mbl-huella-subsection-label">04.1. De la necesidad a la solución</h3>
      <p className="mbl-body mbl-body--huella">
        A partir de las necesidades identificadas, empezamos a explorar cómo podíamos traducirlas en funcionalidades concretas sin sumar complejidad innecesaria a la experiencia.
      </p>
      <div style={{ width: '100%', margin: '16px 0 20px', background: '#FFFFFF', borderRadius: 8, boxShadow: '0 6px 20px rgba(29,27,32,0.12)', padding: '16px 12px', boxSizing: 'border-box' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) 16px minmax(0, 0.9fr) 16px minmax(0, 1.2fr)', gap: 6, paddingBottom: 10, borderBottom: '1px solid rgba(29,27,32,0.16)' }}>
          <span style={{ gridColumn: '1', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: 12, lineHeight: 1.4, color: '#1D1B20' }}>Necesidad</span>
          <span style={{ gridColumn: '3', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: 12, lineHeight: 1.4, color: '#1D1B20' }}>Solución contemplada</span>
          <span style={{ gridColumn: '5', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, fontSize: 12, lineHeight: 1.4, color: '#1D1B20' }}>Adaptación</span>
        </div>
        <div>
          {[
            ['Facilitar la comunicación entre personas interesadas en un reporte', 'Chat privado', 'Comentarios dentro de las publicaciones.'],
            ['Generar confianza sobre quién publicaba', 'Validación de usuarios', 'Verificación mediante OTP y señal de usuario verificado.'],
            ['Consultar rápidamente qué sucedía con un caso', 'Información de seguimiento', 'Sistema visual de estados: Emergencia, Activo y Resuelto.'],
            ['Facilitar el acceso a la plataforma', 'Flujo de registro', 'Revisión y simplificación de los pasos, conservando la validación necesaria.']
          ].map((row, i) => (
            <div key={row[0]} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) 16px minmax(0, 0.9fr) 16px minmax(0, 1.2fr)', gap: 6, alignItems: 'center', padding: '12px 0', borderBottom: i < 3 ? '1px solid rgba(29,27,32,0.1)' : 'none' }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300, fontSize: 12, lineHeight: 1.5, color: '#1D1B20' }}>{row[0]}</span>
              <img src="/flecha.svg" alt="" aria-hidden="true" style={{ width: 16, height: 12, objectFit: 'contain' }} />
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300, fontSize: 12, lineHeight: 1.5, color: '#1D1B20' }}>{row[1]}</span>
              <img src="/flecha.svg" alt="" aria-hidden="true" style={{ width: 16, height: 12, objectFit: 'contain' }} />
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 300, fontSize: 12, lineHeight: 1.5, color: '#1D1B20' }}>{row[2]}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="mbl-body mbl-body--huella">
        Algunas de estas decisiones surgieron de las conversaciones con desarrollo; otras, de revisar cómo podía funcionar la experiencia sin convertir cada necesidad en un proceso demasiado complejo.
      </p>
      <p className="mbl-body mbl-body--huella" style={{ fontWeight: 500, color: '#2B8095' }}>
        La intención no siempre era conservar la primera solución que imaginábamos, sino encontrar una forma de mantener lo que buscábamos conseguir.
      </p>

      <h3 className="mbl-huella-subsection-label">04.2. Dar contexto a cada reporte</h3>
      <p className="mbl-body mbl-body--huella">
        Una de las necesidades que quisimos llevar directamente a la interfaz fue poder reconocer rápidamente en qué situación se encontraba cada reporte.
      </p>
      <p className="mbl-body mbl-body--huella">
        A partir de eso surgió un sistema visual de estados, inspirado en un semáforo:
      </p>
      <div style={{ width: '100%', display: 'flex', gap: 10, marginTop: 16, marginBottom: 20 }}>
        {[
          { src: '/emergencia.svg', alt: 'Emergencia' },
          { src: '/activo.svg', alt: 'Activo' },
          { src: '/resuelto.svg', alt: 'Resuelto' }
        ].map(({ src, alt }, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
            style={{ flex: '1 1 0', minWidth: 0, borderRadius: '9% / 8%', overflow: 'hidden', boxShadow: '0 8px 20px rgba(29,27,32,0.2)' }}
          >
            <img src={src} alt={alt} loading="lazy" decoding="async" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </motion.div>
        ))}
      </div>
      <p className="mbl-body mbl-body--huella">
        La intención era que una persona pudiera reconocer el estado de un caso sin tener que leer toda su descripción. No era solamente una decisión visual: buscábamos que la interfaz ayudara a organizar la información y a orientar la atención.
      </p>
      <p className="mbl-body mbl-body--huella" style={{ fontWeight: 500, color: '#2B8095' }}>
        En este punto, era importante diferenciar la identificación de situaciones prioritarias de ofrecer un servicio de atención veterinaria o gestión de emergencias. Esto último no formaba parte del alcance que podíamos asumir.
      </p>
      <p className="mbl-body mbl-body--huella">
        Los tonos también se fueron revisando durante el proceso para mantener coherencia con la identidad de Huella y mejorar su legibilidad.
      </p>

      <h3 className="mbl-huella-subsection-label">04.3. Una identidad que también se construía</h3>
      <p className="mbl-body mbl-body--huella" style={{ fontWeight: 500, color: '#2B8095' }}>
        La identidad visual fue tomando forma mientras empezábamos a aplicarla en la interfaz.
      </p>
      <p className="mbl-body mbl-body--huella">
        Nam desarrolló el logo y la paleta cromática. Junto con Alejandra, exploramos la tipografía: comenzamos con Poppins y posteriormente incorporamos Manrope para darle mayor variedad a la interfaz.
      </p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 10,
          marginTop: 14,
          marginBottom: 20
        }}
      >
        <div style={{ background: '#FFFFFF', borderRadius: 12, padding: '14px 12px', boxShadow: '0 4px 14px rgba(29, 27, 32, 0.08)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: 28, lineHeight: 1.1, color: '#1D1B20' }}>Aa</span>
          <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: 13, color: '#2B8095' }}>Poppins</span>
          <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 400, fontSize: 11, lineHeight: 1.4, color: '#56555A' }}>Titulares, botones y estados</span>
        </div>
        <div style={{ background: '#FFFFFF', borderRadius: 12, padding: '14px 12px', boxShadow: '0 4px 14px rgba(29, 27, 32, 0.08)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: 28, lineHeight: 1.1, color: '#1D1B20' }}>Aa</span>
          <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: 13, color: '#2B8095' }}>Manrope</span>
          <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 400, fontSize: 11, lineHeight: 1.4, color: '#56555A' }}>Cuerpo, perfiles y formularios</span>
        </div>
      </motion.div>
      <p className="mbl-body mbl-body--huella">
        Al llevar los colores a los componentes, identificamos que algunas combinaciones necesitaban ajustes para mejorar su legibilidad y accesibilidad. Revisamos tonos específicos sin perder la esencia cromática que buscábamos para Huella.
      </p>
      <div style={{ display: 'flex', flexDirection: 'row', gap: 12, marginTop: 16, marginBottom: 20, justifyContent: 'space-between', alignItems: 'center' }}>
        {[
          { src: '/uno.svg', alt: 'Muestra de color uno' },
          { src: '/dos.svg', alt: 'Muestra de color dos' },
          { src: '/tres.svg', alt: 'Muestra de color tres' },
          { src: '/cuatro.svg', alt: 'Muestra de color cuatro' }
        ].map(({ src, alt }, i) => (
          <motion.img
            key={src}
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0.2, filter: 'blur(6px)', scale: 0.96 }}
            whileInView={{
              opacity: 1,
              filter: 'blur(0px)',
              scale: i === 0 ? [0.96, 1, 1, 0.72] : 1
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={i === 0
              ? {
                  opacity: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                  filter: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 2.1, times: [0, 0.357, 0.65, 1], ease: [0.22, 1, 0.36, 1] }
                }
              : { duration: 0.75, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: '22%', maxWidth: 76, height: 'auto', display: 'block' }}
          />
        ))}
      </div>
      <p className="mbl-body mbl-body--huella">
        También trabajamos sobre los colores del sistema de estados, revisando algunas sugerencias iniciales para que funcionaran mejor dentro de la interfaz.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 16, marginBottom: 20, alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', flexDirection: 'row', gap: 28, justifyContent: 'flex-start', alignItems: 'center' }}>
          {[
            { color: '#EB5F3E', label: 'Sugerencia inicial rojo' },
            { color: '#FFDC34', label: 'Sugerencia inicial amarillo' },
            { color: '#55BAA8', label: 'Sugerencia inicial verde' }
          ].map(({ color, label }, i) => (
            <motion.div
              key={color}
              aria-label={label}
              initial={{ opacity: 0.2, filter: 'blur(6px)', scale: 0.96 }}
              whileInView={{
                opacity: 1,
                filter: 'blur(0px)',
                scale: 1
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: 44, height: 44, borderRadius: 10, backgroundColor: color, border: '1px solid rgba(29, 27, 32, 0.08)', flexShrink: 0 }}
            />
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'row', gap: 16, justifyContent: 'flex-start', alignItems: 'center' }}>
          {[
            { color: '#F8390C', label: 'Semáforo rojo' },
            { color: '#F9D111', label: 'Semáforo amarillo' },
            { color: '#24AD64', label: 'Semáforo verde' }
          ].map(({ color, label }, i) => (
            <motion.div
              key={color}
              aria-label={label}
              initial={{ opacity: 0.2, filter: 'blur(6px)', scale: 0.96 }}
              whileInView={{
                opacity: 1,
                filter: 'blur(0px)',
                scale: 1
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.55 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: 64, height: 64, borderRadius: 14, backgroundColor: color, border: '1px solid rgba(29, 27, 32, 0.08)', flexShrink: 0 }}
            />
          ))}
        </div>
      </div>
      <p className="mbl-body mbl-body--huella" style={{ fontWeight: 500, color: '#2B8095' }}>
        Más que definir una identidad y aplicarla sin cambios, fue un proceso de adaptación entre lo visual y las necesidades concretas del producto.
      </p>
      <div style={{ width: '100%', marginTop: 12, marginBottom: 24 }}>
        <iframe
          title="Design System de Huella en Figma"
          style={{ border: '1px solid rgba(0, 0, 0, 0.1)', borderRadius: 8, width: '100%', height: 320, display: 'block' }}
          src="https://embed.figma.com/design/KphzvE2hPhFfBZrAZkx2k2/Huella?node-id=1826-1180&embed-host=share"
          allowFullScreen
        />
      </div>

      <h3 className="mbl-huella-subsection-label">04.4. De la estructura a los flujos</h3>
      <p className="mbl-body mbl-body--huella">
        Con el alcance más definido, empezamos a darle forma a las principales experiencias de Huella. La plataforma debía responder a tres situaciones:
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12, width: '100%', maxWidth: 260, margin: '20px auto 24px' }}>
        {[
          { number: '01', situation: 'Perdí a mi mascota', action: 'Recuperar', image: '/lupa.png', alt: 'Icono de lupa' },
          { number: '02', situation: 'Encontré un animal', action: 'Reportar', image: '/pin.png', alt: 'Icono de pin' },
          { number: '03', situation: 'Doy en adopción', action: 'Encontrar', suffix: ' un hogar', image: '/mascotas.png', alt: 'Icono de mascota' }
        ].map(({ number, situation, action, suffix, image, alt }, i) => (
          <motion.div
            key={number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', gap: 4, minWidth: 0, boxSizing: 'border-box', padding: '14px 14px', background: '#FFFFFF', borderRadius: 12, boxShadow: '0 6px 18px rgba(29,27,32,0.1)', textAlign: 'left', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 13.5, lineHeight: 1.35, color: '#1D1B20' }}
          >
            <img src={image} alt={alt} style={{ position: 'absolute', top: -8, right: 8, width: 34, height: 34, objectFit: 'contain', pointerEvents: 'none' }} />
            <span style={{ alignSelf: 'flex-start', fontWeight: 600, fontSize: 18, color: '#2B8095' }}>{number}</span>
            <span style={{ fontWeight: 400 }}>{situation}</span>
            <span style={{ fontWeight: 400, color: '#2B8095' }}>
              {action}{suffix}
            </span>
          </motion.div>
        ))}
      </div>
      <p className="mbl-body mbl-body--huella">
        Cada una implicaba necesidades diferentes, pero compartían una misma base: <span style={{ fontWeight: 500, color: '#2B8095' }}>facilitar la publicación y consulta de información, ayudar a identificar cada animal y permitir que las personas entendieran qué estaba sucediendo con el reporte.</span>
      </p>
      <p className="mbl-body mbl-body--huella">
        A partir de esa estructura, fuimos trabajando en las pantallas, los recorridos y los componentes que daban forma a esas experiencias.
      </p>
      <p className="mbl-body mbl-body--huella">
        Lo que comenzó como una serie de necesidades y decisiones fue tomando forma en una experiencia que ya podíamos recorrer, revisar y discutir.
      </p>

      {/* 05. Hasta dónde llegó Huella */}
      <h2 className="mbl-huella-section-label">05. Hasta dónde llegó Huella</h2>
      <h3 className="mbl-huella-subsection-label">05.1. Lo que tomó forma</h3>
      <p className="mbl-body mbl-body--huella">
        Huella llegó a convertirse en una propuesta definida, con sus principales recorridos, decisiones de diseño y una experiencia que ya podíamos recorrer. Lo que comenzó como una idea fue tomando forma hasta convertirse en algo concreto.
      </p>
      <p className="mbl-body mbl-body--huella" style={{ fontWeight: 500, color: '#2B8095' }}>
        Así es como las decisiones fueron tomando forma en la experiencia.
      </p>
      <div style={{ width: '100%', maxWidth: 280, height: 594, margin: '24px auto', display: 'flex', justifyContent: 'center', overflow: 'hidden', borderRadius: 32, border: '8px solid #185360', boxShadow: '0 10px 28px rgba(29, 27, 32, 0.16)', background: '#F1F1F1', padding: 0, boxSizing: 'border-box' }}>
        <iframe
          title="Prototipo de Huella en Figma"
          width="264"
          height="578"
          scrolling="no"
          src="https://embed.figma.com/proto/KphzvE2hPhFfBZrAZkx2k2/Huella?node-id=1674-1179&viewport=322%2C186%2C0.05&scaling=contain&content-scaling=fixed&starting-point-node-id=1674%3A1179&page-id=11%3A2&embed-host=share&hide-ui=1&hotspot-hints=0"
          allowFullScreen
          style={{ border: 'none', width: '100%', height: '100%' }}
        />
      </div>

      <h3 className="mbl-huella-subsection-label">05.2. Lo que no llegó a continuar</h3>
      <p className="mbl-body mbl-body--huella">
        Tener una propuesta definida no significaba que el proyecto estuviera listo para continuar. Con el tiempo, la disponibilidad, la coordinación y las condiciones necesarias para seguir trabajando dejaron de coincidir. Huella perdió continuidad y varias de las ideas que habíamos planteado no llegaron a materializarse.
      </p>

      <h3 className="mbl-huella-subsection-label">05.3. Lo que me dejó construir Huella</h3>
      <p className="mbl-body mbl-body--huella">
        Huella me permitió entender que diseñar un producto va incluso más allá de encontrar una solución. También implica cuestionar lo que parece evidente, tomar decisiones con lo que tenemos y reconocer qué hace falta para que una idea pueda llevarse adelante.
      </p>
      <p className="mbl-body mbl-body--huella" style={{ fontWeight: 500, color: '#2B8095' }}>
        No todo depende del diseño, pero el diseño también consiste en entender esas condiciones.
      </p>

      <p className="mbl-body mbl-body--huella" style={{ fontWeight: 500, marginTop: 40 }}>
        El proceso detrás de Huella.
      </p>
      <p className="mbl-body mbl-body--huella">
        Investigación, decisiones, alcance y todo lo que quedó documentado durante el proyecto.
      </p>
      <a
        href="https://app.notion.com/p/Huella-Research-y-Decisiones-de-Producto-3fff6a9b1904803ebd04e31886876555?source=copy_link"
        target="_blank"
        rel="noopener noreferrer"
        className="mbl-btn mbl-btn--sm"
        style={{ marginTop: 12, marginBottom: 24, marginLeft: 0, marginRight: 'auto' }}
      >
        <span className="mbl-btn__label">Documentación</span>
        <span className="mbl-btn__circle">
          <BtnArrow />
        </span>
      </a>

      <p className="mbl-body" style={{ fontSize: 26, fontWeight: 400, color: '#1D1B20', marginTop: 64, textAlign: 'center' }}>
        Hay más por acá.
      </p>
      <p className="mbl-body" style={{ fontSize: 14, color: 'rgba(29,27,32,0.5)', marginTop: 8, textAlign: 'center' }}>
        Mismo enfoque, otro contexto, otras decisiones.
      </p>

      <div className="mbl-mini-cards">
        <div className="mbl-mini-card" onClick={() => onOpenCase('beacon')}>
          <img src={cardBeaconMini} alt="Beacon" className="mbl-mini-card__img" />
          <div className="mbl-mini-card__body">
            <p className="mbl-mini-card__tags">Investigación UX ✳ Estrategia de Producto ✳ Producto SaaS ✳ Desarrollo con IA aplicada</p>
            <p className="mbl-mini-card__name">Beacon</p>
            <div className="mbl-mini-card__cta">
              <span>Ver caso de estudio</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ display: 'block', flexShrink: 0 }}>
                <path d="M2 7H12M12 7L8 3M12 7L8 11" stroke="rgba(26,26,26,0.6)" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        <div className="mbl-mini-card" onClick={() => onOpenCase('theaveling')}>
          <img src={cardTheavelingMini} alt="Theaveling" className="mbl-mini-card__img" />
          <div className="mbl-mini-card__body">
            <p className="mbl-mini-card__tags">Investigación UX ✳ Estrategia de Producto ✳ Producto B2C</p>
            <p className="mbl-mini-card__name">Theaveling</p>
            <div className="mbl-mini-card__cta">
              <span>Ver caso de estudio</span>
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
