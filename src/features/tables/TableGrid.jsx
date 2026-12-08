import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchTables,
  updateTable,
  deleteTable,
} from "./tablesSlice";

function TableGrid() {
  const dispatch = useDispatch();

  const tables = useSelector((state) => state.tables.list);
  const status = useSelector((state) => state.tables.status);
  const error = useSelector((state) => state.tables.error);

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

  return (
    <div className="table-grid">
      {status === "loading" && <p>Chargement des tables...</p>}

      {status === "failed" && <p>Erreur : {error}</p>}

      {status === "succeeded" && tables.length === 0 && (
        <p>Aucune table disponible.</p>
      )}

      {tables.map((table) => (
        <div
          key={table.id}
          className={`table-card ${
            statusClasses[table.status] || "available"
          }`}
        >
          <h3>Table {table.number || table.id}</h3>

          <p>
            Places : {table.seats || table.capacity || 0}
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
  );
}

export default TableGrid;
