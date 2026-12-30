import React from 'react';
import SitePage from '@/components/site/SitePage';
import { photoCredits, smallPhotoUrl, type PhotoName } from '@/data/photos';

const PhotoCreditsPage = () => (
  <SitePage>
    <section className="pt-6">
      <h1 className="font-display text-5xl">Photo credits</h1>
      <p className="mt-3 max-w-2xl text-lg text-[#4F6670]">Thank you to the photographers who share their work on Wikimedia Commons. We resized these pictures and crop them to fit. Other pictures come from Unsplash or from Adventra.</p>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {(Object.keys(photoCredits) as PhotoName[]).map((name) => {
          const credit = photoCredits[name];
          return (
            <li key={name} className="flex gap-4 rounded-xl bg-panel p-3">
              <img src={smallPhotoUrl(name)} alt="" loading="lazy" className="h-20 w-24 shrink-0 rounded-lg object-cover" />
              <div className="min-w-0">
                <a href={credit.source} target="_blank" rel="noreferrer" className="block break-words font-semibold underline underline-offset-2">{credit.title}</a>
                <p className="text-[#4F6670]">{credit.by}, <a href={credit.licenceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">{credit.licence}</a></p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  </SitePage>
);

export default PhotoCreditsPage;
