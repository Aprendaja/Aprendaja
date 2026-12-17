import { Link } from 'react-router-dom'

const classes = Array.from({ length: 12 }, (_, index) => ({
  name: `${index + 1}.ª Classe`,
  description: `Conteúdos e exercícios de Matemática da ${index + 1}.ª classe.`,
  path: `/disciplinas/matematica/${index + 1}`
}))

export default function MathematicsClasses() {
  return (
    <section className="page-container">
      <span className="eyebrow">CIÊNCIAS EXACTAS</span>
      <h1>Matemática</h1>
      <p>Escolhe a tua classe e começa a aprender ao teu ritmo.</p>

      <span className="eyebrow">ENSINO PRIMÁRIO</span>
      <div className="feature-grid">
        {classes.map((item) => (
          <article className="feature-card" key={item.name}>
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <Link to={item.path}>Entrar na classe</Link>
          </article>
        ))}
      </div>
    </section>
  )
}
