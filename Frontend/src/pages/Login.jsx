import { useState } from 'react';
import API from '../utils/axiosConfig';
import { useNavigate, Link } from 'react-router-dom';
import "../main.css";

export default function Login() {
  const n = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  const validate = () => {
    let temp = {};

    if (!email.trim()) temp.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) temp.email = "Enter a valid email";

    if (!password.trim()) temp.password = "Password is required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;

    try {
      const res = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      n('/dashboard');
    } catch (err) {
      setServerError("Invalid email or password");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <img src="/logo.png" alt="logo" className="auth-logo" />

        <h2>Welcome Back</h2>
        <p className="subtitle">Login to continue</p>

        {serverError && <p className="error-text">{serverError}</p>}

        <input
          placeholder="Email"
          className={errors.email ? "error-input" : ""}
          onChange={e => {
            setEmail(e.target.value);
            setErrors({ ...errors, email: "" });
            setServerError("");
          }}
        />
        {errors.email && <p className="error-text">{errors.email}</p>}

        <input
          placeholder="Password"
          type="password"
          className={errors.password ? "error-input" : ""}
          onChange={e => {
            setPassword(e.target.value);
            setErrors({ ...errors, password: "" });
            setServerError("");
          }}
        />
        {errors.password && <p className="error-text">{errors.password}</p>}

        <button onClick={submit}>Login</button>

        <p className="switch-auth">
          Not registered? <Link to="/register">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
