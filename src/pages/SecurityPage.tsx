import React from 'react';
import TextPage from '@/components/site/TextPage';

const SecurityPage = () => (
  <TextPage
    title="Security"
    intro="How we look after the site and what you send us."
    sections={[
      ['Encrypted connection', 'The live site and its database are reached over HTTPS.'],
      ['Who can read requests', 'Visitors can send requests but cannot read them back. The database only shows them to signed-in team members with permission.'],
      ['No payments or cards', 'The website never asks for card numbers, mobile money PINs or passwords from visitors.'],
      ['What the site is built with', 'React and TypeScript for the website, Supabase (PostgreSQL) for requests, reviews and the calendar, and GitHub for publishing changes.'],
      ['Report a problem', 'If you find a weakness, please tell us privately through the Contact us page and give us time to fix it.'],
    ]}
  />
);

export default SecurityPage;
