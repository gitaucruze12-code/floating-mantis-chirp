import React from 'react';
import SitePage from '@/components/site/SitePage';

interface TextPageProps {
  title: string;
  intro: string;
  sections: ReadonlyArray<readonly [heading: string, text: string]>;
}

const TextPage = ({ title, intro, sections }: TextPageProps) => (
  <SitePage>
    <article className="max-w-3xl pt-6 sm:pt-10">
      <h1 className="font-display text-[42px] leading-none sm:text-6xl">{title}</h1>
      <p className="mt-5 text-xl leading-relaxed text-[#33505B]">{intro}</p>
      {sections.map(([heading, text]) => (
        <section key={heading} className="mt-9">
          <h2 className="font-display text-3xl">{heading}</h2>
          <p className="mt-2 text-lg leading-relaxed text-[#33505B]">{text}</p>
        </section>
      ))}
    </article>
  </SitePage>
);

export default TextPage;
