import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingActions({ onOpenForm }) {
  const whatsappUrl = "https://wa.me/971502383990?text=Hello,%20I%20am%20interested%20in%20the%20Platinum%20Beauty%20Salon%20business%20opportunity.";

  return (
    <div className="fixed-overlay interactive" style={{ display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
      
      {/* Sticky Enquire Now CTA */}
      <div style={{ position: 'absolute', bottom: '40px', pointerEvents: 'auto' }}>
        <button 
          className="btn-primary" 
          onClick={onOpenForm}
          style={{
            fontSize: '1.2rem',
            padding: '16px 40px',
            animation: 'pulse 2s infinite'
          }}
        >
          Enquire Now
        </button>
      </div>

      {/* Sticky WhatsApp Icon */}
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: 'absolute',
          bottom: '40px',
          right: '40px',
          width: '60px',
          height: '60px',
          backgroundColor: '#25D366', // Official WhatsApp color
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: '#fff',
          boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)',
          pointerEvents: 'auto',
          transition: 'transform 0.3s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <MessageCircle size={32} />
      </a>

      {/* Basic pulse animation keyframes */}
      <style>
        {`
          @keyframes pulse {
            0% {
              box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.7);
            }
            70% {
              box-shadow: 0 0 0 15px rgba(212, 175, 55, 0);
            }
            100% {
              box-shadow: 0 0 0 0 rgba(212, 175, 55, 0);
            }
          }
        `}
      </style>
    </div>
  );
}
