import React from "react";
import "./Header.css";

function Header({ onSearch }) {
  return (
    <div className="header">
      <h2>Welcome to My Drive</h2>
      <input className="searchBar"
        type="text"
        placeholder="Search in Drive"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}

export default Header;
