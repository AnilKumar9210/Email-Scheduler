import React, { useContext, useState } from "react";
import user from "../assets/user.png";
import "./Section.css";
import { motion } from "framer-motion";
import clock from "../assets/clock.png";
import send from "../assets/send.png";
import { AppContext } from "../Context/Context";
import { useNavigate } from "react-router-dom";
import userLogo from "../assets/user.png"

const LeftSec = () => {
  const [isActive, setIsActive] = useState("scheduled");

  const navigate = useNavigate();

  const { user,setIsLogin } = useContext(AppContext);

  const handleLogout = ()=> {
    localStorage.removeItem ("token");
    setIsLogin (false)
    navigate ("/login")
  }

  return (
    <div className="left-sec">
      <div className="brand-logo">
        <span className="brand-name">ONB</span>
        <div className="user">
          <img src={user.userProfile?user.userProfile :userLogo} alt="" />

          <div className="user-details">
            <span className="user-name">{user?.userName ? user.userName : "Jhon Wick"}</span>
            <span className="user-email">{user?.email || "onb@gmail.com"}</span>
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{
            backgroundColor: "#63a763",
            border: "white",
            color: "white",
          }}
          transition={{ duration: 0.3, ease: "easeIn", stiffness: 5 }}
          className="compose"
          onClick={() => {
            navigate("/compose");
          }}
        >
          compose
        </motion.button>

        <div className="navigate">
          <div className="core">
            <span>Core</span>
            <ul>
              <li
                onClick={() => setIsActive("scheduled")}
                className={`${isActive === "scheduled" ? "active" : ""}`}
              >
                <span className="nav-logo">
                  <img src={clock} alt="" />
                </span>
                <span className="nav-item">Scheduled</span>
                <span className="count">100</span>
              </li>
              <li
                onClick={() => setIsActive("sent")}
                className={`${isActive === "sent" ? "active" : ""}`}
              >
                <span className="nav-logo">
                  <img src={send} alt="" />
                </span>
                <span className="nav-item">Sent</span>
                <span className="count">100</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <button class="Btn" onClick={handleLogout}>
        <div class="sign">
          <svg viewBox="0 0 512 512">
            <path d="M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z"></path>
          </svg>
        </div>

        <div class="text">Logout</div>
      </button>
    </div>
  );
};

export default LeftSec;
