import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Episode from "./pages/Episode";
import Locations from "./pages/Location";

function App() {
  return (
    <Router>
      <div className="sticky top-0">
        <Navbar />
      </div>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/episode" element={<Episode />} />

        <Route path="/location" element={<Locations />} />
      </Routes>
    </Router>
  );
}
export default App;
