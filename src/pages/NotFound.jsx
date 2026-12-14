import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section>
      <h1>404 : page introuvable</h1>
      <p>Cette page ou ce film n'existe pas.</p>
      <Link to="/">Retour à l'accueil</Link>
    </section>
  )
}
