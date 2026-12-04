import { Link } from "react-router-dom";
import styles from "./ComponentCard.module.css";
import { TYPE_LABELS } from "../constants.js";

export default function ComponentCard({ item, onToggle, onDelete }) {
  return (
    <li className={styles.card} data-testid="item" data-id={item.id}>
      <input
        type="checkbox"
        className={styles.toggle}
        checked={item.allocated}
        onChange={() => onToggle(item.id)}
        data-testid="item-toggle"
      />
      
      <div className={styles.details}>
        <Link to={`/components/${item.id}`} className={styles.title} data-testid="item-link">
          {item.name}
        </Link>
        <div className={styles.meta}>
          <span className={`badge badge-${item.type}`}>
            {TYPE_LABELS[item.type] || item.type}
          </span>
          {item.project_name && (
            <span className={styles.project}>{item.project_name}</span>
          )}
        </div>
      </div>

      <button
        className={`btn-danger ${styles.delete}`}
        onClick={() => onDelete(item.id)}
        data-testid="item-delete"
      >
        Sterge
      </button>
    </li>
  );
}