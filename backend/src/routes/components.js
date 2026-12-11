import { Router } from "express";
import { pool } from "../db.js";
import { parseId, validateComponent } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtreaza dupa req.user.id,
// adica dupa id-ul din token, niciodata dupa un user_id trimis de client.
const SELECT_BY_ID = `
  SELECT c.id, c.name, c.allocated, c.type, c.project_id,
         p.nume AS project_name, c.created_at
  FROM components c
  LEFT JOIN projects p ON p.id = c.project_id
  WHERE c.id = ? AND c.user_id = ?
`;

const SELECT_ALL_BY_USER = `
  SELECT c.id, c.name, c.allocated, c.type, c.project_id,
         p.nume AS project_name, c.created_at
  FROM components c
  LEFT JOIN projects p ON p.id = c.project_id
  WHERE c.user_id = ?
  ORDER BY c.allocated ASC, c.created_at DESC, c.id DESC
`;

function mapComponent(row) {
  return { ...row, allocated: Boolean(row.allocated) };
}

async function getComponent(id, userId) {
  const [rows] = await pool.query(SELECT_BY_ID, [id, userId]);
  return rows.length ? mapComponent(rows[0]) : null;
}

async function loadComponent(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const comp = await getComponent(id, req.user.id);
  if (!comp) {
    res.status(404).json({ error: "Componenta nu exista" });
    return null;
  }
  return comp;
}

router.get("/", async (req, res) => {
  const [rows] = await pool.query(SELECT_ALL_BY_USER, [req.user.id]);
  res.json(rows.map(mapComponent));
});

router.get("/:id", async (req, res) => {
  const comp = await loadComponent(req, res);
  if (comp) res.json(comp);
});

router.post("/", async (req, res) => {
  const { errors, data } = validateComponent(req.body ?? {});
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join("; ") });
  }

  const [result] = await pool.query(
    "INSERT INTO components (user_id, project_id, name, allocated, type) VALUES (?, ?, ?, ?, ?)",
    [req.user.id, data.project_id, data.name, data.allocated, data.type]
  );

  res.status(201).json(await getComponent(result.insertId, req.user.id));
});

router.patch("/:id", async (req, res) => {
  const comp = await loadComponent(req, res);
  if (!comp) return;

  const { errors, data } = validateComponent(req.body ?? {}, { partial: true });
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join("; ") });
  }

  if (Object.keys(data).length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const name = data.name !== undefined ? data.name : comp.name;
  const allocated = data.allocated !== undefined ? data.allocated : comp.allocated;
  const type = data.type !== undefined ? data.type : comp.type;
  const project_id = data.project_id !== undefined ? data.project_id : comp.project_id;

  await pool.query(
    "UPDATE components SET name = ?, allocated = ?, type = ?, project_id = ? WHERE id = ? AND user_id = ?",
    [name, allocated, type, project_id, comp.id, req.user.id]
  );

  res.json(await getComponent(comp.id, req.user.id));
});

router.delete("/:id", async (req, res) => {
  const comp = await loadComponent(req, res);
  if (!comp) return;

  await pool.query(
    "DELETE FROM components WHERE id = ? AND user_id = ?",
    [comp.id, req.user.id]
  );
  res.status(204).end();
});

export default router;