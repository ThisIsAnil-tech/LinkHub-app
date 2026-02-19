import React from "react";
import "../styles/icons.css";

const IconButton = ({ icon, onClick, title, type = "button" }) => {
  return (
    <button className="icon-btn" onClick={onClick} title={title} type={type}>
      <img src={icon} alt={title} />
    </button>
  );
};

export default IconButton;