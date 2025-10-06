import { Link } from "react-router-dom";
import { useMemo } from "react";
import FormularioPostulante from "./ActualizarInfo";
import React from "react";
import imagen from "../assets/cv.jpg";

const ESTADOS = {
    en_revision: "En revisión",
    preseleccionado: "Preseleccionado",
    entrevista: "Entrevista",
    oferta: "Oferta",
    rechazado: "Rechazado",
};

function EtiquetaEstado({ estado }) {
    const estilo = {
        display: "inline-block",
        padding: "4px 8px",
        borderRadius: "8px",
        fontSize: "12px",
        background: "#f1f5f9",
    };

    if (estado === ESTADOS.oferta) estilo.background = "#dcfce7";
    if (estado === ESTADOS.entrevista) estilo.background = "#e0f2fe";
    if (estado === ESTADOS.preseleccionado) estilo.background = "#fef9c3";
    if (estado === ESTADOS.rechazado) estilo.background = "#fee2e2";

    return <span style={estilo}>{estado}</span>;
}

export default function Postulante() {
    const datosPersonales = {
        id: "1",
        nombre: "Ana",
        apellido: "Gomez",
        edad: "24",
        estudios: "Universitarios",
        experiencia: "2 años",
    };

    const postulaciones = useMemo(
        () => [
            {
                id: 101,
                puesto: "Desarrollador Frontend Jr.",
                empresa: "TechMate",
                fechaPostulacion: "2025-09-05",
                estado: ESTADOS.en_revision,
                cvUrl: "/cv/ana-gomez.pdf",
            },
            {
                id: 102,
                puesto: "Analista QA",
                empresa: "Pampa Soft",
                fechaPostulacion: "2025-09-06",
                estado: ESTADOS.preseleccionado,
                cvUrl: "/cv/ana-gomez.pdf",
            },
            {
                id: 103,
                puesto: "Soporte Técnico",
                empresa: "Delta IT",
                fechaPostulacion: "2025-09-07",
                estado: ESTADOS.entrevista,
                cvUrl: "/cv/ana-gomez.pdf",
            },
        ],
        []
    );

    const contenedor = { maxWidth: 900, margin: "24px 10px", padding: 12 };
    const tarjeta = {
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
    };
    const fila = {
        display: "flex",
        justifyContent: "space-between",
        gap: 12,
        flexWrap: "wrap",
    };
    const acciones = { display: "flex", gap: 8, alignItems: "center" };
    const boton = {
        padding: "6px 10px",
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        background: "#fff",
        cursor: "pointer",
    };

    return (
        <>
            <nav>
                <a href="/home">Home</a>
                <a href="/reclutador"> Vista reclutador </a>
            </nav>
            <div style={{ display: "flex" }}>
                <div style={contenedor}>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "20px",
                            border: "1px solid #ccc",
                            borderRadius: "8px",
                            padding: "10px 50px",
                            paddingBottom: "50px",
                        }}
                    >
                        <h2>DATOS PERSONALES</h2>
                        <img
                            src={imagen}
                            alt="Descripción de la imagen"
                            style={{
                                width: "100px",
                                height: "100px",
                                borderRadius: "50%", // Para que sea redonda
                                objectFit: "cover", // Para que no se deforme
                            }}
                        />
                        <label style={{ fontWeight: "bold" }}>Nombre:</label>
                        {datosPersonales.nombre}
                        <label style={{ fontWeight: "bold" }}>Apellido:</label>
                        {datosPersonales.apellido}
                        <label style={{ fontWeight: "bold" }}>Edad:</label>
                        {datosPersonales.edad}
                        <label style={{ fontWeight: "bold" }}>Estudios</label>
                        {datosPersonales.estudios}
                        <label style={{ fontWeight: "bold" }}>
                            Experiencia:
                        </label>
                        {datosPersonales.experiencia}
                        <label style={{ fontWeight: "bold" }}>CV:</label>
                        <a href="cv/ana-gomez.pdf">
                            CV de {datosPersonales.nombre}
                        </a>
                        <a href="/formPostulante" style={boton}>
                            Actualizar perfil
                        </a>
                    </div>
                </div>
                <div style={contenedor}>
                    <h2 style={{ marginBottom: 8 }}>Información</h2>
                    <p style={{ color: "#64748b", marginBottom: 20 }}>
                        Postulaciones recientes
                    </p>
                    <div>
                        {postulaciones.map((p) => (
                            <div key={p.id} style={tarjeta}>
                                <div style={fila}>
                                    <div>
                                        <h3 style={{ margin: 0 }}>
                                            {p.puesto}
                                        </h3>
                                        <p>{p.empresa}</p>
                                        <small>
                                            Postulado el {p.fechaPostulacion}
                                        </small>
                                    </div>
                                    <div>
                                        <EtiquetaEstado estado={p.estado} />
                                    </div>
                                </div>

                                <div style={{ ...fila, marginTop: 12 }}>
                                    <div style={acciones}>
                                        <Link
                                            to={`/postulante/postulaciones/${p.id}`}
                                            style={boton}
                                        >
                                            Ver detalle
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
