import { useState } from 'react'

// The report-a-sighting form.
//
// Props: `investigators` (for the dropdown) and `onAdd`, which the App gives you
// to call with the finished sighting. This component does not know the API
// exists - it just hands its result upwards. Research "lifting state up".

export default function NewSightingForm({ investigators, onAdd }) {
  // TODO: state for the fields being typed.
  const [investigatorId, setInvestigatorId] = useState('')
  const [place, setPlace] = useState('')
  const [description, setDescription] = useState('')
  const [spookiness, setSpookiness] = useState('3')
  const [formError, setFormError] = useState(null)

  // TODO: render a <form> carrying data-testid="new-sighting-form" with:
  //   - "Reported by": a dropdown built from the investigators prop
  //   - "Place":       a text input
  //   - "Description": a textarea
  //   - "Spookiness":  a control for 1 to 5
  //   - a submit button reading "Add sighting"
  //
  // Every field needs a real <label> tied to its input (htmlFor + id). That is
  // not decoration: it is how a screen reader, and the tests, find the field.

  // TODO: on submit
  //   - stop the browser reloading the page (research: event.preventDefault)
  //   - refuse to send an incomplete sighting, and say why in an element with
  //     role="alert"
  //   - call onAdd(...) with the values
  //
  // WATCH OUT: form inputs always give you STRINGS. The API wants
  // investigator_id and spookiness as NUMBERS. Converting them is your job.
  function handleSubmit(event) {
    event.preventDefault()

    if (!investigatorId || !place.trim() || !spookiness) {
      setFormError('Please fill in investigator, place, and spookiness.')
      return
    }

    setFormError(null)
    onAdd({
      investigator_id: Number(investigatorId),
      place: place.trim(),
      description: description.trim() || undefined,
      spookiness: Number(spookiness),
    })

    setInvestigatorId('')
    setPlace('')
    setDescription('')
    setSpookiness('3')
  }

  return (
    <form data-testid="new-sighting-form" onSubmit={handleSubmit}>
      {formError && <p role="alert">{formError}</p>}

      <label htmlFor="investigator">Reported by</label>
      <select
        id="investigator"
        value={investigatorId}
        onChange={(e) => setInvestigatorId(e.target.value)}
      >
        <option value="">Select an investigator</option>
        {investigators.map((inv) => (
          <option key={inv.id} value={inv.id}>{inv.name}</option>
        ))}
      </select>

      <label htmlFor="place">Place</label>
      <input
        id="place"
        type="text"
        value={place}
        onChange={(e) => setPlace(e.target.value)}
      />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <label htmlFor="spookiness">Spookiness</label>
      <input
        id="spookiness"
        type="number"
        min="1"
        max="5"
        value={spookiness}
        onChange={(e) => setSpookiness(e.target.value)}
      />

      <button type="submit">Add sighting</button>
    </form>
  )
}