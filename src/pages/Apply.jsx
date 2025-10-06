import React, { useState } from "react";
import { useParams } from "react-router-dom";

const Apply = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        answer: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Aquí se enviaría la data al backend (luego de integrar base de datos)
        console.log(formData);
    };

    return (
        <>
            <nav>
                <a href="/">Iniciar sesión</a>
                <a href="/reclutador"> Vista reclutador </a>
                <a href="/postulante">Vista postulante</a>
            </nav>
            <div>
                <h1>Postúlate para la vacante {id}</h1>
                <form onSubmit={handleSubmit}>
                    <label>
                        Nombre:
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        Correo:
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        Responde la siguiente pregunta:
                        <input
                            type="text"
                            name="answer"
                            value={formData.answer}
                            onChange={handleChange}
                        />
                    </label>
                    <button type="submit">Enviar</button>
                </form>
            </div>
        </>
    );
};

export default Apply;
