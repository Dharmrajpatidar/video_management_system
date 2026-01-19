import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Cameras from "./pages/Cameras";
import Live from "./pages/Live";

export default function App() {
  return (
    <>
      <div className="nav">
        <div><b>VMS</b></div>
        <Link to="/">Cameras</Link>
        <Link to="/live">Live</Link>
      </div>

      <Routes>
        <Route path="/" element={<Cameras />} />
        <Route path="/live" element={<Live />} />
      </Routes>
    </>
  );
}
