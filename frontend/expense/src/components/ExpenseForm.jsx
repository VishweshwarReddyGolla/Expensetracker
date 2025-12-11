import React, { useState } from "react";
import api from "../services/api";

export default function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState({ title: "", amount: "", category: "", date: "", notes: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, amount: Number(form.amount) };
      const res = await api.post("/expenses", payload);
      onAdd(res.data);
      setForm({ title: "", amount: "", category: "", date: "", notes: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to create expense");
    }
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 20 }}>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
      <input name="amount" placeholder="Amount" value={form.amount} onChange={handleChange} required />
      <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
      <input name="date" type="date" value={form.date} onChange={handleChange} />
      <input name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} />
      <button type="submit">Add Expense</button>
    </form>
  );
}
