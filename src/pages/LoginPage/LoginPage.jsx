import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/auth.context";
import myApi from "../../api/apiHandler";
import getErrorMessage from "../../api/getErrorMessage";
// css for both auth pages is handleded in one file under the signup page
import "../SignUpPage/AuthPages.css";

const LoginPage = () => {
  const [formState, setFormState] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const { authenticateUser } = useContext(AuthContext);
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
      const response = await myApi.post(`/auth/login`, formState);
      const authToken = response.data.authToken;
      localStorage.setItem("authToken", authToken);
      await authenticateUser();
      navigate("/welcome");
    } catch (error) {
      console.error("Error logging in", error);
      setIsSaving(false);
      setError(getErrorMessage(error));
    }
  };
  return (
    <main className="auth-page">
      <form onSubmit={handleSubmit} className="auth-form">
        <h2>Log In</h2>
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
            autoComplete="current-password"
            onChange={handleChange}
            required
          />
        </div>
        {error && <p className="form-error">{error}</p>}
        <button className="btn" disabled={isSaving}>
          Login
        </button>
        <p>
          No account yet? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </main>
  );
};

export default LoginPage;
