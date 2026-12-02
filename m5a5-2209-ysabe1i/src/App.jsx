// Module 5 - Activity 5 - the front end for the API you built in m5a4.
//
// The whole course meets here: JavaScript, React, styling, a REST API, and a
// relational database. Your app never talks to Postgres; it talks to the API,
// and the API talks to Postgres. Each layer only knows about the one below it.
//
// Research: useState, useEffect (and its dependency array), and how to render a
// list from an array of objects.

import { useState, useEffect } from 'react'
import { getSightings, getInvestigators, createSighting } from './api.js'
import SightingList from './components/SightingList.jsx'
import NewSightingForm from './components/NewSightingForm.jsx'

export default function App() {
  const [sightings, setSightings] = useState([])
  const [investigators, setInvestigators] = useState([])
  const [minSpookiness, setMinSpookiness] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    const filter = minSpookiness !== '' ? { minSpookiness: Number(minSpookiness) } : {}
    getSightings(filter)
      .then((data) => setSightings(data))
      .catch((err) => {
        setError(err.message)
        setSightings([])
      })
      .finally(() => setLoading(false))
  }, [minSpookiness])

  useEffect(() => {
    getInvestigators()
      .then((data) => setInvestigators(data))
      .catch(() => setInvestigators([]))
  }, [])

  function handleAdd(sighting) {
    createSighting(sighting)
      .then(() => {
        const filter = minSpookiness !== '' ? { minSpookiness: Number(minSpookiness) } : {}
        return getSightings(filter)
      })
      .then((data) => setSightings(data))
      .catch((err) => setError(err.message))
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1><span>HAU</span>nted Sightings</h1>
      </header>

      <div className="filter">
        <label htmlFor="min-spookiness">Minimum spookiness</label>
        <select
          id="min-spookiness"
          data-testid="filter"
          value={minSpookiness}
          onChange={(e) => setMinSpookiness(e.target.value)}
        >
          <option value="">Any</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>
      </div>

      {loading && <p data-testid="loading">Loading sightings…</p>}
      {!loading && error && <p data-testid="error">{error}</p>}
      {!loading && !error && <SightingList sightings={sightings} />}

      <NewSightingForm investigators={investigators} onAdd={handleAdd} />
    </div>
  )
}