import React, { useState } from "react";
import user from "../assets/user.png";
import "./LeftSec.css";
import { easeInOut, motion } from "framer-motion";
import clock from "../assets/clock.png"
import send from "../assets/send.png"

const LeftSec = () => {

    const [isActive,setIsActive] = useState ("scheduled")

  return (
    <div className="left-sec">
      <div className="brand-logo">
        <span className="brand-name">ONB</span>
        <div className="user">
          <img src={user} alt="" />

          <div className="user-details">
            <span className="user-name">Oliver Brown</span>
            <span className="user-email">oliverbrown@gmail.com</span>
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
        >
          compose
        </motion.button>

        <div className="navigate">
          <div className="core">
            <span>Core</span>
            <ul>
              <li onClick={()=>setIsActive ("scheduled")} className={`${isActive === "scheduled" ? "active" : ""}`}>
                <span className="nav-logo">
                  <img src={clock} alt="" />
                </span>
                <span className="nav-item">Scheduled</span>
                <span className="count">100</span>
              </li>
              <li onClick={()=>setIsActive ("sent")} className={`${isActive === "sent" ? "active" : ""}`}>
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
    </div>
  );
};

export default LeftSec;
