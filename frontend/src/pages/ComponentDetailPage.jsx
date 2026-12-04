import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ComponentForm from "../components/ComponentForm.jsx";
import { fetchComponent, fetchProjects, updateComponent, deleteComponent } from "../api.js";
import { TYPE_LABELS } from "../constants.js";
import styles from "./ComponentDetailPage.module.css";

export default function ComponentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([fetchComponent(id), fetchProjects()])
      .then(([dataItem, dataProjects]) => {
        if (!ignore) {
          setItem(dataItem);
          setProjects(dataProjects);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => { ignore = true; };
  }, [id]);

  async function handleSave(modificari) {
    const actualizat = await updateComponent(item.id, modificari);
    setItem(actualizat);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Stergi "${item.name}"?`)) return;
    try {
      await deleteComponent(item.id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p className="info" data-testid="loading">Se incarca...</p>;

  if (error && !item) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">Piesa nu a putut fi incarcata: {error}</p>
        <Link to="/">Inapoi la inventar</Link>
      </section>
    );
  }

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>Inapoi la inventar</Link>
      
      {editare ? (
        <>
          <h2>Editeaza piesa</h2>
          <ComponentForm
            projects={projects}
            initial={item}
            onSubmit={handleSave}
            submitLabel="Salveaza"
            resetDupaSalvare={false}
            arataStatus
          />
          <button className={styles.cancel} onClick={() => setEditare(false)}>
            Renunta
          </button>
        </>
      ) : (
        <>
          <h2 className={item.allocated ? styles.done : undefined} data-testid="detail-title">
            {item.name}
          </h2>
          <dl className={styles.fields}>
            <dt>Tip</dt>
            <dd>
              <span className={`badge badge-${item.type}`}>
                {TYPE_LABELS[item.type] || item.type}
              </span>
            </dd>
            <dt>Proiect</dt>
            <dd>{item.project_name ?? "Fara proiect"}</dd>
            <dt>Status</dt>
            <dd>{item.allocated ? "Alocata" : "Disponibila"}</dd>
            <dt>Adaugata la</dt>
            <dd>{new Date(item.created_at).toLocaleString("ro-RO")}</dd>
          </dl>
          
          {error && <p className="error" data-testid="error">{error}</p>}
          
          <div className={styles.actions}>
            <button className="btn" onClick={() => setEditare(true)} data-testid="detail-edit">
              Editeaza
            </button>
            <button className="btn-danger" onClick={handleDelete} data-testid="detail-delete">
              Sterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}