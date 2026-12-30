import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useVisitor } from '@/hooks/useVisitor';
import Footer from '@/components/Footer';
import authBackground from "@/assets/images/coastal-effects/coastal-resort.png";
import "./AuthPage.css";

const Auth = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const { saveVisitor } = useVisitor();
  const [authMessage, setAuthMessage] = useState("");
  const [mode, setMode] = useState<'traveler' | 'collaborator'>('traveler');

  const handleUserAccess = () => {
    if (!name.trim() || !email.trim()) {
      setAuthMessage('Enter your name and email to continue.');
      return;
    }
    if (!saveVisitor({ name: name.trim(), email: email.trim() })) {
      setAuthMessage('This browser is blocking storage. Allow it for this site, then try again.');
      return;
    }
    navigate('/home');
  };

  const handleCollaboratorSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const required = ['businessName', 'managerName', 'phone', 'email', 'category', 'location'];
    const missing = required.find((field) => !String(form.get(field) || '').trim());
    if (missing) {
      setAuthMessage('Complete the required business and contact fields.');
      return;
    }

    const application = {
      id: `${Date.now()}`,
      businessName: String(form.get('businessName')),
      managerName: String(form.get('managerName')),
      phone: String(form.get('phone')),
      email: String(form.get('email')),
      category: String(form.get('category')),
      location: String(form.get('location')),
      registrationNumber: String(form.get('registrationNumber') || ''),
      description: String(form.get('description') || ''),
      status: 'Pending verification',
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('adventraPartnerApplications') || '[]');
      localStorage.setItem('adventraPartnerApplications', JSON.stringify([application, ...existing]));
      setAuthMessage('Submitted successfully. Your listing is pending Adventra verification.');
      event.currentTarget.reset();
    } catch {
      setAuthMessage('Submission saved locally but could not be opened by the admin panel.');
    }
  };

  const handleGoogle = () => {
    setAuthMessage('Google sign-in isn’t connected yet. Use your name and email instead.');
  };

  return (
    <>
    <main id="adv-auth">
      <img className="adv-auth-bg" src={authBackground} alt="Watamu resort pool at sunset" />
      <div className="adv-auth-shade" />
      <div className="adv-auth-top">
        <Link to="/home" className="adv-auth-back" aria-label="Back to Adventra"><ArrowLeft size={20} /></Link>
      </div>

      <div className="adv-auth-layout">
        <section className="adv-auth-copy">
          <p>Welcome to Adventra</p>
          <h1>Discover.<br />Belong.<br />Build.</h1>
        </section>

        <section className="adv-auth-panel">
          <div className="adv-auth-tabs" role="tablist" aria-label="Sign-in account type">
            <button type="button" className={mode === 'traveler' ? 'active' : ''} onClick={() => { setMode('traveler'); setAuthMessage(''); }}>Traveler</button>
            <button type="button" className={mode === 'collaborator' ? 'active' : ''} onClick={() => { setMode('collaborator'); setAuthMessage(''); }}>Collaborator</button>
          </div>

          {mode === 'traveler' ? (
            <>
              <h2>Welcome</h2>
              <p>Sign in to keep your saved places and details together on this device.</p>
              <form onSubmit={(event) => { event.preventDefault(); handleUserAccess(); }}>
                <label>Name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" autoComplete="name" required /></label>
                <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" autoComplete="email" required /></label>
                <button type="submit" className="adv-auth-primary">Sign in</button>
                <button type="button" className="adv-auth-secondary" onClick={handleGoogle}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
                    <path fill="#4285F4" d="M23.49 12.27c0-.85-.07-1.67-.21-2.46H12v4.66h6.44a5.51 5.51 0 0 1-2.39 3.62v3.02h3.88c2.27-2.09 3.56-5.16 3.56-8.84z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.96-1.08 7.95-2.91l-3.88-3.02c-1.08.72-2.46 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.95H1.27v3.11A12 12 0 0 0 12 24z" />
                    <path fill="#FBBC05" d="M5.27 14.27A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.55.37-2.27V6.62H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4-3.11z" />
                    <path fill="#EA4335" d="M12 4.78c1.77 0 3.35.61 4.6 1.81l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.62l4 3.11C6.22 6.89 8.87 4.78 12 4.78z" />
                  </svg>
                  Continue with Google
                </button>
              </form>
            </>
          ) : (
            <>
              <h2>Partner verification</h2>
              <p>Tell us who you are and what you want to list. Applications are reviewed before publication.</p>
              <form onSubmit={handleCollaboratorSubmit}>
                <div className="adv-auth-grid">
                  <label>Business name *<input name="businessName" required placeholder="Registered or trading name" /></label>
                  <label>Manager name *<input name="managerName" required placeholder="Full name" /></label>
                </div>
                <div className="adv-auth-grid">
                  <label>Phone / WhatsApp *<input name="phone" required type="tel" placeholder="+254..." /></label>
                  <label>Email *<input name="email" required type="email" placeholder="business@example.com" /></label>
                </div>
                <div className="adv-auth-grid">
                  <label>Category *<select name="category" required defaultValue=""><option value="" disabled>Select category</option><option>Property & Accommodation</option><option>Wageni Stay</option><option>Tasty</option><option>Safari & Blue</option><option>SHOP LOCAL</option><option>Vibe</option><option>Heart</option><option>Other</option></select></label>
                  <label>Location *<input name="location" required placeholder="Watamu or area" /></label>
                </div>
                <label>Registration number or permit<input name="registrationNumber" placeholder="If applicable" /></label>
                <label>What do you want to list?<textarea name="description" rows={3} placeholder="Listings, services, menu, property or experience" /></label>
                <label className="adv-auth-legal"><input name="consent" type="checkbox" required style={{ width: 18, minHeight: 18, marginRight: 8, display: 'inline-block' }} />I confirm that these details are accurate and I have authority to submit this business.</label>
                <button type="submit" className="adv-auth-primary">Submit for verification</button>
              </form>
            </>
          )}

          {authMessage && <p className="adv-auth-status" role="status">{authMessage}</p>}
        </section>
      </div>
    </main>
    <Footer />
    </>
  );
};

export default Auth;