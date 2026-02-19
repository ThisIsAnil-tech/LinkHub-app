import { useNavigate } from "react-router-dom";
import "../styles/fab.css";
import addIcon from "../source-img/add-button.png";

const FloatingAdd = () => {
  const navigate = useNavigate();

  return (
    <button
      className="fab"
      onClick={() => navigate("/dashboard")}
    >
      <img src={addIcon} alt="add"/>
    </button>
  );
};

export default FloatingAdd;