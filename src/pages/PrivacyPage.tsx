import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-white py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-xl shadow-[#00fbff20]">
            <h1 className="text-4xl font-black uppercase tracking-tight">Privacy Policy</h1>
            <p className="mt-4 text-sm text-white/70 leading-7">
              Karibu Watamu respects your privacy. This policy explains what data we collect, how it is used, and how your information is protected.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Data Collection</h2>
              <p className="mt-2 text-sm text-white/70 leading-7">We collect only the details needed for sign-in, partner registration, and content management on the dashboard.</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">How We Use Data</h2>
              <p className="mt-2 text-sm text-white/70 leading-7">User credentials are used for secure access. Business listings and contact details are displayed to site visitors as part of the directory experience.</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Security</h2>
              <p className="mt-2 text-sm text-white/70 leading-7">We use standard security practices to protect site data and prevent unauthorized access.</p>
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

export default PrivacyPage;
