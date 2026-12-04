import { useEffect, useState } from "react";
import ComponentList from "../components/ComponentList.jsx";
import ComponentForm from "../components/ComponentForm.jsx";
import { fetchComponents, fetchProjects, createComponent, updateComponent, deleteComponent } from "../api.js";
import styles from "./ComponentsPage.module.css";

export default function ComponentsPage() {
  const [components, setComponents] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const [dataComponents, dataProjects] = await Promise.all([
          fetchComponents(),
          fetchProjects()
        ]);
        if (!ignore) {
          setComponents(dataComponents);
          setProjects(dataProjects);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  async function handleAdd(component) {
    const creat = await createComponent(component);
    setComponents((prev) => [creat, ...prev]);
  }

  async function handleToggle(id) {
    const item = components.find((c) => c.id === id);
    try {
      const actualizat = await updateComponent(id, { allocated: !item.allocated });
      setComponents((prev) => prev.map((c) => (c.id === id ? actualizat : c)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteComponent(id);
      setComponents((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const active = components.filter((c) => !c.allocated).length;

  return (
    <div className={styles.grid}>
      <section className="panel">
        <h2>Adauga piesa</h2>
        <ComponentForm projects={projects} onSubmit={handleAdd} />
      </section>

      <section className="panel">
        <h2>Inventar</h2>
        <p className={styles.summary}>
          {components.length} piese, dintre care {active} disponibile
        </p>

        {loading && <p className="info" data-testid="loading">Se incarca...</p>}
        {error && <p className="error" data-testid="error">{error}</p>}
        {!loading && (
          <ComponentList items={components} onToggle={handleToggle} onDelete={handleDelete} />
        )}
      </section>
    </div>
  );
}