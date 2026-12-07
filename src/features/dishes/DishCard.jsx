import React from "react";

export default function DishCard({Dish,onEdit,oneDelete,onToggle}){
    return(
        <div>
            style={{
                border:"1px solid #ddd",
                borderRadius:8,
                padding: 12,
                opacity: Dish.available ? 1: 0.55,
                display:"flex",
                flexDirection:"column",
                gap:6,
            }}
        <div style={{ display: "flex", justifyContent: "space-between" }}>
        <strong>{dish.name}</strong>
        <span>{Number(dish.price).toFixed(2)} MAD</span>
      </div>

      <small style={{ color: "#666" }}>{dish.category}</small>
      {dish.description && <p style={{ margin: 0 }}>{dish.description}</p>}
      <span style={{ color: dish.available ? "green" : "crimson", fontSize: 13 }}>
        {dish.available ? "Disponible" : "Indisponible"}
      </span>
      <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
        <button onClick={() => onToggle(dish)}>
          {dish.available ? "Désactiver" : "Activer"}
        </button>
        <button onClick={() => onEdit(dish)}>Modifier</button>
        <button onClick={() => onDelete(dish.id)}>Supprimer</button>
      </div>
    </div>
  );
}