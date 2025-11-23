import React, { useState, useContext } from "react";
import { AuthContext } from "./AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();

    const ok = login(form.email, form.password);
    if (!ok) return alert("Invalid email or password");

    navigate("/");
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl mb-4 font-bold text-center">Login</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-xl space-y-4"
      >
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          className="w-full border p-2 rounded"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          className="w-full border p-2 rounded"
        />

        <button className="bg-blue-600 text-white w-full py-2 rounded-lg">
          Login
        </button>

        <p className="text-center">
          Don't have an account?
          <Link className="text-blue-600" to="/auth/signup"> Create one</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
