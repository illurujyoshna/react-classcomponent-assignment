import React from "react";

const StatusMessage= ({ status }) => {
  const colormap = {
    success: "green",
    error: "red",
    warning: "orange",
  };

  return (
    <div className="page">
      <h2>StatusBox</h2>
      <div
        className="status-box"
        style={{
          background: colormap[status] || "gray",
          padding: 20,
          color: "white",
          borderRadius: 8,
        }}
      >
        Status: {status}
      </div>
    </div>
  );
};

export default StatusMessage;