import { useId } from "react";
import "./Slider.css";

function Slider({ label, value, onChange }) {
  const id = useId();
  return (
    <div className="Slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{value}</output>
      <input
        type="range"
        id={id}
        min="0"
        max="10"
        step="1"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default Slider;
