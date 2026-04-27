import React from "react";
const Header = ({ setSearch, setFilter }) => {
  return (
    <div style={{ padding: "10px", background: "#eee" }}>
      <input
        type="text"
        placeholder="Search country / region / code..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        <option value="true">Independent</option>
        <option value="false">Dependent</option>
      </select>
    </div>
  );
};

export default Header;