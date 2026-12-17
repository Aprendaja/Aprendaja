import { Link, useParams } from 'react-router-dom'

const levels = {
  primario: {
    title: 'Ensino Primário',
    classes: ['1.ª Classe', '2.ª Classe', '3.ª Classe', '4.ª Classe', '5.ª Classe', '6.ª Classe']
  },
  secundario: {
    title: 'Ensino Secundário',
    classes: ['7.ª Classe', '8.ª Classe', '9.ª Classe', '10.ª Classe', '11.ª Classe', '12.ª Classe']
  }
}

export default function Classes() {
  const { level } = useParams()
  const selected = levels[level]

  if (!selected) {
    return (
      <section className="page-container">
        <h1>Nível em preparação</h1>
        <p>Os conteúdos deste nível serão disponibilizados progressivamente.</p>
        <Link to="/niveis">Voltar aos níveis</Link>
      </section>
    )
  }

  return (
    <section className="page-container">
      <span className="eyebrow">ESCOLHA A TUA CLASSE</span>
      <h1>{selected.title}</h1>
      <p>Selecciona a classe que frequentas.</p>

      <div className="feature-grid">
        {selected.classes.map((schoolClass, index) => (
          <article className="feature-card" key={schoolClass}>
            <h2>{schoolClass}</h2>
            <p>Acede às disciplinas e aos materiais desta classe.</p>
            <Link to={`/classes/${level}/${index + 1}`}>
              Ver disciplinas
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
