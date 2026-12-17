export default function Dashboard() {
  return (
    <section className="page-container">
      <span className="eyebrow">ÁREA PESSOAL</span>
      <h1>Minha conta</h1>
      <div className="info-panel">
        <h2>Bem-vindo ao AprendeJá</h2>
        <p>Quando a autenticação estiver activa, encontrarás aqui o teu perfil e progresso.</p>
      </div>
      <div className="feature-grid">
        <article className="feature-card"><span>📚</span><h3>Meus cursos</h3><p>Os teus cursos inscritos.</p></article>
        <article className="feature-card"><span>📊</span><h3>Meu progresso</h3><p>Acompanha a tua aprendizagem.</p></article>
      </div>
    </section>
  )
}
