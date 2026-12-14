import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <h1>Studio Ghibli FanBase</h1>
      <p>Explore the Studio Ghibli films: search, filter by director and sort.</p>
      <Link to="/films">Browse the films</Link>
    </section>
  )
}
