import { useState } from "react";
import { categories, categoryLabels } from "./dishesSlice";
import styles from "./DishForm.module.css";
import shared from "../../styles/Shared.module.css";

const empty = { nom: "", prix: "", categorie: categories[1], image: "", disponible: true };

function DishForm({ initialData, onSubmit, onCancel }) {
    const [form, setForm] = useState(() => initialData ? { ...empty, ...initialData } : empty);
    const [error, setError] = useState("");

    function handleChange(e) {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (form.nom.trim() === "") {
            setError("Dish name is required.");
            return;
        }
        if (!(Number(form.prix) > 0)) {
            setError("Price must be greater than 0.");
            return;
        }
        setError("");
        onSubmit({ ...form, nom: form.nom.trim(), prix: Number(form.prix) });
        if (!initialData) {
            setForm(empty);
        }
    }

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <h3>{initialData ? "Edit dish" : "Add a dish"}</h3>
            {error && <p className={shared.error}>{error}</p>}

            <input name="nom" placeholder="Dish name" value={form.nom} onChange={handleChange} />
            <input name="prix" type="number" step="0.01" placeholder="Price" value={form.prix} onChange={handleChange} />

            <select name="categorie" value={form.categorie} onChange={handleChange}>
                {categories.map((c) => (
                    <option key={c} value={c}>{categoryLabels[c]}</option>
                ))}
            </select>

            <input name="image" placeholder="/images/dish-name.jpg" value={form.image} onChange={handleChange} />

            <label>
                <input type="checkbox" name="disponible" checked={form.disponible} onChange={handleChange} />
                Available
            </label>

            <div className={styles.actions}>
                <button type="submit">{initialData ? "Save changes" : "Add dish"}</button>
                {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
            </div>
        </form>
    );
}

export default DishForm;