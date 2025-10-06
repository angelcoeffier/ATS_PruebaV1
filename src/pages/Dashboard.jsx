import React, { useMemo, useState } from "react";

const KPI = {
    aplicaciones: 128,
    vistas: 1480,
    promedioConversion: 12.5,
    tiempoContratar: 18,
};

const ESTADOS = [
    { estado: "Nuevos", cantidad: 42 },
    { estado: "Screening", cantidad: 36 },
    { estado: "Entrevista", cantidad: 28 },
    { estado: "Prueba", cantidad: 14 },
    { estado: "Oferta", cantidad: 6 },
    { estado: "Contratados", cantidad: 2 },
];

const POSTULANTES = [
    {
        id: 1,
        nombre: "Ana López",
        rol: "Frontend Jr.",
        estado: "Screening",
        puntaje: 78,
        fuente: "LinkedIn",
        postulado_fecha: "2025-09-03",
    },
    {
        id: 2,
        nombre: "Carlos Pérez",
        rol: "Backend SR",
        estado: "Entrevista",
        puntaje: 86,
        fuente: "Orgánico",
        postulado_fecha: "2025-09-04",
    },
    {
        id: 3,
        nombre: "María Gómez",
        rol: "QA",
        estado: "Nuevos",
        puntaje: 65,
        fuente: "Web",
        postulado_fecha: "2025-09-05",
    },
    {
        id: 4,
        nombre: "Luis Duarte",
        rol: "UX/UI",
        estado: "Prueba",
        puntaje: 81,
        fuente: "Referido",
        postulado_fecha: "2025-09-02",
    },
    {
        id: 5,
        nombre: "Sofía Benítez",
        rol: "Data Analyst",
        estado: "Oferta",
        puntaje: 90,
        fuente: "LinkedIn",
        postulado_fecha: "2025-09-01",
    },
];

function unique(list) {
    return Array.from(new Set(list));
}

// Colores simples para la "pill" de etapa
function stageStyle(stage) {
    const base = {
        padding: "2px 8px",
        borderRadius: 999,
        fontSize: 12,
        display: "inline-block",
    };
    const map = {
        Nuevos: { background: "#e6f0ff", color: "#1f5fd6" },
        Screening: { background: "#eef1f5", color: "#1f2937" },
        Entrevista: { background: "#ffefcf", color: "#92400e" },
        Prueba: { background: "#efe5ff", color: "#6b21a8" },
        Oferta: { background: "#e6fbf3", color: "#065f46" },
        Contratados: { background: "#e8fbe8", color: "#166534" },
    };
    return {
        ...base,
        ...(map[stage] || { background: "#f3f4f6", color: "#374151" }),
    };
}

