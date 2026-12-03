import { programCta } from '../../config/client.js'
import { HeroPhoto, Split, DarkPhoto, Boxes, FAQ, FinalCTA } from '../../components/rebel/Blocks.jsx'
import { MoonBadge } from '../../components/rebel/Objects.jsx'
import { darkroomFaq } from '../../config/faqs.js'

const cta = programCta('darkroom')

export default function Darkroom() {
  return (
    <>
      <HeroPhoto
        title="Darkroom"
        titleClass="r-xxl"
        subtitle="Un canal de Telegram con audios breves, directos, para las mujeres que se niegan a construir un negocio mediocre."
        hand="Es gratis. Es tuyo."
        text="Posicionamiento energético, arquitectura de oferta, mensaje estratégico y recalibración de identidad."
        cta={{ href: cta, label: 'Quiero entrar a Darkroom' }}
      />

      <Split
        title="Eso es Darkroom."
        titleClass="r-lg"
        tone="dark"
        media={<div className="r-moon-hero r-vinyl"><MoonBadge /></div>}
        mediaPad
        cta={{ href: cta, label: 'Quiero entrar' }}
      >
        <p>No necesitas otro grupo de Telegram donde se acumulan notas de voz que nunca llegas a abrir. Tampoco necesitas apuntar mil ideas sueltas que después no sabes por dónde coger.</p>
        <p>Lo que en realidad buscas es algo más simple: entrar, escuchar, y saber exactamente qué hacer con eso hoy mismo en tu negocio.</p>
      </Split>

      <DarkPhoto rightTitle={['Esto es lo que', 'te ahorras']} leftTitle="Entrando en Darkroom">
        <p>Buscar en mil sitios distintos algo que te sirva de verdad para tu marca.</p>
        <p>Consumir contenido genérico que podría aplicarse a cualquiera, y por eso no te aplica a ti.</p>
        <p>Sentir que necesitas “estudiar” para poder avanzar en tu negocio.</p>
        <p>Quedarte sola dándole vueltas a lo mismo sin nadie con quien contrastarlo.</p>
      </DarkPhoto>

      <Boxes
        compact
        heading="Cómo es realmente Darkroom"
        items={[
          { big: '01', label: 'Audios breves', body: 'Para escuchar caminando, cocinando o conduciendo.' },
          { big: '02', label: 'Un ritmo natural', body: 'Un espacio vivo al que vuelves, no un curso que se acaba.' },
          { big: '03', label: 'Sin deberes', body: 'Cada audio te deja algo que aplicar hoy mismo.' },
          { big: '04', label: 'Acceso total', body: 'Todo disponible desde el primer día.' },
        ]}
      />

      <FAQ heading="Y ahora puede que te estés preguntando..." items={darkroomFaq} />

      <FinalCTA
        title="Es gratis. Es tuyo."
        sub="Solo tienes que entrar."
        pink={['Entra, escucha, y empieza a conocerme a mí y a una comunidad de mujeres que están exactamente donde tú estás ahora.']}
        cta={{ href: cta, label: 'Quiero entrar a Darkroom' }}
      />
    </>
  )
}
