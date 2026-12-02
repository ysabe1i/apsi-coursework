// Data access for the sightings table.
//
// The new idea here is the JOIN. A sighting row only stores investigator_id - a
// number. That is useless to whoever calls the API, so every READ in this file
// must return the reporter's name alongside the sighting, in a column named
// exactly:
//
//   investigator_name
//
// Research: JOIN ... ON, and column aliases (SELECT i.name AS investigator_name).
// One SELECT with a JOIN can serve all three reads below - write it once and
// reuse it rather than repeating yourself.
//
// Parameterized queries only, same as always.

export async function create(pool, { investigator_id, place, description, spookiness }) {
  // TODO: INSERT the sighting and return the created row.
  // description is optional: store null when it is missing.

    const result = await pool.query(
    `INSERT INTO sightings (investigator_id, place, description, spookiness)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [investigator_id, place, description ?? null, spookiness]
  );
  return result.rows[0];
}

export async function getAll(pool, { minSpookiness } = {}) {
  // TODO: return every sighting, each with its investigator_name, ordered by id.
  //
  // When minSpookiness is given, return only the sightings at or above it.
  // When it is undefined, return them all. The value still has to travel as a
  // PARAMETER, not as text pasted into the query.
    if (minSpookiness !== undefined) {
    const result = await pool.query(
      `SELECT s.*, i.name AS investigator_name
       FROM sightings s
       JOIN investigators i ON s.investigator_id = i.id
       WHERE s.spookiness >= $1
       ORDER BY s.id`,
      [minSpookiness]
    );
    return result.rows;
  }

  const result = await pool.query(
    `SELECT s.*, i.name AS investigator_name
     FROM sightings s
     JOIN investigators i ON s.investigator_id = i.id
     ORDER BY s.id`
  );
  return result.rows;
}

export async function getById(pool, id) {
  const result = await pool.query(
    `SELECT s.*, i.name AS investigator_name
     FROM sightings s
     JOIN investigators i ON s.investigator_id = i.id
     WHERE s.id = $1`,
    [id]
  );
  return result.rows[0] ?? null;
}

export async function getByInvestigator(pool, investigatorId) {
  // TODO: return every sighting reported by this investigator, ordered by id.
  // An investigator with no sightings gets an empty array, not null.
    const result = await pool.query(
    `SELECT s.*, i.name AS investigator_name
     FROM sightings s
     JOIN investigators i ON s.investigator_id = i.id
     WHERE s.investigator_id = $1
     ORDER BY s.id`,
    [investigatorId]
  );
  return result.rows;
}

export async function update(pool, id, { place, description, spookiness }) {
  // TODO: UPDATE the sighting and return it in the SAME shape as the other
  // reads (investigator_name included). Return null when the id does not exist.
  //
  // Hint: you already have a function that reads one sighting in that shape.
    const result = await pool.query(
    `UPDATE sightings
     SET place = $1, description = $2, spookiness = $3
     WHERE id = $4`,
    [place, description ?? null, spookiness, id]
  );

  if (result.rowCount === 0) {
    return null;
  }

  return getById(pool, id);
}

export async function remove(pool, id) {
  // TODO: DELETE the sighting. Return true when a row was actually deleted and
  // false when there was nothing to delete - the route needs to tell 204 from 404.

    const result = await pool.query(
    `DELETE FROM sightings WHERE id = $1`,
    [id]
  );
  return result.rowCount > 0;
}
