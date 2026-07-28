import React from 'react';
import './DonationModal.css';

export default function DonationModal({ isOpen, onClose, causeName }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="modal-header">
          <span className="modal-icon">♥</span>
          <h3 className="modal-title">Make a Difference Today</h3>
          <p className="modal-cause">{causeName}</p>
        </div>

        <div className="modal-tax-note">
          <strong>80G Tax Benefit:</strong> Instant 50% Tax Deduction Receipt
          sent directly to your email upon payment completion.
        </div>

        <div className="modal-amounts">
          <button className="btn btn-secondary modal-amount">₹500</button>
          <button className="btn btn-primary modal-amount">₹1,000</button>
          <button className="btn btn-secondary modal-amount">₹2,500</button>
        </div>

        <button className="btn btn-sage modal-checkout">
          Proceed to Secure Razorpay Checkout
        </button>
      </div>
    </div>
  );
}
