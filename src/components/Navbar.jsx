import { NavLink } from 'react-router-dom'

// NavLink ajoute la classe "active" et aria-current="page" sur le lien courant
export default function Navbar() {
  return (
    <header>
      <nav aria-label="Main navigation">
        <span className="logo">FanBase Ghibli</span>
        <ul>
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/films">Films</NavLink></li>
        </ul>
      </nav>
    </header>
  )
}
