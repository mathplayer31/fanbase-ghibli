import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <h1>FanBase Studio Ghibli</h1>
      <p>Explorez les films du Studio Ghibli : recherche, filtre par réalisateur et tri.</p>
      <Link to="/films">Voir les films</Link>
    </section>
  )
}
