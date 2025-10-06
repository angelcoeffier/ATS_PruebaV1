import React from "react";
import JobPost from "../components/JobPost";
import "../assets/home.css";

const Home = () => {
    const listaVacancia = [
        {
            id: 1,
            title: "Desarrollador Full Stack",
            description: "Trabajo en desarrollo de software.",
        },
        {
            id: 2,
            title: "Diseñador UX/UI",
            description: "Trabajo en diseño de interfaces.",
        },
    ];

    return (
        <div>
            <h1>Vacantes Disponibles</h1>
            <nav>
                <a href="/">Iniciar sesión</a>
                <a href="/dashboard"> Vista reclutador </a>
                <a href="/postulante">Vista postulante</a>
            </nav>
            <div>
                {listaVacancia.map((job) => (
                    <JobPost key={job.id} job={job} />
                ))}
            </div>
        </div>
    );
};

export default Home;
