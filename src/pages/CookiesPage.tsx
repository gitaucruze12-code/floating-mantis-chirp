import React from 'react';
import TextPage from '@/components/site/TextPage';

const CookiesPage = () => (
  <TextPage
    title="Cookies"
    intro="ADVENTRA sets no advertising or analytics cookies. It keeps a few things in your own browser so the site works."
    sections={[
      ['What is kept on your device', 'Your language, your saved places, the reference numbers of requests you sent, details you chose to save, and that you have seen the storage notice.'],
      ['For our team only', 'When a team member signs in to the admin, their sign-in and unpublished work are kept in their browser.'],
      ['How to remove it', 'Clear the site data for this website in your browser settings. Saved places and your language will reset.'],
    ]}
  />
);

export default CookiesPage;
