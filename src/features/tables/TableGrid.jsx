import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchTables,
  addTable,
  updateTable,
  deleteTable,
} from "./tablesSlice";

function TableGrid() {
  const dispatch = useDispatch();

  const tables = useSelector((state) => state.tables.list);
  const etat = useSelector((state) => state.tables.etat);
  const error = useSelector((state) => state.tables.error);

  const [showForm, setShowForm] = useState(false);
  const [numero, setNumero] = useState("");
  const [places, setPlaces] = useState("");
  useEffect(() => {
    dispatch(fetchTables());
  }, [dispatch]);

  const etatClasses = {
    libre: "available",
    occupée: "occupied",
    reserved: "reserved",
  };

  const etatLabels = {
    libre: "Disponible",
    occupée: "Occupée",
    reserved: "Réservée",
  };

  function toggleEtat(table) {
    const newEtat =
      table.etat === "libre" ? "occupee" : "libre";

    dispatch(
      updateTable({
        ...table,
        etat: newEtat,
      })
    );
  }

  function removeTable(id) {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette table ?")) {
      dispatch(deleteTable(id));
    }
  }
async function handleAddTable(e) {
    e.preventDefault();

    try {
      await dispatch(
        addTable({
          numero: Number(numero),
          places: Number(places),
          etat: "libre"
        })
      ).unwrap();

       dispatch(fetchTables());

      setNumero("");
      setPlaces("");
      setShowForm(false);
    } catch (error) {
      console.error("Erreur lors de l'ajout :", error);
    }
  }
  return (
     <div>
      <h2>Gestion des tables</h2>

      <button
        type="button"
        onClick={() => setShowForm(!showForm)}
      >
        + Ajouter une table
      </button>

      {showForm && (
        <form onSubmit={handleAddTable}>
          <h3>Nouvelle table</h3>

          <input
            type="number"
            placeholder="Numéro de table"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            required
            min="1"
          />

          <input
            type="number"
            placeholder="Nombre de places"
            value={places}
            onChange={(e) => setPlaces(e.target.value)}
            required
            min="1"
          />

          <button type="submit">Ajouter</button>

          <button
            type="button"
            onClick={() => setShowForm(false)}
          >
            Annuler
          </button>
        </form>
      )}

      {etat === "loading" && <p>Chargement des tables...</p>}

      {etat === "failed" && <p>Erreur : {error}</p>}

      {etat === "succeeded" && tables.length === 0 && (
        <p>Aucune table disponible.</p>
      )}
       <div className="table-grid">
      {tables.map((table) => (
        <div
          key={table.id}
          className={`table-card ${
            etatClasses[table.etat] || "available"
          }`}
        >
          <h3>Table {table.numero || table.id}</h3>

          <p>
            Places : {table.places || table.capacity || 0}
          </p>

          <span>
            {etatLabels[table.etat] || "Disponible"}
          </span>

          <div className="table-actions">
            <button
              type="button"
              onClick={() => toggleEtat(table)}
            >
              {table.etat === "libre" ? "Occuper" : "Libérer"}
            </button>

            <button
              type="button"
              onClick={() => removeTable(table.id)}
            >
              Supprimer
            </button>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
}


export default TableGrid;
