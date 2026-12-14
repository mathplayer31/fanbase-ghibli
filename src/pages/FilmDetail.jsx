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

  if (loading) return <p role="status">Loading film...</p>
  if (error instanceof NotFoundError) return <NotFound />
  if (error) return <p role="alert">Error: {error.message}</p>

  return (
    <article className="detail">
      <Link to="/films">Back to films</Link>
      <img src={film.movie_banner} alt="" />
      <h1>{film.title}</h1>
      <p lang="ja">{film.original_title}</p>
      <dl>
        <dt>Director</dt><dd>{film.director}</dd>
        <dt>Producer</dt><dd>{film.producer}</dd>
        <dt>Release</dt><dd>{film.release_date}</dd>
        <dt>Running time</dt><dd>{film.running_time} min</dd>
        <dt>Rotten Tomatoes score</dt><dd>{film.rt_score}/100</dd>
      </dl>
      <p>{film.description}</p>
    </article>
  )
}