export default function Dashboard() {
    // Filtros y busqueda
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [stageFilter, setStageFilter] = useState("all");

    // Datos filtrados en memoria
    const filtered = useMemo(() => {
        return POSTULANTES.filter((a) => {
            const matchSearch = `${a.nombre} ${a.rol} ${a.fuente}`
                .toLowerCase()
                .includes(search.toLowerCase());
            const matchRole = roleFilter === "all" || a.rol === roleFilter;
            const matchStage =
                stageFilter === "all" || a.estado === stageFilter;
            return matchSearch && matchRole && matchStage;
        });
    }, [search, roleFilter, stageFilter]);

    return (
        <>
            <nav>
                <a href="/home">Home</a>
                <a href="/postulante">Vista postulante</a>
            </nav>
            <div style={{ padding: 16, display: "grid", gap: 16 }}>
                {/* Header */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                        gap: 12,
                        flexWrap: "wrap",
                    }}
                >
                    <div>
                        <h1 style={{ margin: 0, letterSpacing: 3 }}>
                            {" "}
                            DASHBOARD
                        </h1>
                        <p
                            style={{
                                margin: 0,
                                color: "#6b7280",
                                fontSize: 14,
                            }}
                        >
                            KPIs y postulantes recientes.
                        </p>
                    </div>
                </div>

                {/* KPIs */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(160px, 1fr))",
                        gap: 12,
                    }}
                >
                    <KpiCard label="Postulantes" value={KPI.aplicaciones} />
                    <KpiCard label="Vistas" value={KPI.vistas} />
                    <KpiCard
                        label="Conversión"
                        value={`${KPI.promedioConversion}%`}
                    />
                    <KpiCard
                        label="Time-to-hire"
                        value={`${KPI.tiempoContratar} días`}
                    />
                </div>

                {/* Embudo */}
                <div style={card}>
                    <div style={{ padding: 12 }}>
                        <h3 style={{ margin: 0, marginBottom: 8 }}>
                            Estadisticas
                        </h3>
                        <div style={{ display: "grid", gap: 8 }}>
                            {ESTADOS.map((s) => (
                                <FunnelRow
                                    key={s.estado}
                                    label={s.estado}
                                    count={s.cantidad}
                                    max={Math.max(
                                        ...ESTADOS.map((p) => p.cantidad)
                                    )}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Filtros + Tabla */}
                <div style={card}>
                    <div style={{ padding: 12, display: "grid", gap: 12 }}>
                        <div
                            style={{
                                display: "flex",
                                gap: 8,
                                flexWrap: "wrap",
                                alignItems: "center",
                            }}
                        >
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Buscar por nombre, cargo o fuente"
                                style={input}
                            />

                            <select
                                value={roleFilter}
                                onChange={(e) => setRoleFilter(e.target.value)}
                                style={select}
                            >
                                <option value="all">Todos los cargos</option>
                                {unique(POSTULANTES.map((a) => a.rol)).map(
                                    (r) => (
                                        <option key={r} value={r}>
                                            {r}
                                        </option>
                                    )
                                )}
                            </select>

                            <select
                                value={stageFilter}
                                onChange={(e) => setStageFilter(e.target.value)}
                                style={select}
                            >
                                <option value="all">Todas las etapas</option>
                                {unique(POSTULANTES.map((a) => a.estado)).map(
                                    (s) => (
                                        <option key={s} value={s}>
                                            {s}
                                        </option>
                                    )
                                )}
                            </select>

                            <span style={{ fontSize: 12, color: "#6b7280" }}>
                                {filtered.length} encontrados
                            </span>
                        </div>

                        <div>
                            <table
                                style={{
                                    width: "100%",
                                    fontSize: 14,
                                    borderCollapse: "collapse",
                                }}
                            >
                                <thead>
                                    <tr style={trHead}>
                                        <th style={th}>Candidato</th>
                                        <th style={th}>Cargo</th>
                                        <th style={th}>Etapa</th>
                                        <th style={th}>Score</th>
                                        <th style={th}>Fuente</th>
                                        <th style={th}>Fecha</th>
                                        <th style={th}></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((a) => (
                                        <tr key={a.id} style={trBody}>
                                            <td style={tdBold}>{a.nombre}</td>
                                            <td style={td}>{a.rol}</td>
                                            <td style={td}>
                                                <span
                                                    style={stageStyle(a.estado)}
                                                >
                                                    {a.estado}
                                                </span>
                                            </td>
                                            <td style={td}>{a.puntaje}</td>
                                            <td style={td}>{a.fuente}</td>
                                            <td style={td}>
                                                {a.postulado_fecha}
                                            </td>
                                            <td
                                                style={{
                                                    ...td,
                                                    textAlign: "right",
                                                }}
                                            >
                                                <button
                                                    style={btnGhost}
                                                    onClick={() =>
                                                        alert(
                                                            `Ver perfil de ${a.nombre}`
                                                        )
                                                    }
                                                >
                                                    Ver perfil
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

// Subcomponentes
function KpiCard({ label, value }) {
    return (
        <div style={card}>
            <div
                style={{
                    padding: 12,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <div>
                    <p style={{ margin: 0, color: "#6b7280", fontSize: 12 }}>
                        {label}
                    </p>
                    <p style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>
                        {value}
                    </p>
                </div>
            </div>
        </div>
    );
}

function FunnelRow({ label, count, max }) {
    const percent = Math.round((count / (max || 1)) * 100);
    return (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 100, color: "#6b7280", fontSize: 12 }}>
                {label}
            </div>
            <div
                style={{
                    flex: 1,
                    height: 8,
                    background: "#f3f4f6",
                    borderRadius: 999,
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        width: `${percent}%`,
                        height: "100%",
                        background: "#111827",
                    }}
                />
            </div>
            <div style={{ width: 40, textAlign: "right", fontSize: 12 }}>
                {count}
            </div>
        </div>
    );
}

// Estilos mínimos
const card = {
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
    background: "#fff",
};

const input = {
    padding: "8px 10px",
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    minWidth: 240,
};

const select = { ...input, minWidth: 160 };

const btnOutline = {
    padding: "8px 10px",
    border: "1px solid #d1d5db",
    borderRadius: 8,
    background: "#fff",
    cursor: "pointer",
};

const btnGhost = {
    padding: "6px 8px",
    border: "1px solid transparent",
    borderRadius: 8,
    background: "transparent",
    cursor: "pointer",
};

const trHead = { textAlign: "left", borderBottom: "1px solid #e5e7eb" };
const trBody = { borderBottom: "1px solid #f3f4f6" };
const th = {
    padding: "8px 4px",
    fontWeight: 600,
    fontSize: 12,
    color: "#6b7280",
};
const td = { padding: "8px 4px" };
const tdBold = { ...td, fontWeight: 600 };
