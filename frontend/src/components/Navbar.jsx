import React from "react";
import { useNavigate } from "react-router-dom";
import IconButton from "./IconButton";
import "../styles/navbar.css";
import { useContext, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import darkIcon from "../source-img/dark.png";
import homeIcon from "../source-img/home.png";
import loginIcon from "../source-img/enter.png";
import adminIcon from "../source-img/administrator.png";
import { jwtDecode } from "jwt-decode";

const Navbar = () => {
  const navigate = useNavigate();
  const { theme, setTheme } = useContext(ThemeContext);
  const token =
    localStorage.getItem("adminToken") ||
    sessionStorage.getItem("adminToken");
  let email = "";
  if (token) {
    try {
      email = jwtDecode(token).email;
    } catch {}
  }
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <IconButton
          icon={homeIcon}
          onClick={() => navigate("/")}
          title="Home"
        />
        <h2 className="logo">LinkHub</h2>
      </div>
      <div className={`nav-right ${open ? "show" : ""}`}>
        <IconButton
          icon={darkIcon}
          title="Toggle theme"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        />   
        {email && (
          <span className="admin-email">{email}</span>
        )}
        {!token ? (
          <IconButton
            icon={loginIcon}
            onClick={() => navigate("/admin")}
            title="Login"
          />
        ) : (
          <IconButton
            icon={adminIcon}
            onClick={() => navigate("/dashboard")}
            title="Dashboard"
          />
        )}
        <button className="menu-btn" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>
    </nav>
  );
};

export default Navbar;