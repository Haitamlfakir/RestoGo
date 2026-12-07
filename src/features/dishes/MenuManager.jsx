import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchDishes,updateDish,deleteDish,selectDishes,selectDishesStatus,selectDishesError,CATEGORIES,
} from "/dishesSlice";
import DishCard from "/DishCard";
import DishForm from "/DishForm";

export default function MenuManager(){
    const dispatch = useDispath();
    const dishes = useSelector(SelectDishes);
    const status =  useSelector(selectStatus);
    const error = useSelector(selectDishesError);
    const [category, setCategory] =useState("tous");
    const [editing, setEditing] =useState(null);
    const [showForm, setShowForm] = useState(false);

    useEffect(()=>{
        if (status === "idle") dispatch(fetchDishes());
    }, [status, dispatch]);

    const filtered = category === "tous" ? dishes : dishes.filter((d) => d.category === category);
    const handleSubmit = async (data)=>{
        if (editing) await dispatch(updateDish({...Data, id: editing.id}));
        else await dispatch(addDish(Data));
        setEditing(null);
        setShowForm(false);
    };

    const handleEdit = (dish) => {
        setEditing(dish);
        setShowForm(true);
    };
    
    const handleDelete = (id) => {
        if(window.confirm("Supprimer ce plat? " ))dispatch(deleteDish(id));
    };

     const handleToggle = (dish) =>
    dispatch(updateDish({ id: dish.id, available: !dish.available }));

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Gestion du menu</h2>
        <button
          onClick={() => {
            setEditing(null);
            setShowForm((s) => !s);
          }}
        >
          {showForm ? "Fermer" : "+ Nouveau plat"}
        </button>
      </div>

      {showForm && (
        <DishForm
          initialData={editing}
          onSubmit={handleSubmit}
          onCancel={() => {
            setEditing(null);
            setShowForm(false);
          }}
        />
      )}

      <div style={{ display: "flex", gap: 8, margin: "16px 0", flexWrap: "wrap" }}>
        {["Tous", ...CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            style={{ fontWeight: c === category ? "bold" : "normal" }}
          >
            {c}
          </button>
        ))}
      </div>
            {status === "loading" && <p>chargement...</p>}
            {error && <p style={{color: "crimson"}}>{error}</p>}
            {status === "succeeded" && filtered.length === 0 && <p> Aucun plat dans cette categorie.</p>}
  
        <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 12,
        }}
      >
        {filtered.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </div>
  );
}