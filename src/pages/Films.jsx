import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getFilms } from '../services/ghibliApi.js'

export default function Films() {
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [director, setDirector] = useState('')
  const [sort, setSort] = useState('year-asc')

  useEffect(() => {
    getFilms()
      .then(setFilms)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p role="status">Chargement des films...</p>
  if (error) return <p role="alert">Erreur : {error}</p>

  const directors = [...new Set(films.map((f) => f.director))].sort()

  const visible = films
    .filter((f) => f.title.toLowerCase().includes(search.trim().toLowerCase()))
    .filter((f) => !director || f.director === director)
    .sort((a, b) => {
      if (sort === 'year-asc') return a.release_date - b.release_date
      if (sort === 'year-desc') return b.release_date - a.release_date
      if (sort === 'score-desc') return b.rt_score - a.rt_score
      return a.title.localeCompare(b.title)
    })

  return (
    <section>
      <h1>Films</h1>

      <form className="filters" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="search">Rechercher un titre</label>
        <input id="search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} />

        <label htmlFor="director">Réalisateur</label>
        <select id="director" value={director} onChange={(e) => setDirector(e.target.value)}>
          <option value="">Tous</option>
          {directors.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>

        <label htmlFor="sort">Trier par</label>
        <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="year-asc">Année (ancien d'abord)</option>
          <option value="year-desc">Année (récent d'abord)</option>
          <option value="score-desc">Note Rotten Tomatoes</option>
          <option value="title">Titre (A-Z)</option>
        </select>
      </form>

      <p aria-live="polite">{visible.length} film(s)</p>

      {visible.length === 0 ? (
        <p>Aucun film ne correspond.</p>
      ) : (
        <ul className="grid">
          {visible.map((film) => (
            <li key={film.id} className="card">
              <Link to={`/films/${film.id}`}>
                <img src={film.image} alt="" loading="lazy" />
                <h2>{film.title}</h2>
                <p>{film.release_date} · {film.director}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
