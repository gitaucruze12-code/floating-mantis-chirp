import React from 'react';

const SectionHeading = ({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div className="max-w-2xl">
      <h2 className="font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-1 text-lg leading-snug text-[#4F6670]">{text}</p>}
    </div>
    {children}
  </div>
);

export default SectionHeading;
