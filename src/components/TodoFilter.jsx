import React from "react";

export default function TodoFilter({ currentFilter, onChangeFilter }) {
  const filters = ["all", "active", "completed"];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "10px",
        margin: "20px 0",
      }}
    >
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onChangeFilter(filter)}
          style={{
            padding: "8px 14px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            cursor: "pointer",
            background:
              currentFilter === filter ? "#007bff" : "white",
            color: currentFilter === filter ? "white" : "#333",
            fontWeight: currentFilter === filter ? "bold" : "normal",
          }}
        >
          {filter.charAt(0).toUpperCase() + filter.slice(1)}
        </button>
      ))}
    </div>
  );
}
