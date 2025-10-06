import React from "react";
import "../assets/modal.css";

const Modal = ({ onClose, job }) => {
    const handleApply = () => {
        alert("Redirigiendo al cuestionario");
    };

    return (
        <>
            <div className="modal">
                <div className="modal-content">
                    <button className="close" onClick={onClose}>X</button>
                    <h2>{job.title}</h2>
                    <p><strong>Descripción: </strong> {job.description} </p>
                    <button onClick={handleApply}>¡Aplicar!</button>
                </div>
            </div>
        </>
    )
};

export default Modal;