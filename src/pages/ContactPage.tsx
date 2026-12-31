import React from 'react';
import RequestForm from '@/components/site/RequestForm';
import SitePage from '@/components/site/SitePage';

const ContactPage = () => (
  <SitePage>
    <section className="pt-6 sm:pt-10">
      <h1 className="font-display text-[42px] leading-none sm:text-6xl">Contact us</h1>
      <p className="mb-8 mt-3 text-lg text-[#4F6670]">Ask a question, plan something, or tell us what we got wrong.</p>
      <RequestForm title="Send us a message" text="Pick what it’s about, so we have everything we need to answer you." types={['question', 'stay', 'trip', 'table', 'chef', 'service', 'buy-land', 'sell-land', 'business', 'correction']} />
    </section>
  </SitePage>
);

export default ContactPage;
