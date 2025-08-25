import React from "react";
import "./Button.css";
// 🔘 Reusable Button
function Button({ children, onClick, disabled }) {
  return (
    <>
      <button className="button" onClick={onClick} disabled={disabled}>
        {children}
      </button>
    </>
  );
}

export default Button;
