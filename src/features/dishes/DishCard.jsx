import styles from "./DishCard.module.css";
import shared from "../../styles/Shared.module.css";
import { categoryLabels } from "./dishesSlice";

function DishCard({
  dish,
  onEdit,
  onDelete,
  onConfirmDelete,
  onCancelDelete,
  isEditing,
  isDeletePending,
  onToggle,
}) {
  return (
    <div
      className={`${styles.card} ${isEditing ? styles.editing : ""}`}
      style={{ opacity: dish.disponible ? 1 : 0.55 }}
    >
      {dish.image ? (
        <img src={dish.image} alt={dish.nom} />
      ) : (
        <div className={shared.noImage}>No image</div>
      )}

      <div className={styles.top}>
        <strong>{dish.nom}</strong>
        <span>{dish.prix} DH</span>
      </div>

      <small className={styles.category}>
        {categoryLabels[dish.categorie] || dish.categorie}
      </small>

      <span
        className={`${styles.availability} ${dish.disponible ? styles.available : styles.unavailable}`}
      >
        {dish.disponible ? "Available" : "Unavailable"}
      </span>

      <div className={styles.actions}>
        <button onClick={() => onToggle(dish)}>
          {dish.disponible ? "Disable" : "Enable"}
        </button>
        <button onClick={() => onEdit(dish)}>Edit</button>
        {isDeletePending ? (
          <>
            <hr className={styles.deleteDivider} />
            <span className={styles.deletePrompt}>Delete this dish?</span>
            <button
              type="button"
              className={styles.confirmDelete}
              onClick={() => onConfirmDelete(dish.id)}
            >
              Confirm
            </button>
            <button type="button" onClick={onCancelDelete}>
              Cancel
            </button>
          </>
        ) : (
          <button onClick={onDelete}>Delete</button>
        )}
      </div>
    </div>
  );
}

export default DishCard;
