import React from "react";
import api from "../services/api";

export default function ExpenseList({ expenses = [], onUpdate, onDelete }) {
  const handleDelete = async (id) => {
    if (!confirm("Delete this expense?")) return;
    try {
      await api.delete(`/expenses/${id}`);
      onDelete(id);
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div>
      {expenses.length === 0 ? (
        <p>No expenses yet</p>
      ) : (
        <ul>
          {expenses.map((e) => (
            <li key={e._id} style={{ marginBottom: 8 }}>
              <strong>{e.title}</strong> — ₹{e.amount} — {new Date(e.date).toLocaleDateString()}
              <div>
                <button
                  onClick={async () => {
                    const newNotes = prompt("Edit notes", e.notes || "");
                    if (newNotes == null) return;
                    try {
                      const res = await api.put(`/expenses/${e._id}`, { ...e, notes: newNotes });
                      onUpdate(res.data);
                    } catch (err) {
                      console.error(err);
                      alert("Update failed");
                    }
                  }}
                >
                  Edit
                </button>
                <button onClick={() => handleDelete(e._id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
