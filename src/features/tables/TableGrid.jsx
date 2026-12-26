import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchTables, addTable, updateTable, deleteTable } from "./tablesSlice";
import styles from "./TableGrid.module.css";
import shared from "../../styles/Shared.module.css";

function TableGrid() {
  const dispatch = useDispatch();

  const tables = useSelector((state) => state.tables.list);
  const status = useSelector((state) => state.tables.status);
  const error = useSelector((state) => state.tables.error);

  const [showForm, setShowForm] = useState(false);
  const [numero, setNumero] = useState("");
  const [places, setPlaces] = useState("");
  const [actionError, setActionError] = useState("");
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  useEffect(() => {
    dispatch(fetchTables());
  }, [dispatch]);

  const etatClasses = {
    libre: "available",
    occupee: "occupied",
    reserved: "reserved",
  };

  const etatLabels = {
    libre: "Available",
    occupee: "Occupied",
    reserved: "Reserved",
  };

  function toggleEtat(table) {
    const newEtat = table.etat === "libre" ? "occupee" : "libre";

    dispatch(
      updateTable({
        ...table,
        etat: newEtat,
      }),
    );
  }

  function removeTable(id) {
    dispatch(deleteTable(id));
    setPendingDeleteId(null);
  }
  async function handleAddTable(e) {
    e.preventDefault();
    setActionError("");

    try {
      await dispatch(
        addTable({
          numero: Number(numero),
          places: Number(places),
          etat: "libre",
        }),
      ).unwrap();

      dispatch(fetchTables());

      setNumero("");
      setPlaces("");
      setShowForm(false);
    } catch (error) {
      setActionError("Could not add table: " + error.message);
    }
  }
  return (
    <div>
      <h2>Table management</h2>

      <button type="button" onClick={() => setShowForm(!showForm)}>
        + Add a table
      </button>

      {showForm && (
        <form className={styles.tableForm} onSubmit={handleAddTable}>
          <h3>New table</h3>

          <input
            type="number"
            placeholder="Table number"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            required
            min="1"
          />

          <input
            type="number"
            placeholder="Number of seats"
            value={places}
            onChange={(e) => setPlaces(e.target.value)}
            required
            min="1"
          />

          <button type="submit">Add table</button>

          <button type="button" onClick={() => setShowForm(false)}>
            Cancel
          </button>
        </form>
      )}

      {status === "loading" && <p>Loading tables...</p>}

      {error && <p className={shared.error}>Error: {error}</p>}
      {actionError && <p className={shared.error}>{actionError}</p>}

      {status === "succeeded" && tables.length === 0 && <p>No tables yet.</p>}
      <div className={styles.tableGrid}>
        {tables.map((table) => (
          <div
            key={table.id}
            className={`${styles.tableCard} ${styles[etatClasses[table.etat] || "available"]}`}
          >
            <h3>Table {table.numero || table.id}</h3>

            <p>Seats: {table.places || table.capacity || 0}</p>

            <span>{etatLabels[table.etat] || "Available"}</span>

            <div className={styles.tableActions}>
              <button type="button" onClick={() => toggleEtat(table)}>
                {table.etat === "libre" ? "Occupy" : "Free"}
              </button>

              {pendingDeleteId === table.id ? (
                <>
                  <hr className={styles.deleteDivider} />
                  <span className={styles.deletePrompt}>
                    Delete this table?
                  </span>
                  <button
                    type="button"
                    className={styles.confirmDelete}
                    onClick={() => removeTable(table.id)}
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDeleteId(null)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setPendingDeleteId(table.id)}
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TableGrid;
