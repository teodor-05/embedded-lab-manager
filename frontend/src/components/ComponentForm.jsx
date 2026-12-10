import { useState } from "react";
import { TYPES } from "../constants.js";
import styles from "./ComponentForm.module.css";

const MAX_NAME_LENGTH = 100;
const GOL = { name: "", type: "Sensor", project_id: null, allocated: false };

export default function ComponentForm({
  projects = [],
  initial = GOL,
  onSubmit,
  submitLabel = "Adauga",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [name, setName] = useState(initial.name);
  const [type, setType] = useState(initial.type);
  const [projectId, setProjectId] = useState(initial.project_id);
  const [allocated, setAllocated] = useState(initial.allocated);
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  function valideaza() {
    const n = name.trim();
    if (n === "") return "Numele este obligatoriu.";
    if (n.length > MAX_NAME_LENGTH) return `Numele are maximum ${MAX_NAME_LENGTH} de caractere.`;
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);
    try {
      await onSubmit({ name: name.trim(), type, project_id: projectId, allocated });
      if (resetDupaSalvare) {
        setName(GOL.name);
        setType(GOL.type);
        setProjectId(GOL.project_id);
        setAllocated(GOL.allocated);
      }
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        Nume piesa
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Ultrasonic Sensor HC-SR04"
          maxLength={MAX_NAME_LENGTH}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label>
        Tip
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          data-testid="form-type"
        >
          {TYPES.map((t) => (
            <option key={t.value || t} value={t.value || t}>
              {t.label || t}
            </option>
          ))}
        </select>
      </label>

      <label>
        Proiect
        <select
          value={projectId ?? ""}
          onChange={(e) => setProjectId(e.target.value === "" ? null : Number(e.target.value))}
          data-testid="form-project_id"
        >
          <option value="">Fara proiect</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nume}
            </option>
          ))}
        </select>
      </label>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={allocated}
            onChange={(e) => setAllocated(e.target.checked)}
            data-testid="form-allocated"
          />
          Alocata
        </label>
      )}

      {eroare && (
        <p className="error" data-testid="form-error">
          {eroare}
        </p>
      )}
      <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">
        {trimite ? "Se salveaza..." : submitLabel}
      </button>
    </form>
  );
}