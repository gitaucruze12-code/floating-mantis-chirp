import React from 'react';
import TextPage from '@/components/site/TextPage';

const PrivacyPage = () => (
  <TextPage
    title="Privacy Policy"
    intro="ADVENTRA respects your privacy. This policy explains what data we collect, how it is used, and how your information is protected."
    sections={[
      ['Data Collection', 'We collect only the details needed for sign-in, partner registration, and content management on the dashboard, plus what you choose to send us in a form or a review. Approved reviews show your name to everyone.'],
      ['How We Use Data', 'User credentials are used for secure access. Business listings and contact details are displayed to site visitors as part of the directory experience.'],
      ['Security', 'We use standard security practices to protect site data and prevent unauthorized access.'],
    ]}
  />
);

export default PrivacyPage;
