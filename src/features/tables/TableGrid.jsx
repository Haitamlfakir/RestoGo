import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTables, addTable, updateTable, deleteTable } from "./tablesSlice";

export default function TableGrid() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.tables);

  const [number, setNumber] = useState("");
  const [seats, setSeats] = useState(4);

  useEffect(() => {
    if (status === "idle") dispatch(fetchTables());
  }, [status, dispatch]);

  function toggleStatus(table) {
    dispatch(updateTable({ id: table.id, status: table.status === "libre" ? "occupée" : "libre" }));
  }

  function handleAdd(e) {
    e.preventDefault();
    if (!number) return;
    dispatch(addTable({ number: Number(number), seats: Number(seats) }));
    setNumber("");
  }

  const free = list.filter((t) => t.status === "libre").length;

  return (
    <div style={{ padding: 16 }}>
      <h2>Tables du restaurant</h2>
      <p>{free} libre(s) / {list.length - free} occupée(s)</p>

      <form onSubmit={handleAdd} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input type="number" min="1" placeholder="N° table" value={number} onChange={(e) => setNumber(e.target.value)} />
        <input type="number" min="1" placeholder="Places" value={seats} onChange={(e) => setSeats(e.target.value)} />
        <button type="submit">Ajouter</button>
      </form>

      {status === "loading" && <p>Chargement...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12 }}>
        {list.map((t) => {
          const isFree = t.status === "libre";
          return (
            <div
              key={t.id}
              style={{
                border: "2px solid " + (isFree ? "green" : "crimson"),
                background: isFree ? "#eaf7ea" : "#fdeaea",
                borderRadius: 8,
                padding: 12,
                textAlign: "center",
                color: "#222",
              }}
            >
              <h3 style={{ margin: 0 }}>Table {t.number}</h3>
              <small>{t.seats} places</small>
              <p style={{ margin: "6px 0", fontWeight: "bold" }}>{t.status}</p>
              <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
                <button onClick={() => toggleStatus(t)}>{isFree ? "Occuper" : "Libérer"}</button>
                <button onClick={() => dispatch(deleteTable(t.id))}>✕</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}