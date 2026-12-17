import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="brand">
        Aprende<span>Já.</span>
      </Link>

      <nav className="main-nav">
        <NavLink to="/">Início</NavLink>
        <NavLink to="/disciplinas">Disciplinas</NavLink>
        <NavLink to="/desafio">Desafio</NavLink>
        <NavLink to="/autor">Autor</NavLink>
      </nav>

      <div className="header-actions">
        <Link to="/entrar" className="login-link">Entrar</Link>
        <Link to="/registar" className="primary-button">Criar conta</Link>
      </div>
    </header>
  )
}
