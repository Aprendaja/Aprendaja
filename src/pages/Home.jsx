import { Link } from 'react-router-dom'

const subjects = [
  { icon: '📐', name: 'Matemática', desc: 'Números, cálculos e raciocínio lógico.', color: 'blue', path: '/disciplinas/matematica' },
  { icon: '🧪', name: 'Química', desc: 'Descobre a matéria e as suas transformações.', color: 'orange', path: '/disciplinas/quimica' },
  { icon: '📖', name: 'Português', desc: 'Língua, leitura, escrita e comunicação.', color: 'green', path: '/disciplinas/portugues' },
  { icon: '💻', name: 'Informática', desc: 'Tecnologia, computadores e programação.', color: 'purple', path: '/disciplinas/informatica' },
  { icon: '🎨', name: 'Artes Visuais', desc: 'Desenho, criatividade e expressão artística.', color: 'pink', path: '/disciplinas/artes-visuais' },
  { icon: '🎵', name: 'Música', desc: 'Ritmo, teoria e expressão musical.', color: 'yellow', path: '/disciplinas/musica' }
]

const levels = [
  { icon: '🌱', title: 'Ensino Primário', desc: '1.ª à 6.ª Classe', path: '/niveis/primario' },
  { icon: '🎓', title: 'Ensino Secundário', desc: '7.ª à 12.ª Classe', path: '/niveis/secundario' },
  { icon: '🛠️', title: 'Técnico-profissional', desc: 'Formação e competências', path: '/niveis/tecnico' },
  { icon: '🏛️', title: 'Ensino Superior', desc: 'Conhecimento especializado', path: '/niveis/superior' }
]

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">A TUA PLATAFORMA DE APRENDIZAGEM</span>
          <h1>Aprender hoje. <span>Conquistar amanhã.</span></h1>
          <p>
            Um espaço de aprendizagem criado para estudantes moçambicanos.
            Explora disciplinas, desenvolve competências e acompanha a tua evolução.
          </p>
          <div className="hero-actions">
            <Link to="/niveis" className="primary-button">Começar a aprender <span>→</span></Link>
            <Link to="/sobre" className="secondary-button">Conhecer o AprendeJá</Link>
          </div>
          <div className="hero-note">
            <span>✓</span> Aprende ao teu ritmo, onde estiveres.
          </div>
        </div>

        <div className="hero-visual">
          <div className="book-stack">
            <div className="book book-back">✦<small>CIÊNCIA</small></div>
            <div className="book book-middle">∑<small>MATEMÁTICA</small></div>
            <div className="book book-front">Aa<small>CONHECIMENTO</small></div>
          </div>
          <div className="floating-note note-one">📚 Biblioteca digital</div>
          <div className="floating-note note-two">✦ Aprende. Pratica. Evolui.</div>
        </div>
      </section>

      <section className="stats-strip">
        <div><strong>6+</strong><span>Áreas de estudo</span></div>
        <div><strong>5</strong><span>Níveis de aprendizagem</span></div>
        <div><strong>24/7</strong><span>Acesso aos conteúdos</span></div>
      </section>

      <section className="page-container">
        <div className="section-heading">
          <span className="eyebrow">EXPLORA E DESCOBRE</span>
          <h2>O que queres aprender hoje?</h2>
          <p>Encontra uma área de estudo e começa a construir novos conhecimentos.</p>
        </div>

        <div className="feature-grid subject-library">
          {subjects.map((subject) => (
            <Link to={subject.path} className={`library-card ${subject.color}`} key={subject.name}>
              <div className="library-cover">
                <span>{subject.icon}</span>
                <small>APRENDEJÁ · BIBLIOTECA</small>
              </div>
              <div className="library-info">
                <h3>{subject.name}</h3>
                <p>{subject.desc}</p>
                <span className="card-action">Explorar conteúdo <b>→</b></span>
              </div>
            </Link>
          ))}
        </div>

        <div className="all-link">
          <Link to="/disciplinas">Ver todas as disciplinas <span>→</span></Link>
        </div>
      </section>

      <section className="levels-section">
        <div className="page-container">
          <div className="section-heading">
            <span className="eyebrow">APRENDIZAGEM PARA TODOS</span>
            <h2>Encontra o teu nível de ensino.</h2>
            <p>Conteúdos organizados para diferentes percursos de formação.</p>
          </div>

          <div className="level-grid">
            {levels.map((level) => (
              <Link to={level.path} className="level-card" key={level.title}>
                <span className="level-icon">{level.icon}</span>
                <span className="level-text">
                  <strong>{level.title}</strong>
                  <small>{level.desc}</small>
                </span>
                <b className="level-arrow">↗</b>
              </Link>
            ))}
          </div>
          <p className="level-note">Os conteúdos de cada nível serão organizados e disponibilizados progressivamente.</p>
        </div>
      </section>

      <section className="page-container">
        <div className="challenge-banner">
          <div className="challenge-symbol">⚡</div>
          <div>
            <span className="eyebrow">UM NOVO DESAFIO TODOS OS DIAS</span>
            <h2>Está na hora de testar o que sabes.</h2>
            <p>Responde a perguntas educativas e põe os teus conhecimentos à prova.</p>
          </div>
          <Link to="/desafio" className="primary-button">Aceitar desafio →</Link>
        </div>
      </section>

      <section className="premium-promo">
        <div className="page-container premium-inner">
          <div>
            <span className="eyebrow">UMA EXPERIÊNCIA EM EVOLUÇÃO</span>
            <h2>Mais ferramentas para a tua aprendizagem.</h2>
            <p>Conhece os planos e as funcionalidades planeadas para o AprendeJá Premium.</p>
          </div>
          <Link to="/premium" className="secondary-button">Conhecer o Premium →</Link>
        </div>
      </section>
    </div>
  )
}
