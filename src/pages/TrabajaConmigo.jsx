import { getProgram } from '../config/client.js'
import { Statement, Vol, InlineSparkle } from '../components/rebel/Blocks.jsx'
import { LilithCard, Notebook } from '../components/rebel/Objects.jsx'

const bms = getProgram('bms')
const lab = getProgram('lab')

export default function TrabajaConmigo() {
  return (
    <>
      <Statement
        hand="Trabaja conmigo"
        after={
          <p className="r-sub" style={{ marginTop: '44px', maxWidth: '760px', fontSize: 'clamp(18px, 1.8vw, 26px)' }}>
            Si crees que estás lista para lograrlo, aquí tienes las formas en las que puedes trabajar conmigo. <span className="r-pink">⥥</span>
          </p>
        }
      >
        ¿Cómo creas tu libertad <InlineSparkle /> económica y emocional después de los 40?
      </Statement>

      <Vol
        first
        title={bms.name}
        object={
          <figure style={{ margin: 0, textAlign: 'center' }}>
            <LilithCard width="min(250px, 58vw)" rotate={-7} />
            <figcaption style={{ marginTop: '34px', fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(24px, 2vw, 30px)', color: 'var(--cream)' }}>Black Moon Strategy</figcaption>
          </figure>
        }
        cta={{ href: bms.href, label: 'Quiero saber más' }}
      >
        <p>El sistema para construir tu marca personal después de los 40: identidad clara, oferta irresistible y contenido que vende, diseñados a partir de tu carta natal.</p>
        <p>En 10 semanas vas a tener tu marca personal completa y funcionando.</p>
      </Vol>

      <Vol
        title={lab.name}
        pink
        object={<div style={{ width: 'min(340px, 70vw)' }}><Notebook label="The Content Lab" sub="CONTENT DIARY" rotate={-5} /></div>}
        cta={{ href: lab.href, label: 'Quiero entrar al Lab' }}
      >
        <p>El sistema semanal para que tu contenido deje de ser un ejercicio de adivinar, y se convierta en la razón por la que te encuentran, confían en ti y te contratan.</p>
      </Vol>
    </>
  )
}
