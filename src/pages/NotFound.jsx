import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section>
      <h1>404: page not found</h1>
      <p>This page or film does not exist.</p>
      <Link to="/">Back to home</Link>
    </section>
  )
}
