import { Link } from 'react-router-dom'

const subjects = [
  {
    name: 'Química',
    description: 'Matéria, composição e transformações químicas.',
    path: '/disciplinas/quimica',
    category: 'Ciências Naturais'
  },
  {
    name: 'Matemática',
    description: 'Raciocínio lógico, cálculo e resolução de problemas.',
    path: '/disciplinas/matematica',
    category: 'Ciências Exactas'
  },
  {
    name: 'Português',
    description: 'Leitura, escrita, gramática e comunicação.',
    path: '/disciplinas/portugues',
    category: 'Línguas'
  },
  {
    name: 'Informática',
    description: 'Computadores, programação, tecnologia e ferramentas digitais.',
    path: '/disciplinas/informatica',
    category: 'Tecnologia'
  },
  {
    name: 'Artes Visuais',
    description: 'Desenho, pintura, composição e expressão artística.',
    path: '/disciplinas/artes-visuais',
    category: 'Artes'
  },
  {
    name: 'Música',
    description: 'Teoria musical, ritmo, instrumentos e composição.',
    path: '/disciplinas/musica',
    category: 'Artes'
  }
]

export default function Subjects() {
  return (
    <section className="page-container">
      <div className="section-heading">
        <span className="eyebrow">ÁREAS DE APRENDIZAGEM</span>
        <h1>Explora as disciplinas</h1>
        <p>Descobre diferentes áreas do conhecimento e desenvolve competências.</p>
      </div>

      <div className="feature-grid">
        {subjects.map(subject => (
          <article className="feature-card" key={subject.name}>
            <span className="eyebrow">{subject.category}</span>
            <h2>{subject.name}</h2>
            <p>{subject.description}</p>
            <Link to={subject.path}>Explorar conteúdos</Link>
          </article>
        ))}
      </div>
    </section>
  )
}
