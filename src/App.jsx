import React, { useState } from 'react';
import ScrollSequence from './components/ScrollSequence';
import ParticleBackground from './components/ParticleBackground';
import GlassCards from './components/GlassCards';
import InquiryForm from './components/InquiryForm';
import FloatingActions from './components/FloatingActions';

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <ParticleBackground />

      {/* Announcement Bar */}
      <div className="glass-panel" style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 50,
        padding: '12px 20px',
        textAlign: 'center',
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
        borderRadius: 0,
        fontSize: '0.9rem',
        letterSpacing: '0.5px',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}>
        <span className="text-gradient" style={{ fontWeight: 'bold' }}>PROFITABLE BUSINESS FOR SALE</span> 
        <span style={{ margin: '0 8px', color: '#aaa', display: 'inline-block' }}>|</span>
        <span style={{ fontWeight: 'bold', letterSpacing: '1px' }}>SERIOUS BUYERS ONLY</span>
      </div>
      
      {/* 
        ScrollSequence sets up an 800vh container to control scrolling length,
        and its canvas is fixed underneath. 
      */}
      <div style={{ position: 'relative' }}>
        <ScrollSequence />
        
        {/* 
          GlassCards is absolute positioned over the scroll container.
          Its height naturally matches the 800vh due to large margins,
          allowing text to scroll smoothly over the fixed background sequence.
        */}
        <GlassCards />
      </div>

      <FloatingActions onOpenForm={() => setIsFormOpen(true)} />
      <InquiryForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </>
  );
}

export default App;
