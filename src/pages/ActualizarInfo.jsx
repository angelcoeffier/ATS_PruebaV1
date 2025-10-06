// src/vistas/FormularioPostulante.jsx
import { useState } from "react";

export default function FormularioPostulante() {
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [cv, setCv] = useState(null);

    const manejarSubmit = (e) => {
        e.preventDefault();

        alert(`Perfil actualizado:
                Nombre: ${nombre}
                Apellido: ${apellido}
                CV: ${cv ? cv.name : "No se cargó ningún archivo"}`);

        setNombre("");
        setApellido("");
        setCv(null);
    };

    return (
        <>
            <nav>
                <a href="/home">Home</a>
                <a href="/reclutador"> Vista reclutador </a>
                <a href="/postulante">Vista postulante</a>
            </nav>
            <div style={{ maxWidth: 600, margin: "24px auto", padding: 12 }}>
                <h2>Actualizar Perfil</h2>
                <form onSubmit={manejarSubmit}>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block" }}>Nombre</label>
                        <input
                            id="nombre"
                            type="text"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block" }}>Apellido</label>
                        <input
                            id="apellido"
                            type="text"
                            value={apellido}
                            onChange={(e) => setApellido(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block" }}>
                            Actualizar CV
                        </label>
                        <input
                            id="cv"
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(e) => setCv(e.target.files[0])}
                            style={{ display: "block" }}
                        />
                    </div>

                    <button
                        type="submit"
                        style={{
                            padding: "6px 10px",
                            border: "1px solid #e5e7eb",
                            borderRadius: 8,
                            background: "#fff",
                            cursor: "pointer",
                        }}
                    >
                        Guardar cambios
                    </button>
                </form>
            </div>
        </>
    );
}
