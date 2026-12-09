import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDishes, addDish, updateDish, deleteDish, categories, categoryLabels } from "./dishesSlice";
import DishCard from "./DishCard";
import DishForm from "./DishForm";
import styles from "./MenuManager.module.css";
import shared from "../../styles/Shared.module.css";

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
        if (window.confirm("Are you sure you want to delete this dish?")) {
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
            <div className={shared.pageHeader}>
                <h2>Menu management</h2>
                <button
                    onClick={() => {
                        setEditing(null);
                        setShowForm(!showForm);
                    }}
                >
                    {showForm ? "Close" : "+ New dish"}
                </button>
            </div>

            {showForm && <DishForm key={editing?.id ?? "new"} initialData={editing} onSubmit={handleSubmit} onCancel={handleCancel} />}

            <div className={styles.categoryList}>
                {["Tous", ...categories].map((c) => (
                    <button
                        key={c}
                        onClick={() => setCategory(c)}
                        className={`${styles.categoryButton} ${c === category ? styles.categoryActive : ""}`}
                    >
                        {c === "Tous" ? "All" : categoryLabels[c]}
                    </button>
                ))}
            </div>

            {status === "loading" && <p>Loading dishes...</p>}
            {error && <p className={shared.error}>{error}</p>}
            {status === "succeeded" && filtered.length === 0 && <p className={shared.empty}>No dishes in this category.</p>}

            <div className={styles.manageGrid}>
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