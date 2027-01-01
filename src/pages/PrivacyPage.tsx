import React from 'react';
import TextPage from '@/components/site/TextPage';

const PrivacyPage = () => (
  <TextPage
    title="Privacy Policy"
    intro="This explains what Adventra collects, why, and your rights under Kenya’s Data Protection Act, 2019. Last updated 31 December 2026."
    sections={[
      ['What we collect', 'What you send: your name, phone number, email if you give it, the home or service you asked about, your dates and your message. A review includes the name you choose and your words, which everyone can see once approved. We also count which pages are opened, using a random number kept in your browser that is not linked to your name.'],
      ['Why we use it', 'To answer your request, arrange what you asked for, and keep a record of it. We do not sell your details or use them for advertising.'],
      ['Who sees it', 'Our team, and the owner or provider of what you asked about when that is needed to arrange it. Requests are stored with Supabase, our database provider, which may process them outside Kenya. A copy of each request is emailed to our team through Google.'],
      ['Currency', 'If you choose another currency, your browser asks open.er-api.com for exchange rates. That service sees your internet address, as any website does.'],
      ['WhatsApp', 'The round WhatsApp button opens a chat in that app. Nothing is sent until you send it, and WhatsApp’s own privacy policy applies there.'],
      ['Other services', 'Some pictures load from Unsplash and the site is delivered by our hosting provider. Like any website, they receive your IP address when your browser asks for a file.'],
      ['How long', 'We keep requests as long as needed to serve you and to meet legal and accounting duties, then delete them.'],
      ['Your rights', 'You may ask to see, correct or delete your information, or object to how we use it, through the Contact us page. You may also complain to the Office of the Data Protection Commissioner.'],
    ]}
  />
);

export default PrivacyPage;
