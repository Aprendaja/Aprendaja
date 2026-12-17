import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <h2>AprendeJá.</h2>
      <p>Aprende. Pratica. Evolui.</p>

      <div className="footer-links">
        <Link to="/sobre">Sobre a plataforma</Link>
        <Link to="/autor">Sobre o autor</Link>
        <Link to="/disciplinas">Disciplinas</Link>
        <Link to="/premium">Premium</Link>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} AprendeJá.
        Todos os direitos reservados.
      </p>

      <p className="creator">Criado por Siedade.</p>
    </footer>
  )
}
