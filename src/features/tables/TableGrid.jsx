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
  const status = useSelector((state) => state.tables.status);
  const error = useSelector((state) => state.tables.error);

  const [showForm, setShowForm] = useState(false);
  const [number, setNumber] = useState("");
  const [places, setPlaces] = useState("");
  useEffect(() => {
    dispatch(fetchTables());
  }, [dispatch]);

  const statusClasses = {
    libre: "available",
    occupée: "occupied",
    reserved: "reserved",
  };

  const statusLabels = {
    libre: "Disponible",
    occupée: "Occupée",
    reserved: "Réservée",
  };

  function toggleStatus(table) {
    const newStatus =
      table.status === "libre" ? "occupée" : "libre";

    dispatch(
      updateTable({
        ...table,
        status: newStatus,
      })
    );
  }

  function removeTable(id) {
    dispatch(deleteTable(id));
  }
async function handleAddTable(e) {
    e.preventDefault();

    try {
      await dispatch(
        addTable({
          number: Number(number),
          places: Number(places),
        })
      ).unwrap();

       dispatch(fetchTables());

      setNumber("");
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
            value={number}
            onChange={(e) => setNumber(e.target.value)}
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

      {status === "loading" && <p>Chargement des tables...</p>}

      {status === "failed" && <p>Erreur : {error}</p>}

      {status === "succeeded" && tables.length === 0 && (
        <p>Aucune table disponible.</p>
      )}
       <div className="table-grid">
      {tables.map((table) => (
        <div
          key={table.id}
          className={`table-card ${
            statusClasses[table.status] || "available"
          }`}
        >
          <h3>Table {table.number || table.id}</h3>

          <p>
            Places : {table.places || table.capacity || 0}
          </p>

          <span>
            {statusLabels[table.status] || "Disponible"}
          </span>

          <div className="table-actions">
            <button
              type="button"
              onClick={() => toggleStatus(table)}
            >
              {table.status === "libre" ? "Occuper" : "Libérer"}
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
