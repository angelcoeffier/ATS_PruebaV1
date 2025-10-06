
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from './Modal';

const JobPost = ({ job }) => {
  
  const [showModal, setShowModal] = useState(false);

  const handleOpenModal = () => {
    setShowModal(true);
  }

  const handleCloseModal = () => {
    setShowModal(false);
  }

  return (
    <div className="job-post">
      <h2>{job.title}</h2>
      <p>{job.description}</p>
      <button onClick={handleOpenModal}>Mas informacion</button>

      {showModal && (
        <Modal onClose={handleCloseModal} job={job} />
      )}
    </div>
  );
};

export default JobPost;

