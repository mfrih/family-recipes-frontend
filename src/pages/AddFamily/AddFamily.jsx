import { useState } from "react";
import myApi from "../../api/apiHandler";
import getErrorMessage from "../../api/getErrorMessage";
import { useNavigate } from "react-router-dom";
import "./AddFamily.css";

const AddFamily = () => {
  const [formState, setFormState] = useState({
    name: "",
    avatar: "",
  });

  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await myApi.post("/api/families", formState);
      navigate(`/my-families/${response.data._id}`);
    } catch (error) {
      console.error("Error creating family", error);
      setError(getErrorMessage(error));
    }
  };

  const handleChange = (event) => {
    const key = event.target.id;
    const value = event.target.value;
    setFormState({ ...formState, [key]: value });
  };

  return (
    <div className="AddFamily">
      <h2>Create your own family...</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            value={formState.name}
            onChange={handleChange}
            id="name"
            required
          />
        </div>
        <div>
          <label htmlFor="avatar">
            Add a picture of your family (coming soon)
          </label>
          <input
            type="text"
            value={formState.avatar}
            onChange={handleChange}
            id="avatar"
          />
        </div>
        {error && <p className="form-error">{error}</p>}
        <button>Create family</button>
      </form>
    </div>
  );
};

export default AddFamily;
