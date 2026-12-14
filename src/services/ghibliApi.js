const BASE_URL = 'https://ghibliapi.vercel.app'

export class NotFoundError extends Error {}

async function request(path) {
  const res = await fetch(BASE_URL + path)
  if (res.status === 404) throw new NotFoundError('Element introuvable')
  if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`)
  return res.json()
}

export const getFilms = () => request('/films')
export const getFilm = (id) => request(`/films/${encodeURIComponent(id)}`)
