import React from 'react';

const Card = ({ children, align = 'left', style = {} }) => (
  <div style={{
    display: 'flex',
    justifyContent: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
    width: '100%',
    padding: '0 20px',
    marginBottom: '80vh', // High margin creates the scroll gap
    ...style
  }}>
    <div className="glass-panel" style={{
      maxWidth: '400px',
      padding: '32px',
      color: '#fff',
    }}>
      {children}
    </div>
  </div>
);

export default function GlassCards() {
  return (
    <div style={{
      position: 'absolute',
      top: 0, left: 0, width: '100%',
      paddingTop: '50vh',
      paddingBottom: '50vh',
      zIndex: 1, // Above the sequence canvas, below the fixed actions
      pointerEvents: 'none', // Let scrolling pass through, text unselectable unless interactive
    }}>
      
      {/* Title Card */}
      <Card align="center" style={{ marginBottom: '100vh' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Platinum Beauty Salon</h1>
        <p style={{ fontSize: '1.2rem', color: '#d4af37' }}>An Exclusive Business Acquisition Opportunity</p>
        <p style={{ marginTop: '16px', fontSize: '0.9rem' }}>Dubai Al Hudaiba - Jumeirah 1</p>
      </Card>

      {/* Intro Card */}
      <Card align="left">
        <h2 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>Established Legacy</h2>
        <p>15 years of uninterrupted excellence in the heart of Jumeirah 1.</p>
        <ul style={{ marginTop: '16px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>900+ active customers</li>
          <li>30% recurring VIP base</li>
          <li>Turnkey operations with an existing loyal staff</li>
        </ul>
      </Card>

      {/* Financials */}
      <Card align="right">
        <h2 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>The Economics</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#aaa' }}>Avg Monthly Sales</div>
            <div className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>AED 35k - 38k</div>
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#aaa' }}>Annual Rent</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>AED 100,000</div>
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#aaa' }}>Annual Profit</div>
            <div className="text-gradient" style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>AED 150,000</div>
          </div>
        </div>
      </Card>

      {/* Operations */}
      <Card align="left">
        <h2 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>Seamless Operations</h2>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
          <li><strong>Entity:</strong> LLC with two partners. No local sponsor required.</li>
          <li><strong>Staff:</strong> 3 highly trained employees (Total Payroll: AED 8,500/mo).</li>
          <li><strong>Premises:</strong> 753 sq ft including pantry & bathroom.</li>
          <li><strong>Utilities:</strong> DEWA + Phone + Internet ≈ AED 1,000/mo.</li>
        </ul>
      </Card>

      {/* Services */}
      <Card align="right">
        <h2 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>Comprehensive Service Menu</h2>
        <p style={{ marginBottom: '12px', fontSize: '0.9rem' }}>Catering to a diverse demographic of Arabic, Indian, and British clientele.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {['Facials', 'Waxing & Threading', 'Mani & Pedi', 'Hair Treatments', 'Coloring', 'Spa', 'Hot Oil', 'Cuts & Blowdry', 'Body Massage', 'Nail Art', 'Gelish', 'Lash Extensions', 'Saree Draping'].map(service => (
            <span key={service} style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.8rem' }}>
              {service}
            </span>
          ))}
        </div>
      </Card>

      {/* Offer */}
      <Card align="center" style={{ marginBottom: '0vh' }}>
        <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '16px' }}>The Acquisition</h2>
        <p style={{ fontSize: '1.1rem', marginBottom: '24px' }}>Direct from owner. No middle men.</p>
        <div style={{ padding: '20px', border: '1px solid #d4af37', borderRadius: '12px', background: 'rgba(212, 175, 55, 0.1)' }}>
          <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: '#d4af37' }}>Asking Price</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fff' }}>AED 400,000</div>
        </div>
        <p style={{ marginTop: '24px', fontSize: '0.9rem', color: '#aaa' }}>
          If you are genuinely interested and have the capital ready, click "Enquire Now" to reach out to us.
        </p>
      </Card>

    </div>
  );
}
