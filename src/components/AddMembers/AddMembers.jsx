import { useState } from "react";
import myApi from "../../api/apiHandler";
import "./AddMembers.css";

const AddMembers = ({ family, isAdmin, setFamily }) => {
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const response = await myApi.get("/api/users", {
        params: { search },
      });
      setSearchResults(response.data);
    } catch (error) {
      console.log("Error in search:", error);
    }
  };

  const handleAddMember = async (addedUserId) => {
    try {
      const response = await myApi.put(
        `/api/families/${family._id}/members/add`,
        { addedUserId }
      );
      setFamily(response.data);
    } catch (error) {
      console.error("Failed to add this member", error);
    }
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <section className="AddMembers page-section">
      <h3>Add Members to your family</h3>
      <p>You see this because you're admin of this family.</p>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={search}
          onChange={handleChange}
          placeholder="Search by name or email"
          aria-label="Search by name or email"
        />
        <button className="btn" type="submit">
          Search
        </button>
      </form>
      <ul>
        {searchResults.map((user) => (
          <li key={user._id}>
            <span>
              <strong>{user.username}</strong> {user.email}
            </span>
            {family.members.includes(user._id) ? (
              <span>Member</span>
            ) : (
              <button
                className="add-member-button btn-text"
                onClick={() => handleAddMember(user._id)}
                aria-label={`Add ${user.username} to the family`}
              >
                Add
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AddMembers;
