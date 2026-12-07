import { useState, useEffect } from "react";
import { CATEGORIES } from "./dishesSlice";

const empty = { nom: "", prix: "", categorie: CATEGORIES[1], image: "", disponible: true };

function DishForm({ initialData, onSubmit, onCancel }) {
    const [form, setForm] = useState(empty);
    const [error, setError] = useState("");

    useEffect(() => {
        if (initialData) {
            setForm({ ...empty, ...initialData });
        } else {
            setForm(empty);
        }
    }, [initialData]);

    function handleChange(e) {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (form.nom.trim() === "") {
            setError("Le nom est obligatoire.");
            return;
        }
        if (!(Number(form.prix) > 0)) {
            setError("Le prix doit être supérieur à 0.");
            return;
        }
        setError("");
        onSubmit({ ...form, nom: form.nom.trim(), prix: Number(form.prix) });
        if (!initialData) {
            setForm(empty);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="dish-form">
            <h3>{initialData ? "Modifier le plat" : "Ajouter un plat"}</h3>
            {error && <p className="error">{error}</p>}

            <input name="nom" placeholder="Nom du plat" value={form.nom} onChange={handleChange} />
            <input name="prix" type="number" step="0.01" placeholder="Prix" value={form.prix} onChange={handleChange} />

            <select name="categorie" value={form.categorie} onChange={handleChange}>
                {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                ))}
            </select>

            <input name="image" placeholder="/images/nom-du-plat.jpg" value={form.image} onChange={handleChange} />

            <label>
                <input type="checkbox" name="disponible" checked={form.disponible} onChange={handleChange} />
                Disponible
            </label>

            <div>
                <button type="submit">{initialData ? "Enregistrer" : "Ajouter"}</button>
                {onCancel && <button type="button" onClick={onCancel}>Annuler</button>}
            </div>
        </form>
    );
}

export default DishForm;