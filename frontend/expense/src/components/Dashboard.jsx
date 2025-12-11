// import React, { useEffect, useState } from "react";
// import api from "../services/api";
// import ExpenseList from "./ExpenseList";
// import ExpenseForm from "./ExpenseForm";

// export default function Dashboard() {
//   const [expenses, setExpenses] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const fetchExpenses = async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/expenses");
//       setExpenses(res.data);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to load expenses");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchExpenses();
//   }, []);

//   const addExpense = (exp) => setExpenses((p) => [exp, ...p]);
//   const updateExpense = (updated) => setExpenses((p) => p.map((e) => (e._id === updated._id ? updated : e)));
//   const deleteExpense = (id) => setExpenses((p) => p.filter((e) => e._id !== id));

//   return (
//     <div style={{ marginTop: 20 }}>
//       <h2>Dashboard</h2>
//       <ExpenseForm onAdd={addExpense} />
//       {loading ? <p>Loading...</p> : <ExpenseList expenses={expenses} onUpdate={updateExpense} onDelete={deleteExpense} />}
//     </div>
//   );
// }



// src/components/Dashboard.jsx
import React, { useEffect, useState, useRef } from "react";
import api from "../services/api";
import ExpenseList from "./ExpenseList";
import ExpenseForm from "./ExpenseForm";
import TimelineView from "./TimelineView";

/**
 * Dashboard with Search, Filters, Sort and Timeline toggle
 */
export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);

  // filter / search state
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sortBy, setSortBy] = useState(""); // "amount", "amount_asc", etc.

  // categories are inferred from existing expenses OR you can hardcode common ones
  const [categories, setCategories] = useState([]);

  // debounce timer ref for search
  const searchTimer = useRef(null);

  // fetch expenses with optional query params
  const fetchExpenses = async (opts = {}) => {
    setLoading(true);
    try {
      const params = {
        ...(opts.search !== undefined ? { search: opts.search } : search ? { search } : {}),
        ...(opts.category !== undefined ? { category: opts.category } : category ? { category } : {}),
        ...(opts.from !== undefined ? { from: opts.from } : from ? { from } : {}),
        ...(opts.to !== undefined ? { to: opts.to } : to ? { to } : {}),
        ...(opts.sortBy !== undefined ? { sortBy: opts.sortBy } : sortBy ? { sortBy } : {}),
      };

      const res = await api.get("/expenses", { params });
      setExpenses(res.data || []);

      // update categories list from the returned expenses (unique)
      const unique = Array.from(new Set((res.data || []).map((e) => e.category).filter(Boolean)));
      setCategories(unique);
    } catch (err) {
      console.error("Failed to fetch expenses:", err);
      alert("Failed to load expenses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // initial fetch
    fetchExpenses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Add / Update / Delete handlers (same behaviour as before)
  const addExpense = (exp) => setExpenses((p) => [exp, ...p]);
  const updateExpense = (updated) =>
    setExpenses((p) => p.map((e) => (e._id === updated._id ? updated : e)));
  const deleteExpense = (id) => setExpenses((p) => p.filter((e) => e._id !== id));

  // handle search with debounce
  const handleSearchChange = (e) => {
    const v = e.target.value;
    setSearch(v);

    if (searchTimer.current) clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      fetchExpenses({ search: v, category, from, to, sortBy });
    }, 450);
  };

  // handle filter apply (explicit)
  const applyFilters = () => {
    fetchExpenses({ search, category, from, to, sortBy });
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setFrom("");
    setTo("");
    setSortBy("");
    fetchExpenses({ search: "", category: "", from: "", to: "", sortBy: "" });
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Dashboard</h2>

      {/* FILTER BAR */}
      <div
        style={{
          display: "flex",
          gap: 8,
          alignItems: "center",
          flexWrap: "wrap",
          marginBottom: 12,
        }}
      >
        <button onClick={() => setShowTimeline((s) => !s)} style={{ padding: "8px 12px" }}>
          {showTimeline ? "Show List" : "Show Timeline"}
        </button>

        <input
          placeholder="Search by title or notes..."
          value={search}
          onChange={handleSearchChange}
          style={{ minWidth: 200, padding: 8 }}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: 8 }}>
          <option value="">All categories</option>
          {/* show categories discovered or example ones */}
          {categories.length === 0 ? (
            <>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
            </>
          ) : (
            categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))
          )}
        </select>

        <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
          From
          <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
        </label>

        <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
          To
          <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
        </label>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: 8 }}>
          <option value="">Sort: default</option>
          <option value="amount">Sort by amount (desc)</option>
          <option value="amount_asc">Sort by amount (asc)</option>
        </select>

        <button onClick={applyFilters} style={{ padding: "8px 12px" }}>
          Apply
        </button>
        <button onClick={clearFilters} style={{ padding: "8px 12px" }}>
          Clear
        </button>
      </div>

      {/* EXPENSE FORM */}
      <ExpenseForm onAdd={addExpense} />

      {/* EXPENSE LIST or TIMELINE */}
      {loading ? (
        <p>Loading...</p>
      ) : showTimeline ? (
        <TimelineView expenses={expenses} />
      ) : (
        <ExpenseList expenses={expenses} onUpdate={updateExpense} onDelete={deleteExpense} />
      )}
    </div>
  );
}

