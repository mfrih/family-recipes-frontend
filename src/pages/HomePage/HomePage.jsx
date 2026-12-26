import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/auth.context";
import "./HomePage.css";

function HomePage() {
  const { isLoggedIn } = useContext(AuthContext);
  return (
    <main className="HomePage">
      <div className="home-text">
        <h1>Welcome to Cassoles & Tajines</h1>
        <p className="home-tagline">A place where every flavor tells a story.</p>
        <p>
          Store and share your family's most guarded secret: Your family
          recipes!
        </p>
        {isLoggedIn ? (
          <Link className="btn" to="/welcome">
            Open my recipe books
          </Link>
        ) : (
          <>
            <p>New to our community? Let's get started!</p>
            <Link className="btn" to="/signup">
              Join Now
            </Link>
          </>
        )}
      </div>
      <img
        src="/table-familiale.jpg"
        alt="A family sharing a meal around a large table"
      />
    </main>
  );
}

export default HomePage;
