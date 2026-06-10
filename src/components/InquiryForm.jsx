import React, { useState } from 'react';
import { X, CheckCircle, AlertTriangle } from 'lucide-react';

export default function InquiryForm({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    q1_capital: '',
    q2_financials: '',
    q3_timeline: '',
    q4_intent: ''
  });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 5));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    // Determine lead quality based on answers
    let leadQuality = "High";
    let flags = [];
    
    if (formData.q1_capital !== "Option A") {
      leadQuality = "Medium/Low";
      flags.push("Lacks immediate 400k liquid capital");
    }
    if (formData.q2_financials !== "Option A") {
      leadQuality = "Medium/Low";
      flags.push("Uncomfortable with baseline economics");
    }
    if (formData.q3_timeline === "Option C") {
      leadQuality = "Medium/Low";
      flags.push("Just exploring, no immediate timeline");
    }
    if (formData.q4_intent === "Option C") {
      flags.push("Red Flag: Silent investor / undecided on management");
    }

    const payload = {
      subject: `New Salon Acquisition Inquiry - ${leadQuality} Quality`,
      from_name: formData.name,
      email: formData.email,
      Lead_Quality: leadQuality,
      Flags: flags.length > 0 ? flags.join(', ') : "None",
      Name: formData.name,
      Email: formData.email,
      Phone: formData.phone,
      "Q1_Capital_400k": formData.q1_capital,
      "Q2_Baseline_Economics": formData.q2_financials,
      "Q3_Timeline": formData.q3_timeline,
      "Q4_Operational_Intent": formData.q4_intent
    };

    try {
      const response = await fetch("https://formsubmit.co/ajax/faisalhasankhandubai@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (result.success === "true" || response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="form-step">
            <h3>Contact Information</h3>
            <p style={{ marginBottom: '20px', fontSize: '0.9rem', color: '#aaa' }}>Please provide your details to begin the due diligence application.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
              <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
              <input type="tel" name="phone" pattern="[\+0-9\s\-()]+" placeholder="Phone Number (e.g. +971...)" value={formData.phone} onChange={handleChange} required />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="form-step">
            <p style={{ marginTop: '10px', fontSize: '0.95rem' }}>The asking price for this operational Jumeirah 1 salon is AED 430,000 (negotiable to 400k). Do you currently have a minimum of AED 400,000 in liquid capital ready to deploy for an immediate acquisition?</p>
            <div className="radio-group">
              <label className="radio-label">
                <input type="radio" name="q1_capital" value="Option A" checked={formData.q1_capital === 'Option A'} onChange={handleChange} />
                <span>Yes, I have the funds available immediately.</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="q1_capital" value="Option B" checked={formData.q1_capital === 'Option B'} onChange={handleChange} />
                <span>I need to secure financing/loans.</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="q1_capital" value="Option C" checked={formData.q1_capital === 'Option C'} onChange={handleChange} />
                <span>No, my budget is lower.</span>
              </label>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="form-step">
            <p style={{ marginTop: '10px', fontSize: '0.95rem' }}>This business generates AED 35k–38k in monthly sales against an annual rent of AED 100,000. Are you comfortable proceeding based on these economics?</p>
            <div className="radio-group">
              <label className="radio-label">
                <input type="radio" name="q2_financials" value="Option A" checked={formData.q2_financials === 'Option A'} onChange={handleChange} />
                <span>Yes, these numbers fit my criteria.</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="q2_financials" value="Option B" checked={formData.q2_financials === 'Option B'} onChange={handleChange} />
                <span>No, I am looking for higher margins/lower rent.</span>
              </label>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="form-step">
            <p style={{ marginTop: '10px', fontSize: '0.95rem' }}>What is your exact timeline for finalizing a business acquisition and taking over operations?</p>
            <div className="radio-group">
              <label className="radio-label">
                <input type="radio" name="q3_timeline" value="Option A" checked={formData.q3_timeline === 'Option A'} onChange={handleChange} />
                <span>Ready now / Within 30 days.</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="q3_timeline" value="Option B" checked={formData.q3_timeline === 'Option B'} onChange={handleChange} />
                <span>1 to 3 months.</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="q3_timeline" value="Option C" checked={formData.q3_timeline === 'Option C'} onChange={handleChange} />
                <span>Just exploring market options.</span>
              </label>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="form-step">
            <p style={{ marginTop: '10px', fontSize: '0.95rem' }}>Do you intend to be a hands-on owner, or will you be placing your own team?</p>
            <div className="radio-group">
              <label className="radio-label">
                <input type="radio" name="q4_intent" value="Option A" checked={formData.q4_intent === 'Option A'} onChange={handleChange} />
                <span>Hands-on owner-operator.</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="q4_intent" value="Option B" checked={formData.q4_intent === 'Option B'} onChange={handleChange} />
                <span>I have a management team ready to step in.</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="q4_intent" value="Option C" checked={formData.q4_intent === 'Option C'} onChange={handleChange} />
                <span>I don't know yet / Silent investor.</span>
              </label>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const isCurrentStepValid = () => {
    if (step === 1) return formData.name && formData.email && formData.phone;
    if (step === 2) return formData.q1_capital;
    if (step === 3) return formData.q2_financials;
    if (step === 4) return formData.q3_timeline;
    if (step === 5) return formData.q4_intent;
    return false;
  };

  return (
    <div className="fixed-overlay interactive" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 100, backdropFilter: 'blur(8px)' }}>
      <div className="glass-panel" style={{ width: '90%', maxWidth: '600px', padding: '40px', position: 'relative', overflowY: 'auto', maxHeight: '90vh' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
          <X size={24} />
        </button>
        
        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <CheckCircle size={64} color="#d4af37" style={{ margin: '0 auto 20px' }} />
            <h2 style={{ marginBottom: '16px' }}>Application Submitted</h2>
            <p>Thank you for your interest. We will review your application and contact you shortly regarding next steps.</p>
            <button className="btn-primary" onClick={onClose} style={{ marginTop: '24px' }}>Close</button>
          </div>
        ) : status === 'error' ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <AlertTriangle size={64} color="#ff4444" style={{ margin: '0 auto 20px' }} />
            <h2 style={{ marginBottom: '16px' }}>Submission Failed</h2>
            <p>There was an error submitting your form. Please try again later or contact us directly on WhatsApp.</p>
            <button className="btn-primary" onClick={() => setStatus('idle')} style={{ marginTop: '24px' }}>Try Again</button>
          </div>
        ) : (
          <form onSubmit={step === 5 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }}>
            <div style={{ marginBottom: '24px', display: 'flex', gap: '8px' }}>
              {[1,2,3,4,5].map(i => (
                <div key={i} style={{ flex: 1, height: '4px', background: i <= step ? '#d4af37' : 'rgba(255,255,255,0.2)', borderRadius: '2px', transition: 'background 0.3s' }} />
              ))}
            </div>

            {renderStep()}

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px' }}>
              {step > 1 ? (
                <button type="button" className="btn-secondary" onClick={prevStep}>Back</button>
              ) : <div></div>}
              
              {step < 5 ? (
                <button type="button" className="btn-primary" onClick={nextStep} disabled={!isCurrentStepValid()}>
                  Next
                </button>
              ) : (
                <button type="submit" className="btn-primary" disabled={!isCurrentStepValid() || status === 'submitting'}>
                  {status === 'submitting' ? 'Submitting...' : 'Submit Application'}
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
