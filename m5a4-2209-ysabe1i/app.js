// Module 5 - Activity 4 - the HTTP layer.
//
// This is the finish line for the midterm: Module 4 (Express, routing,
// middleware, REST design) on top of Module 5 (Postgres, relations, SQL).
//
// THE RULE THAT IS BEING GRADED: routes speak HTTP, repos speak SQL.
// There must be NO SQL in this file, and no req/res in the repo files.
//
// Build createApp(pool) and RETURN the app.

import express from 'express'
import * as investigators from './investigatorsRepo.js'
import * as sightings from './sightingsRepo.js'

// --- middleware -------------------------------------------------------------
// Module 4 taught middleware; this activity is where it gets graded. Research
// the two shapes: a normal middleware (req, res, next) and an ERROR-handling
// middleware, which Express only recognizes by its FOUR arguments.

// TODO: write a middleware that rejects a URL id that is not a number with 400
// and a JSON body, and otherwise calls next(). Use it on every route with an :id
// so no handler has to check the id itself.
function validateId(req, res, next) {
  if (!/^\d+$/.test(req.params.id)) {
    return res.status(400).json({ error: 'URL id invalid' });
  }
  next();
}

// Wraps an async route handler so a rejected promise is forwarded to next(err)
// automatically, instead of writing try/catch in every route.
function asyncHandler(fn) {
  return (req, res, next) => fn(req, res, next).catch(next);
}

// TODO: write the error-handling middleware (four arguments). It answers with
// JSON: { error: ... }. It must be registered LAST, after the routes. This is
// what turns a malformed JSON request body - which express.json() rejects for
// you - into a proper JSON 400 instead of Express's default HTML page.
function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON body' });
  }
  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
}

// --- validation -------------------------------------------------------------
// TODO: two small helpers that answer "is this body good enough to store?".
//   an investigator needs a non-empty name and an email containing "@"
//   a sighting needs an integer investigator_id, a non-empty place, and an
//   integer spookiness from 1 to 5
function isValidInvestigator({ name, email }) {
  return typeof name === 'string' && name.trim().length > 0
      && typeof email === 'string' && email.includes('@');
}

function isValidSighting({ investigator_id, place, spookiness }) {
  return Number.isInteger(investigator_id)
      && typeof place === 'string' && place.trim().length > 0
      && Number.isInteger(spookiness) && spookiness >= 1 && spookiness <= 5;
}

export function createApp(pool) {
  const app = express()
  app.use(express.json())

  // TODO: GET /health -> 200 with { status: 'ok' }.
  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  // --- investigators --------------------------------------------------------

  // TODO: GET /investigators -> 200 with every investigator.
  app.get('/investigators', asyncHandler(async (req, res) => {
    res.json(await investigators.getAll(pool));
  }));

  // TODO: POST /investigators
  //   invalid body                  -> 400
  //   the email is already taken    -> 409  (research: what does 409 mean?)
  //   otherwise                     -> 201 with the created investigator
  app.post('/investigators', asyncHandler(async (req, res) => {
    if (!isValidInvestigator(req.body)) {
      return res.status(400).json({ error: 'Invalid investigator' });
    }
    if (await investigators.getByEmail(pool, req.body.email)) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    res.status(201).json(await investigators.create(pool, req.body));
  }));

  // TODO: GET /investigators/:id/sightings
  //   This is a NESTED resource: the sightings that belong to one investigator.
  //   no such investigator -> 404
  //   otherwise            -> 200 with that investigator's sightings
  app.get('/investigators/:id/sightings', validateId, asyncHandler(async (req, res) => {
    const inv = await investigators.getById(pool, req.params.id);
    if (!inv) return res.status(404).json({ error: 'Investigator not found' });
    res.json(await sightings.getByInvestigator(pool, req.params.id));
  }));

  // --- sightings ------------------------------------------------------------

  // TODO: GET /sightings -> 200 with every sighting.
  //   It also accepts a query parameter: /sightings?minSpookiness=4 returns only
  //   the sightings at or above that level. Remember req.query values arrive as
  //   STRINGS. A minSpookiness that is not a number is a 400.
  app.get('/sightings', asyncHandler(async (req, res) => {
    const { minSpookiness } = req.query;
    if (minSpookiness !== undefined && !/^\d+$/.test(minSpookiness)) {
      return res.status(400).json({ error: 'minSpookiness must be a number' });
    }
    const filter = minSpookiness !== undefined ? { minSpookiness: Number(minSpookiness) } : {};
    res.json(await sightings.getAll(pool, filter));
  }));

  // TODO: GET /sightings/:id -> 200 with the sighting, or 404.
  app.get('/sightings/:id', validateId, asyncHandler(async (req, res) => {
    const sighting = await sightings.getById(pool, req.params.id);
    if (!sighting) return res.status(404).json({ error: 'Sighting not found' });
    res.json(sighting);
  }));

  // TODO: POST /sightings
  //   invalid body                        -> 400
  //   investigator_id that does not exist -> 400 (say so in the error message;
  //                                          do not let the database raise it)
  //   otherwise                           -> 201 with the created sighting
  app.post('/sightings', asyncHandler(async (req, res) => {
    if (!isValidSighting(req.body)) {
      return res.status(400).json({ error: 'Invalid sighting' });
    }
    const investigator = await investigators.getById(pool, req.body.investigator_id);
    if (!investigator) return res.status(400).json({ error: 'Unknown investigator_id' });
    res.status(201).json(await sightings.create(pool, req.body));
  }));

  // TODO: PATCH /sightings/:id -> merge the body over the existing sighting.
  //   no such sighting -> 404, otherwise 200 with the updated sighting.
  app.patch('/sightings/:id', validateId, asyncHandler(async (req, res) => {
    const existing = await sightings.getById(pool, req.params.id);
    if (!existing) return res.status(404).json({ error: 'Sighting not found' });
    const merged = { ...existing, ...req.body };
    res.json(await sightings.update(pool, req.params.id, merged));
  }));

  // TODO: DELETE /sightings/:id -> 204 with no body, or 404.
  app.delete('/sightings/:id', validateId, asyncHandler(async (req, res) => {
    const deleted = await sightings.remove(pool, req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Sighting not found' });
    res.status(204).send();
  }));

  // 404 fallback for anything unmatched.
  app.use((req, res) => res.status(404).json({ error: 'Not found' }))

  // TODO: register your error-handling middleware here, last of all.
  app.use(errorHandler);

  return app
}