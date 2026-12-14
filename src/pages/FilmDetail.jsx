import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getFilm, NotFoundError } from '../services/ghibliApi.js'
import NotFound from './NotFound.jsx'

export default function FilmDetail() {
  const { id } = useParams()
  const [film, setFilm] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    getFilm(id)
      .then(setFilm)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p role="status">Chargement du film...</p>
  if (error instanceof NotFoundError) return <NotFound />
  if (error) return <p role="alert">Erreur : {error.message}</p>

  return (
    <article className="detail">
      <Link to="/films">Retour aux films</Link>
      <img src={film.movie_banner} alt="" />
      <h1>{film.title}</h1>
      <p lang="ja">{film.original_title}</p>
      <dl>
        <dt>Réalisateur</dt><dd>{film.director}</dd>
        <dt>Producteur</dt><dd>{film.producer}</dd>
        <dt>Sortie</dt><dd>{film.release_date}</dd>
        <dt>Durée</dt><dd>{film.running_time} min</dd>
        <dt>Note Rotten Tomatoes</dt><dd>{film.rt_score}/100</dd>
      </dl>
      <p>{film.description}</p>
    </article>
  )
}
