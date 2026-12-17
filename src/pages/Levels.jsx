import { Link } from 'react-router-dom'

const levels = [
  {
    title: 'Ensino Primário',
    description: 'Conteúdos e actividades da 1.ª à 6.ª classe.',
    path: '/niveis/primario'
  },
  {
    title: 'Ensino Secundário',
    description: 'Aprendizagem da 7.ª à 12.ª classe.',
    path: '/niveis/secundario'
  },
  {
    title: 'Ensino Técnico-Profissional',
    description: 'Conhecimentos técnicos e formação profissional.',
    path: '/niveis/tecnico'
  },
  {
    title: 'Ensino Superior',
    description: 'Apoio ao estudo e desenvolvimento académico.',
    path: '/niveis/superior'
  },
  {
    title: 'Formação Complementar',
    description: 'Cursos livres e desenvolvimento de competências.',
    path: '/niveis/complementar'
  }
]

export default function Levels() {
  return (
    <section className="page-container">
      <span className="eyebrow">CAMINHOS DE APRENDIZAGEM</span>
      <h1>Escolhe o teu nível de ensino</h1>
      <p>
        O AprendeJá pretende apoiar estudantes em diferentes
        etapas da sua formação.
      </p>

      <div className="feature-grid">
        {levels.map(level => (
          <article className="feature-card" key={level.title}>
            <h2>{level.title}</h2>
            <p>{level.description}</p>
            <Link to={level.path}>Explorar nível</Link>
          </article>
        ))}
      </div>
    </section>
  )
}
