// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Apply from "./pages/Apply";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Postulante from "./pages/Postulante";
import FormularioPostulante from "./pages/ActualizarInfo";

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/home" element={<Home />} />
                <Route path="/apply/:id" element={<Apply />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/postulante" element={<Postulante />} />
                <Route
                    path="/formPostulante"
                    element={<FormularioPostulante />}
                />
            </Routes>
        </Router>
    );
};

export default App;
