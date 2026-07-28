import React from 'react';
import './LightboxModal.css';

export default function LightboxModal({ isOpen, onClose, item }) {
  if (!isOpen || !item) return null;

  return (
    <div className="lightbox" onClick={onClose}>
      <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
        <img
          src={item.image}
          alt={item.title}
          className="lightbox__img"
        />
        <div className="lightbox__bar">
          <h4 className="lightbox__caption">{item.title}</h4>
          <button className="btn btn-primary lightbox__close" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
