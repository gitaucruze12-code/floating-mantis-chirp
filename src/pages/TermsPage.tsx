import React from 'react';
import TextPage from '@/components/site/TextPage';

const TermsPage = () => (
  <TextPage
    title="Terms & Conditions"
    intro="These terms apply when you use ADVENTRA, a guide to Watamu and the Kenyan coast. By using the site you agree to them. Last updated 31 December 2026."
    sections={[
      ['What we do', 'ADVENTRA shows homes, trips, places to eat, events and local businesses, and passes your requests to us or to the people who provide them. Unless we say otherwise in writing, we are not the owner or operator.'],
      ['Requests and bookings', 'Sending a request is not a booking. A stay, viewing or trip is confirmed only when we reply to confirm it and any agreed deposit has been received. Calendar dates are a guide and are checked again before we confirm.'],
      ['Prices and listings', 'Prices, availability, offers, photos and descriptions can change. Some photos are illustrations and are marked as such. Check the details, and for a sale check title and ownership documents with your own advocate, before paying anything.'],
      ['Payments', 'The website does not take payments. Never send money to someone who contacts you claiming to be ADVENTRA until you have confirmed it through the contact details on this site.'],
      ['Cancellations', 'Deposit, cancellation and refund terms depend on the home or provider. We give them to you before you pay, and they form part of your booking.'],
      ['Events and nightlife', 'Event listings are information from public sources and organisers. Times, line-ups and entry charges change, so confirm before you travel. Follow the venue’s age limits and the law.'],
      ['Reviews and content', 'Reviews must be your own honest experience. We may decline or remove anything false, abusive or unlawful.'],
      ['Acceptable use', 'Do not misuse the site, try to get into areas you are not allowed, send spam or copy listings for another service.'],
      ['Liability', 'We take reasonable care but do not guarantee the site is free of errors or always available. To the extent the law allows, we are not liable for losses caused by third parties. Nothing here limits rights you have under Kenyan consumer law.'],
      ['Law and contact', 'These terms are governed by the laws of Kenya. To ask a question or make a complaint, use the Contact us page.'],
    ]}
  />
);

export default TermsPage;
