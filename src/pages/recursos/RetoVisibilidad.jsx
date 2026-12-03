import { useState } from 'react'
import { CLIENT, whatsappLink } from '../../config/client.js'
import { Reveal, Photo, Btn, Folder, Polaroid } from '../../components/rebel/Blocks.jsx'
import { Sparkle } from '../../components/rebel/Objects.jsx'

/**
 * Landing · Reto gratuito "Luces. Cámara. Visibilidad."
 * Mismo sistema visual que el resto de la web (r-*), con identidad propia:
 * todo va dentro de .r-butter, que cambia el acento fucsia por butter yellow.
 * Copy: PDF "Landing Page Luces. Cámara. Visibilidad." de Roberta (sin tocar).
 */

const ACCESS = '#acceso'
const CTA_LABEL = '→ Quiero mi acceso gratis'
const reto = CLIENT.freebies.reto

const QUOTES = [
  '«Esto ya lo ha dicho otra persona».',
  '«Hoy tengo mala cara, mejor mañana».',
  '«¿Y si parezco demasiado intensa?».',
  '«No sé si esto le va a interesar a alguien».',
  '«Lo guardo y ya lo grabaré cuando me sienta inspirada».',
]

const DAYS = [
  ['Día 1', 'Presencia', 'me muestro'],
  ['Día 2', 'Voz', 'hablo con mis propias palabras'],
  ['Día 3', 'Talento', 'enseño cómo pienso'],
  ['Día 4', 'Liderazgo', 'marco una dirección'],
  ['Día 5', 'Convicción', 'sostengo lo que creo'],
  ['Día 6', 'Diversión', 'me permito jugar'],
  ['Día 7', 'Escenario', 'ocupo mi espacio'],
]

const FOR_YOU = [
  'Tienen muchísimo que aportar, pero en su perfil enseñan solo una pequeña parte.',
  'Publican contenido educativo y aun así sienten que no se diferencian.',
  'Quieren mostrarse más, aunque hablar a cámara todavía les da un poco de vértigo.',
  'Están cansadas de copiar fórmulas que no encajan con su personalidad y quieren entender la estrategia de lo que publican.',
]

const NOT_FOR_YOU = [
  'Buscas trucos para hacerte viral en una semana.',
  'No vas a reservar un rato cada día, durante siete días, para crear y publicar.',
  'Prefieres seguir esperando a sentirte inspirada para aparecer.',
]

