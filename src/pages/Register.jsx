export default function Register() {
  return (
    <section className="form-page">
      <h1>Criar conta</h1>
      <p>Começa a tua jornada de aprendizagem.</p>
      <form onSubmit={e => { e.preventDefault(); alert('O registo será activado com Supabase.') }}>
        <label>Nome completo</label>
        <input required minLength="3" placeholder="O teu nome"/>
        <label>Email</label>
        <input type="email" required placeholder="O teu email"/>
        <label>Palavra-passe</label>
        <input type="password" required minLength="8" placeholder="Mínimo de 8 caracteres"/>
        <button className="primary-button">Criar conta</button>
      </form>
      <small>Os dados ainda não são enviados nem guardados.</small>
    </section>
  )
}
