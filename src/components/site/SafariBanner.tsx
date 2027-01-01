import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { isPreview } from '@/cms/content';
import { floor, floors, line, Title } from '@/components/site/LandShowcase';
import { photoCredits, photoUrl } from '@/data/photos';

const points = ['Your package and lodge', 'Excursions and quad bikes', 'Transfers and a beach stay', 'A price that updates as you go'];

// Built like the Lands box: words on a dark side that fades into the picture.
const SafariBanner = () => {
  const still = Boolean(useReducedMotion()) || isPreview;
  const credit = photoCredits['safari-jeep'];

  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-navy text-white">
      {/* On a wide screen the picture sits to the right, so the jeep stays clear of the words. */}
      <img src={photoUrl('safari-jeep')} alt="Tourists in a safari jeep on the Maasai Mara plains" className="absolute inset-x-0 top-0 h-[320px] w-full object-cover object-[30%_center] lg:inset-y-0 lg:left-[42%] lg:h-full lg:w-[74%] lg:max-w-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(4,34,44,0)_150px,rgba(4,34,44,.75)_250px,rgb(4,34,44)_318px)] lg:bg-[linear-gradient(to_right,rgb(4,34,44)_42%,rgba(4,34,44,.8)_54%,rgba(4,34,44,0)_74%)]" />
      <motion.div initial={still ? false : 'waiting'} whileInView="built" viewport={{ once: true, amount: 0.4 }} className="relative px-5 pb-10 pt-60 sm:px-10 lg:max-w-[640px] lg:py-14">
        <Title words="Build your safari, your way." />
        <motion.span aria-hidden="true" variants={line} className="mt-4 block h-[3px] w-full max-w-md origin-left bg-gold" />
        <motion.div variants={floors}>
          <motion.p variants={floor} className="mt-5 max-w-xl text-lg leading-snug">Wake up to elephants and open plains. Choose what you want and see what it costs:</motion.p>
          <ul className="mt-5 grid max-w-xl gap-x-6 gap-y-2 sm:grid-cols-2">
            {points.map((point) => <motion.li key={point} variants={floor} className="border-l-[3px] border-gold pl-3 text-lg font-semibold leading-snug">{point}</motion.li>)}
          </ul>
          <motion.div variants={floor} className="mt-7">
            <a href="#safari-builder" onClick={(event) => { event.preventDefault(); document.getElementById('safari-builder')?.scrollIntoView({ behavior: 'smooth' }); }} className="inline-flex min-h-12 items-center rounded-full bg-gold px-7 font-bold text-ink hover:bg-gold-light">Start building</a>
          </motion.div>
        </motion.div>
      </motion.div>
      <p className="absolute bottom-3 right-4 text-xs text-white/80">Photo: <a href={credit.source} target="_blank" rel="noreferrer" className="underline">{credit.by}</a>, {credit.licence}</p>
    </section>
  );
};

export default SafariBanner;