function SignupForm() {
  const [sent, setSent] = useState(false)

  // Sin herramienta de email configurada → WhatsApp con los datos
  const onSubmit = e => {
    if (reto.formAction) return
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const msg = `${reto.whatsappMessage} Me llamo ${data.get('name')} y mi email es ${data.get('email')}.`
    window.open(whatsappLink(msg), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <form className="rv-form" action={reto.formAction || undefined} method="post" onSubmit={onSubmit}>
      <label className="rv-field">
        <span className="rv-field__label">Nombre</span>
        <input className="rv-input" type="text" name="name" autoComplete="given-name" required />
      </label>
      <label className="rv-field">
        <span className="rv-field__label">Email</span>
        <input className="rv-input" type="email" name="email" autoComplete="email" required />
      </label>
      <button type="submit" className="r-btn r-btn--dark rv-form__btn">{CTA_LABEL}</button>
      <label className="rv-consent">
        <input type="checkbox" name="privacy" required />
        <span>He leído y acepto la <a href="/politica-de-privacidad">política de privacidad</a>.</span>
      </label>
      {sent && <p className="rv-form__sent" role="status">¡Gracias! Termina tu inscripción en la ventana de WhatsApp.</p>}
    </form>
  )
}

export default function RetoVisibilidad() {
  return (
    <div className="r-butter">
      {/* 1 · Hero */}
      <section className="r-sec r-dark rv-hero">
        <div className="r-wrap rv-hero__grid">
          <div className="rv-hero__copy">
            <Reveal><p className="rv-eyebrow">Reto gratuito · 7 días · 7 piezas de contenido</p></Reveal>
            <Reveal delay={80}>
              <h1 className="rv-title">
                <span className="rv-title__script">
                  <span className="rv-script">Luces.</span>
                  <span className="rv-script rv-script--cream">Cámara.</span>
                </span>
                <span className="rv-outline">Visibilidad.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="rv-lead">Para emprendedoras que saben mucho, trabajan muy bien y en Instagram se muestran solo a medias. Siete días para que tu audiencia vea por fin quién está detrás de tu marca.</p>
            </Reveal>
            <Reveal delay={220} style={{ marginTop: '34px' }}>
              <Btn href={ACCESS} variant="pink">{CTA_LABEL}</Btn>
            </Reveal>
          </div>
          <div className="rv-hero__media">
            <Photo src={CLIENT.photos.retoSonrisa} alt={`${CLIENT.legalName} sonriendo con la barbilla apoyada en la mano`} position="50% 28%" className="rv-hero__photo" />
          </div>
        </div>
      </section>

      {/* 2 · El problema */}
      <section className="r-sec r-light rv-pad">
        <div className="r-wrap rv-narrow">
          <Reveal><h2 className="r-display r-md">Seguramente alguna de estas frases te suena:</h2></Reveal>
          <ul className="rv-quotes">
            {QUOTES.map((q, i) => (
              <Reveal as="li" key={q} delay={i * 80} className="rv-quote"><span>{q}</span></Reveal>
            ))}
          </ul>
          <Reveal delay={120}>
            <p className="r-display r-lg rv-statement">Mientras tanto, tu carpeta de reels guardados crece y tu perfil sigue igual.</p>
          </Reveal>
        </div>
      </section>

      <section className="r-sec r-dark rv-pad r-rule-top">
        <div className="r-wrap rv-narrow">
          <Reveal className="rv-big-copy">
            <p>Tienes conocimiento, experiencia y una manera muy tuya de trabajar. Pero quien entra en tu perfil encuentra contenido correcto, útil, bonito… y bastante intercambiable con el de cualquier otra profesional de tu sector.</p>
            <p>Pasas más tiempo mirando cómo comunican otras que comunicando tú. Y cuando escuchas tantas voces, llega un momento en que cuesta distinguir la tuya.</p>
            <p className="r-pink">El resultado es un contenido técnicamente bien hecho que pasa desapercibido. Y una audiencia que sabe a qué te dedicas, pero no tiene ni idea de cómo eres.</p>
          </Reveal>
        </div>
      </section>

      {/* 3 · La propuesta */}
      <section className="r-sec r-light" style={{ borderTop: '1px solid var(--primary)' }}>
        <div className="r-split r-split--ruled">
          <div className="rv-split-copy">
            <Reveal><h2 className="r-display r-md">¿Y si durante 7 días dejaras de guardar ideas ajenas y empezaras a publicar las tuyas?</h2></Reveal>
            <Reveal delay={120} className="r-body-copy" style={{ marginTop: '36px' }}>
              <p>Durante una semana voy a ser tu estratega de contenido. Cada día te doy una pieza concreta, con su gancho, su formato y la intención que hay detrás, para que pases de pensar qué podrías publicar a publicarlo.</p>
              <p><strong>Siete piezas. Siete cualidades de una marca visible. Y un último día en el que subes a tu propio escenario.</strong></p>
            </Reveal>
            <Reveal delay={180} style={{ marginTop: '40px' }}><Btn href={ACCESS} variant="dark">{CTA_LABEL}</Btn></Reveal>
          </div>
          <div className="rv-split-media">
            <Polaroid src={CLIENT.photos.retoSelfie} rotate={5} position="50% 18%" />
          </div>
        </div>
      </section>

      {/* 4 · Cómo trabajo */}
      <Folder tab="Cómo trabajo">
        <h2 className="r-display rv-folder-title">Quien me conoce sabe que a mí me interesa el porqué de cada publicación.</h2>
        <p>Cada pieza del reto tiene una función muy concreta: unas trabajan la conexión, otras el posicionamiento, otras la percepción de tu talento o lo memorable que resulta tu marca. Vas a entender qué estás comunicando con cada una y qué puede provocar en quien la ve.</p>
        <p>Y como sé lo que remueve exponerse, también trabajamos lo de dentro: el compromiso para publicar aunque ese día no te apetezca, y la curiosidad para probar sin convertir cada post en un examen sobre tu valor profesional.</p>
        <p className="r-pink">Todo llega en formato audio training a través de un canal privado de Telegram. Le das al play, entiendes la pieza, la adaptas a tu negocio y la publicas.</p>
      </Folder>

      {/* 5 · La energía del reto */}
      <section className="r-sec r-dark r-grain r-grain--strong rv-pad" style={{ background: '#0d0d0d' }}>
        <div className="r-wrap" style={{ maxWidth: '1200px', position: 'relative', zIndex: 1 }}>
          <Reveal>
            <h2 className="r-display r-lg" style={{ maxWidth: '1050px' }}>
              El universo te estaba ofreciendo un asesor de marketing gratis. <span className="r-pink">Y tú ni caso.</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="r-body-copy rv-cols">
            <p>Hasta julio de 2027 tenemos a Júpiter en Leo, y te lo digo tal cual: es una energía maravillosa para cualquier marca que quiera ganar visibilidad. Júpiter expande todo lo que toca, y Leo va de expresarte, crear, disfrutar y dejarte ver. ¿Lo bajamos al marketing? Es el momento de sacar a la luz todo eso que ya tienes dentro y que todavía no estás enseñando.</p>
            <p>Es como navegar con viento a favor. El viento ayuda, pero las velas las despliegas tú. Por eso he convertido esa energía en siete cualidades, una por día:</p>
          </Reveal>
          <ol className="rv-days">
            {DAYS.map(([n, name, verb], i) => (
              <Reveal as="li" key={n} delay={i * 60} className="rv-day">
                <span className="rv-day__n">{n}</span>
                <span className="r-display rv-day__name">{name}</span>
                <span className="rv-day__verb">{verb}</span>
              </Reveal>
            ))}
          </ol>
          <Reveal className="r-mono-copy" style={{ marginTop: '44px', maxWidth: '720px' }}>
            <p>Da igual tu signo y da igual si nunca has mirado tu carta natal. La astrología es la inspiración; el marketing y la psicología son las herramientas.</p>
          </Reveal>
        </div>
      </section>

      {/* 6 · Beneficios */}
      <section className="r-sec r-light rv-pad">
        <div className="r-wrap rv-benefits">
          <Reveal className="rv-benefit">
            <Sparkle className="r-spin rv-benefit__star" color="var(--primary)" />
            <h2 className="r-display r-md">No tendrás que inventarte nada.</h2>
            <p className="r-sub rv-benefit__sub">Abres el audio del día y ya sabes qué crear, para qué sirve y cómo adaptarlo a tu profesión.</p>
          </Reveal>
          <Reveal delay={120} className="rv-benefit">
            <Sparkle className="r-spin rv-benefit__star" color="var(--primary)" />
            <h2 className="r-display r-md">Y el día 7 vas a aprender a hacer algo que quizá llevas meses posponiendo: <span className="rv-marker">un directo evergreen.</span></h2>
            <div className="r-body-copy" style={{ marginTop: '28px' }}>
              <p>Instagram está a punto de lanzar un nuevo formato largo, así que llegas justo a tiempo. Vas a crear una pieza de 10–15 minutos que se queda en tu perfil y sigue trabajando para tu marca mucho después de terminar la emisión. Dentro del reto te enseño cómo plantearla para que sea estratégica.</p>
              <p><strong>Al terminar tendrás siete piezas publicadas, siete estructuras que podrás reutilizar con nuevos temas y la experiencia de haberte mostrado de siete maneras distintas.</strong></p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7 + 8 · Para quién es / no es */}
      <section className="r-sec r-dark rv-pad r-rule-top">
        <div className="r-wrap rv-fit">
          <div>
            <Reveal><h2 className="r-display r-md">Este reto te va a encantar si eres de esas emprendedoras que…</h2></Reveal>
            <ul className="rv-list">
              {FOR_YOU.map((t, i) => (
                <Reveal as="li" key={t} delay={i * 70}>
                  <span className="rv-mark" aria-hidden="true">✔</span><span>{t}</span>
                </Reveal>
              ))}
            </ul>
            <Reveal style={{ marginTop: '40px' }}><Btn href={ACCESS} variant="pink">{CTA_LABEL}</Btn></Reveal>
          </div>
          <div className="rv-fit__no">
            <Reveal><h2 className="r-display r-md">Este reto <span className="rv-strike">no</span> es para ti si:</h2></Reveal>
            <ul className="rv-list">
              {NOT_FOR_YOU.map((t, i) => (
                <Reveal as="li" key={t} delay={i * 70}>
                  <span className="rv-mark rv-mark--no" aria-hidden="true">✘</span><span>{t}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9 · Acceso y contraste */}
      <section className="r-sec r-light rv-pad">
        <div className="r-wrap" style={{ maxWidth: '1200px' }}>
          <Reveal><h2 className="r-display r-md" style={{ maxWidth: '1000px' }}>En cuanto te apuntes, tienes acceso directo al canal privado de Telegram con el audio de bienvenida esperándote.</h2></Reveal>
          <Reveal delay={100}>
            <p className="r-sub" style={{ marginTop: '28px', maxWidth: '900px' }}>Es un reto evergreen: sin fechas ni ediciones. <strong className="rv-marker">El día que empiezas es tu día 1.</strong></p>
          </Reveal>
          <div className="rv-vs">
            <Reveal className="rv-vs__card rv-vs__yes">Siete días creando piezas concretas, con tus palabras y con una intención clara detrás.</Reveal>
            <Reveal delay={100} className="rv-vs__or">o…</Reveal>
            <Reveal delay={180} className="rv-vs__card rv-vs__no">Seguir guardando reels de otras, esperando el momento perfecto y preguntándote por qué tu audiencia sabe a qué te dedicas pero no termina de recordarte.</Reveal>
          </div>
          <Reveal style={{ marginTop: '56px', textAlign: 'center' }}><Btn href={ACCESS} variant="dark">{CTA_LABEL}</Btn></Reveal>
        </div>
      </section>

      {/* 10 · Formulario */}
      <section id="acceso" className="r-sec rv-signup rv-pad">
        <div className="r-wrap" style={{ maxWidth: '1100px', textAlign: 'center' }}>
          <Reveal><h2 className="r-display r-xl">¿Lista para encender la cámara?</h2></Reveal>
          <Reveal delay={80}><p className="r-sub" style={{ marginTop: '22px' }}>Déjame tu nombre y tu email y te llega al momento el acceso al canal del reto.</p></Reveal>
          <Reveal delay={140}><SignupForm /></Reveal>
          <Reveal delay={200}><p className="rv-script rv-signup__bye">Nos vemos en Telegram.</p></Reveal>
        </div>
      </section>

      {/* 11 · Sobre mí */}
      <section className="r-sec r-light rv-pad" style={{ borderTop: '1px solid var(--primary)' }}>
        <div className="r-wrap rv-about">
          <Reveal className="rv-about__media">
            <Photo src={CLIENT.photos.retoSilla} alt={`${CLIENT.legalName} sentada con un cuaderno rojo`} position="40% 30%" className="rv-about__photo" />
          </Reveal>
          <div>
            <Reveal><h2 className="r-display r-xl">Soy Roberta</h2></Reveal>
            <Reveal delay={100} className="r-body-copy" style={{ marginTop: '32px', fontSize: '17px' }}>
              <p>Después de más de 20 años en el mundo empresarial y más de 5 acompañando a mujeres en su crecimiento personal y de negocio, me he dado cuenta de algo: la estrategia es fundamental, pero hay mucho más.</p>
              <p>Mi trabajo junta dos mundos que casi siempre van por separado: la estrategia (posicionamiento, comunicación, psicología del consumidor, contenido) y el conocimiento de una misma (identidad energética, fortalezas, ciclos). Puedes aprender cualquier estrategia de marketing, pero necesitas saber traducirla a tu manera de comunicar. Ahí es donde entro yo.</p>
            </Reveal>
            <Reveal delay={160}>
              <p className="r-display r-sm rv-about__motto"><span className="rv-marker">La energía orienta. La estrategia organiza. La acción materializa.</span></p>
            </Reveal>
            <Reveal delay={200} className="r-body-copy" style={{ marginTop: '24px', fontSize: '17px' }}>
              <p>Este reto es la forma más rápida de comprobarlo en tu propia marca, porque el ingrediente mágico de tu comunicación eres tú.</p>
            </Reveal>
            <Reveal delay={240} style={{ marginTop: '40px' }}><Btn href={ACCESS} variant="dark">{CTA_LABEL}</Btn></Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
