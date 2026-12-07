function DishCard({ dish, onEdit, onDelete, onToggle }) {
    return (
        <div className="manage-card" style={{ opacity: dish.disponible ? 1 : 0.55 }}>
            {dish.image ? (
                <img src={dish.image} alt={dish.nom} />
            ) : (
                <div className="no-image">No image</div>
            )}

            <div className="manage-top">
                <strong>{dish.nom}</strong>
                <span>{dish.prix} DH</span>
            </div>

            <small>{dish.categorie}</small>

            <span style={{ color: dish.disponible ? "green" : "crimson", fontSize: 13 }}>
                {dish.disponible ? "Disponible" : "Indisponible"}
            </span>

            <div>
                <button onClick={() => onToggle(dish)}>
                    {dish.disponible ? "Désactiver" : "Activer"}
                </button>
                <button onClick={() => onEdit(dish)}>Modifier</button>
                <button onClick={() => onDelete(dish.id)}>Supprimer</button>
            </div>
        </div>
    );
}

export default DishCard;