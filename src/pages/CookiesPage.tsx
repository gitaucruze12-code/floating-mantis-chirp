import React from 'react';
import TextPage from '@/components/site/TextPage';

const CookiesPage = () => (
  <TextPage
    title="Cookies"
    intro="Adventra sets no advertising or tracking cookies. It keeps a few things in your own browser so the site works and so we can count visits."
    sections={[
      ['What is kept on your device', 'Your language, your saved places, the reference numbers of requests you sent, details you chose to save, and that you have seen the storage notice.'],
      ['Counting visits', 'A random number, not linked to your name, so we can see how many people visit and which pages they open. We do not use it to follow you to other websites.'],
      ['For our team only', 'When a team member signs in to the admin, their sign-in and unpublished work are kept in their browser.'],
      ['How to remove it', 'Clear the site data for this website in your browser settings. Saved places and your language will reset.'],
    ]}
  />
);

export default CookiesPage;
