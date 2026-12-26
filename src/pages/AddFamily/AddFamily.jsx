import { useState } from "react";
import myApi from "../../api/apiHandler";
import getErrorMessage from "../../api/getErrorMessage";
import { useNavigate } from "react-router-dom";
import "./AddFamily.css";

const AddFamily = () => {
  const [formState, setFormState] = useState({
    name: "",
  });

  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const navigate = useNavigate();
  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    try {
      const response = await myApi.post("/api/families", formState);
      navigate(`/my-families/${response.data._id}`);
    } catch (error) {
      console.error("Error creating family", error);
      setIsSaving(false);
      setError(getErrorMessage(error));
    }
  };

  const handleChange = (event) => {
    const key = event.target.id;
    const value = event.target.value;
    setFormState({ ...formState, [key]: value });
  };

  return (
    <>
      <h2 className="page-title">Create your own family</h2>
      <form className="AddFamily" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            value={formState.name}
            onChange={handleChange}
            id="name"
            required
          />
        </div>
        {error && <p className="form-error">{error}</p>}
        <button className="btn" disabled={isSaving}>
          Create family
        </button>
      </form>
    </>
  );
};

export default AddFamily;
