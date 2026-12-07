import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDishes, addDish, updateDish, deleteDish, CATEGORIES } from "./dishesSlice";
import DishCard from "./DishCard";
import DishForm from "./DishForm";

function MenuManager() {
    const dispatch = useDispatch();
    const { list, status, error } = useSelector((state) => state.dishes);
    const [category, setCategory] = useState("Tous");
    const [editing, setEditing] = useState(null);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        dispatch(fetchDishes());
    }, [dispatch]);

    const filtered = category === "Tous" ? list : list.filter((d) => d.categorie === category);

    async function handleSubmit(data) {
        if (editing) {
            dispatch(updateDish({ ...data, id: editing.id }));
        } else {
            dispatch(addDish(data));
        }
        setEditing(null);
        setShowForm(false);
    }

    function handleEdit(dish) {
        setEditing(dish);
        setShowForm(true);
    }

    function handleDelete(id) {
        if (window.confirm("Supprimer ce plat ?")) {
            dispatch(deleteDish(id));
        }
    }

    function handleToggle(dish) {
        dispatch(updateDish({ id: dish.id, disponible: !dish.disponible }));
    }

    function handleCancel() {
        setEditing(null);
        setShowForm(false);
    }

    return (
        <div>
            <div className="page-header">
                <h2>Gestion du menu</h2>
                <button
                    onClick={() => {
                        setEditing(null);
                        setShowForm(!showForm);
                    }}
                >
                    {showForm ? "Fermer" : "+ Nouveau plat"}
                </button>
            </div>

            {showForm && <DishForm initialData={editing} onSubmit={handleSubmit} onCancel={handleCancel} />}

            <div>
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

            {status === "loading" && <p>Chargement...</p>}
            {error && <p className="error">{error}</p>}
            {status === "succeeded" && filtered.length === 0 && <p className="empty">Aucun plat dans cette catégorie.</p>}

            <div className="manage-grid">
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

export default MenuManager;