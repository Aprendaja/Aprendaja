export default function Login() {
  return (
    <section className="form-page">
      <h1>Bem-vindo de volta</h1>
      <p>Entra na tua conta AprendeJá.</p>
      <form onSubmit={e => { e.preventDefault(); alert('A autenticação será activada com Supabase.') }}>
        <label>Email</label>
        <input type="email" required placeholder="O teu email"/>
        <label>Palavra-passe</label>
        <input type="password" required minLength="8" placeholder="A tua palavra-passe"/>
        <button className="primary-button">Entrar</button>
      </form>
      <small>A autenticação real será ligada ao Supabase.</small>
    </section>
  )
}
