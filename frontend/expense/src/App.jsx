import React, { useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import Dashboard from "./components/Dashboard";

// Simple login/signup inline (for quick testing)
function AuthForms() {
  const { login } = useContext(AuthContext);
  const [mode, setMode] = React.useState("login");
  const [form, setForm] = React.useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // use fetch directly to backend endpoints (quick, small)
  const submit = async (e) => {
    e.preventDefault();
    const url = mode === "login" ? "/auth/login" : "/auth/signup";
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"}${url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || data.message || "Auth failed");
      login(data.token, data.user);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "40px auto" }}>
      <h2>{mode === "login" ? "Login" : "Signup"}</h2>
      <form onSubmit={submit}>
        {mode === "signup" && (
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        )}
        <br />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <br />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <br />
        <button type="submit">{mode === "login" ? "Login" : "Create account"}</button>
      </form>
      <p style={{ marginTop: 10 }}>
        {mode === "login" ? "Need an account?" : "Already have an account?"}{" "}
        <button onClick={() => setMode(mode === "login" ? "signup" : "login")}>
          {mode === "login" ? "Signup" : "Login"}
        </button>
      </p>
    </div>
  );
}

function Home() {
  const { user, logout } = useContext(AuthContext);
  return (
    <div style={{ padding: 20 }}>
      <h1>Smart Expense Tracker</h1>
      {user ? (
        <>
          <p>Welcome, {user.name}</p>
          <button onClick={logout}>Logout</button>
          <Dashboard />
        </>
      ) : (
        <AuthForms />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Home />
    </AuthProvider>
  );
}
