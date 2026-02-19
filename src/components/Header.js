import React from "react";

export default function Header({ title, showBack }) {
  return (
    <header className="header">
      {showBack ? <span className="back-arrow">&#8249;</span> : <span className="back-spacer" />}
      <h2>{title}</h2>
    </header>
  );
}
