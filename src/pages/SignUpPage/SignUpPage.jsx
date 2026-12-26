import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

  const navigate = useNavigate();

  const handleChange = (e) => {
    const key = e.target.id;
    const value = e.target.value;
    setFormState({ ...formState, [key]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await myApi.post(`/auth/signup`, formState);
      navigate("/login");
    } catch (error) {
      console.error("Error signing up", error);
      setError(getErrorMessage(error));
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-form-container">
        <h2>Sign up</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <div>
            <label htmlFor="username">Name</label>
            <input type="text" id="username" onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="email">E-mail</label>
            <input type="email" id="email" onChange={handleChange} required />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" onChange={handleChange} required />
          </div>
          {error && <p className="form-error">{error}</p>}
          <button>Sign up</button>
        </form>
      </div>
    </div>
  );
};

export default SignUpPage;
