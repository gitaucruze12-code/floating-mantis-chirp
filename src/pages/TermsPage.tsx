import React from 'react';
import TextPage from '@/components/site/TextPage';

const TermsPage = () => (
  <TextPage
    title="Terms & Conditions"
    intro="Welcome to ADVENTRA. By using this site, you agree to the terms and conditions listed here. This includes our usage policies, account rules, and partner guidelines."
    sections={[
      ['Use of the Site', 'You may browse and use our directory for personal or business discovery. Please do not misuse any partner contact information.'],
      ['Partner Accounts', 'Partner access is protected with a secure key. Do not share admin credentials or account secrets with unauthorized users.'],
      ['Limitation of Liability', 'ADVENTRA provides an informational platform. We are not responsible for third-party bookings or external business transactions.'],
    ]}
  />
);

export default TermsPage;
