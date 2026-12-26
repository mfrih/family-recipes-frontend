import { Link } from "react-router-dom";
import "./OneFamilyCard.css";

// A family recipe book, shown as the cover of a notebook
function OneFamilyCard({ family }) {
  // the text of the label shrinks so that its longest word fits on one line
  const longestWord = Math.max(
    ...family.name.split(/[\s-]+/).map((word) => word.length)
  );
  return (
    <Link to={`/my-families/${family._id}`} className="OneFamilyCard">
      <span className="cover-label" style={{ "--longest-word": longestWord + 1 }}>
        {family.name}
      </span>
    </Link>
  );
}

export default OneFamilyCard;
