import React, {useState, useEffect} from "react";
import { CATEGORIES } from "./dishesSlice";

const EMPTY ={name:"",price:"",category:CATEGORIES[1],description:"",available:true};

export default function DishForm({initialData,onSubmit,onCancel}){
    const [form,setForm] = useState(EMPTY);
    const [error, setError] = useState("");

    useEffect(()=>{
        setForm(initialData ? {...EMPTY, ...initialData}:EMPTY);
    },[initialData]);

    const handleChange = (e) => {
        const{name,value,type,checked}=e.target;
        setForm((f) => ({...f,[name]:type === "checkbox"? checked : value}));
    };

const handleSubmit = (e)=>{
    e.preventDefault();
    if(!form.name.trim())return setError ("le nom est obligatoire.");
    if(!(Number(form.price)>0))return setError("le prix doit etre superieur a 0.");
    setError("");
    onSubmit({ ...form, name: form.name.trim(), price: Number(form.price) });
    if (!initialData)setForm(EMPTY);
    };
    return(
         <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 380 }}
    >
      <h3>{initialData ? "Modifier le plat" : "Ajouter un plat"}</h3>
      {error && <div style={{ color: "crimson" }}>{error}</div>}
      <input name="name" placeholder="Nom du plat" value={form.name} onChange={handleChange} />
      <input
        name="price"
        type="number"
        step="0.01"
        placeholder="Prix"
        value={form.price}
        onChange={handleChange}
      />
      <select name="category" value={form.category} onChange={handleChange}>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />
      <label>
        <input type="checkbox" name="available" checked={form.available} onChange={handleChange} />{" "}
        Disponible
      </label>
      <div style={{ display: "flex", gap: 8 }}>
        <button type="submit">{initialData ? "Enregistrer" : "Ajouter"}</button>
        {onCancel && (
          <button type="button" onClick={onCancel}>
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}