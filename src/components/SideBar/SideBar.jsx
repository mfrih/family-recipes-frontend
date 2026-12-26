import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./SideBar.css";
import myApi from "../../api/apiHandler";

function SideBar({ isOpen, onClose }) {
  const [families, setFamilies] = useState([]);

  const { pathname } = useLocation();

  useEffect(() => {
    const fetchFamilies = async () => {
      try {
        const response = await myApi.get(`/api/families/my-families`);
        setFamilies(response.data);
      } catch (error) {
        console.error("Error fetching families", error);
      }
    };

    fetchFamilies();
    // refreshed on navigation so that a new family shows up right away
  }, [pathname]);

  // while the menu covers the page (small screens): Escape closes it, the page doesn't scroll
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && <div className="SideBar-backdrop" onClick={onClose} />}
      <nav
        id="side-menu"
        className={isOpen ? "SideBar is-open" : "SideBar"}
        aria-label="Main menu"
      >
        <NavLink to="/welcome">
          <img src="/iconmonstr-home-1-16.png" alt="" /> Home
        </NavLink>
        <NavLink to="/recipes/search">
          <img src="/iconmonstr-magnifier-3-16.png" alt="" /> Search for recipes
        </NavLink>
        <NavLink to="/my-recipes">
          <img src="/iconmonstr-cook-1-16.png" alt="" /> My Recipes
        </NavLink>
        <NavLink to="/recipes/generated-by-MametteAI">
          <img src="/iconmonstr-magic-1-16.png" alt="" /> Ask Mamette
        </NavLink>

        <h3>Your Family Recipe Books</h3>
        {families.length === 0 && <p>You're not part of any family yet.</p>}
        {families.map((family) => (
          <NavLink to={`/my-families/${family._id}`} key={family._id}>
            {family.name}
          </NavLink>
        ))}
        <NavLink className="family-add-link" to="/my-families/add">
          Create a family
        </NavLink>
      </nav>
    </>
  );
}

export default SideBar;
