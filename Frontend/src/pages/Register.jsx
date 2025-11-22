import { useState } from 'react';
import API from '../utils/axiosConfig';
import { useNavigate, Link } from 'react-router-dom';
import "../main.css";

export default function Register() {
  const n = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // Validation function
  const validate = () => {
    let temp = {};

    if (!form.name.trim()) temp.name = "Name is required";
    if (!form.email.trim()) temp.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      temp.email = "Enter a valid email";

    if (!form.password.trim()) temp.password = "Password is required";
    else if (form.password.length < 6)
      temp.password = "Password must be at least 6 characters";

    setErrors(temp);

    return Object.keys(temp).length === 0; // true if no errors
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return; // stop submission if errors

    await API.post("/auth/register", form);
    n("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <img src="/logo.png" alt="logo" className="auth-logo" />

        <h2>Create Account</h2>

        <form onSubmit={submit} className="auth-form">

          {/* NAME INPUT */}
          <input
            placeholder="Name"
            className={errors.name ? "error-input" : ""}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              setErrors({ ...errors, name: "" });
            }}
          />
          {errors.name && <p className="error-text">{errors.name}</p>}

          {/* EMAIL INPUT */}
          <input
            placeholder="Email"
            type="email"
            className={errors.email ? "error-input" : ""}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              setErrors({ ...errors, email: "" });
            }}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}

          {/* PASSWORD INPUT */}
          <input
            placeholder="Password"
            type="password"
            className={errors.password ? "error-input" : ""}
            onChange={(e) => {
              setForm({ ...form, password: e.target.value });
              setErrors({ ...errors, password: "" });
            }}
          />
          {errors.password && <p className="error-text">{errors.password}</p>}

          <button type="submit">Sign Up</button>
        </form>

        <p className="switch-auth">
          Already registered? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}
