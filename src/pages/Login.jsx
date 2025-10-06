import React, { useState } from "react";
import Reclutador from "./Dashboard";
import { useNavigate } from "react-router-dom";
import "../assets/login.css";
import logo from "../assets/logo.jpg";

export default function Login() {
    const navigate = useNavigate();
    const [user, setUser] = useState("");
    const [pass, setPass] = useState("");
    const [logeado, setLogeado] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        "Rápido y fácil de usar",
        "Ahorra tiempo en el reclutamiento",
        "Optimiza el proceso de selección",
        "Plataforma 100% segura",
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const usuario = {
        user: "admin",
        pass: "123",
    };

    function handleLogin(e) {
        e.preventDefault();

        if (user === "admin" && pass === "123") {
            alert("Inicio de sesión correcto");
            setLogeado(true);
            navigate("/dashboard");
            setError("");
        } else if (user === "asd" && pass === "asd") {
            alert("Inicio de sesión correcto");
            setLogeado(true);
            navigate("/home");
            setError("");
        } else {
            alert("Usuario y/o contraseña incorrectos. Intente nuevamente.");
            setUser("");
            setPass("");
        }
    }

    if (logeado) {
        return null;
    }

    return (
        <>
            <div className="login-container">
                <div className="left-side">
                    <img
                        src={logo}
                        alt="Logo de la empresa"
                        className="company-logo"
                    />
                    <div className="slider">
                        <p>{slides[currentSlide]}</p>
                        <button onClick={nextSlide}>Siguiente</button>
                    </div>
                </div>
                <div className="right-side">
                    <div className="container">
                        <form className="form">
                            <h2 className="heading"> INICIO DE SESIÓN </h2>

                            <div className="input-field">
                                <input
                                    type="text"
                                    value={user}
                                    onChange={(e) => setUser(e.target.value)}
                                    required
                                    placeholder=" "
                                />
                                <label htmlFor="usuario">Usuario</label>
                            </div>

                            <div className="input-field">
                                <input
                                    type="password"
                                    value={pass}
                                    onChange={(e) => setPass(e.target.value)}
                                    required
                                    placeholder=" "
                                />
                                <label>Password</label>
                            </div>

                            <div className="btn-container">
                                <button className="btn" onClick={handleLogin}>
                                    Ingresar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
