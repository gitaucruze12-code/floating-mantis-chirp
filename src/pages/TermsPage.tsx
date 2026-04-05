import React from 'react';
import { Link } from 'react-router-dom';

const TermsPage = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-white py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-xl shadow-[#00fbff20]">
            <h1 className="text-4xl font-black uppercase tracking-tight">Terms & Conditions</h1>
            <p className="mt-4 text-sm text-white/70 leading-7">
              Welcome to Karibu Watamu. By using this site, you agree to the terms and conditions listed here. This includes our usage policies, account rules, and partner guidelines.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Use of the Site</h2>
              <p className="mt-2 text-sm text-white/70 leading-7">You may browse and use our directory for personal or business discovery. Please do not misuse any partner contact information.</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Partner Accounts</h2>
              <p className="mt-2 text-sm text-white/70 leading-7">Partner access is protected with a secure key. Do not share admin credentials or account secrets with unauthorized users.</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Limitation of Liability</h2>
              <p className="mt-2 text-sm text-white/70 leading-7">Karibu Watamu provides an informational platform. We are not responsible for third-party bookings or external business transactions.</p>
            </div>
          </div>
          <div className="text-center">
            <Link to="/" className="inline-flex items-center rounded-full bg-[#FF7F50] px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-white hover:bg-[#ff8c5a] transition">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
