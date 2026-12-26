import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import myApi from "../../api/apiHandler";
import getErrorMessage from "../../api/getErrorMessage";
import "./AuthPages.css";

const SignUpPage = () => {
  const [formState, setFormState] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const key = e.target.id;
    const value = e.target.value;
    setFormState({ ...formState, [key]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    try {
      await myApi.post(`/auth/signup`, formState);
      navigate("/login");
    } catch (error) {
      console.error("Error signing up", error);
      setIsSaving(false);
      setError(getErrorMessage(error));
    }
  };

  return (
    <main className="auth-page">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Sign up</h2>
        <div className="field">
          <label htmlFor="username">Name</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            onChange={handleChange}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input
            type="email"
            id="email"
            autoComplete="email"
            onChange={handleChange}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="new-password"
            onChange={handleChange}
            required
          />
        </div>
        {error && <p className="form-error">{error}</p>}
        <button className="btn" disabled={isSaving}>
          Sign up
        </button>
        <p>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </main>
  );
};

export default SignUpPage;
