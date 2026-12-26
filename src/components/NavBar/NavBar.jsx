import { useContext } from "react";
import { AuthContext } from "../../context/auth.context";
import { Link } from "react-router-dom";
import "./NavBar.css";

const NavBar = ({ hasMenu, isMenuOpen, onToggleMenu }) => {
  const { logOutUser, isLoggedIn, isLoading, user } = useContext(AuthContext);
  return (
    <header className="NavBar">
      {isLoggedIn && hasMenu && (
        <button
          className="menu-button"
          onClick={onToggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="side-menu"
          aria-label={isMenuOpen ? "Close the menu" : "Open the menu"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={isMenuOpen ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
      )}
      <Link className="nav-logo" to={isLoggedIn ? "/welcome" : "/"}>
        <img src="/cassoles_tajine_logo.png" alt="Cassoles & Tajines, home" />
      </Link>
      {!isLoading && (
        <nav className="nav-links" aria-label="Account">
          {!isLoggedIn ? (
            <>
              <Link to="/signup">Signup</Link>
              <Link to="/login">Login</Link>
            </>
          ) : (
            <>
              <span className="nav-username">{user.username}</span>
              <button onClick={logOutUser}>Logout</button>
            </>
          )}
        </nav>
      )}
    </header>
  );
};

export default NavBar;
