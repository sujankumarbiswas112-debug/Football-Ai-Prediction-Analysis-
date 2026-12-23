
import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  const menus = [
    "Dashboard",
    "All Matches",
    "Live Matches",
    "Upcoming Matches",
    "Match Analysis",
    "Over / Under",
    "BTTS Analysis",
    "Asian Handicap",
    "Odds & EV Calculator"
  ];

  return (
    <div style={{
      background: "#081511",
      color: "#fff",
      minHeight: "100vh",
      fontFamily: "Arial",
      padding: 18
    }}>
      <h2>⚽ Football AI Pro</h2>

      <p style={{color:"#9bb5a8"}}>
        Football Analysis & Prediction
      </p>

      <div style={{
        background:"#142a20",
        padding:16,
        borderRadius:12,
        marginBottom:20
      }}>
        <h3>Welcome to Football AI</h3>
        <p>
          Analyze matches. Study statistics.
          Make informed decisions.
        </p>
        <b style={{color:"#63e6a0"}}>
          System Status: Initializing
        </b>
      </div>

      <h3>Analysis Menu</h3>

      {menus.map((item, index) => (
        <div key={index} style={{
          background:"#142a20",
          padding:16,
          marginBottom:10,
          borderRadius:10,
          border:"1px solid #294637"
        }}>
          ⚽ {item}
        </div>
      ))}

      <div style={{
        background:"#142a20",
        padding:15,
        borderRadius:10,
        marginTop:20
      }}>
        <h3>Prediction Engine</h3>
        <p>Live football data: Not connected</p>
        <p>API: Pending configuration</p>
        <p style={{color:"#f5c46b"}}>
          Demo interface — no real predictions yet.
        </p>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root"))
  .render(<App />);
