import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface ScrollRowProps {
  label: string;
  children: React.ReactNode;
}

const arrowClass = 'absolute top-[calc(50%-4rem)] z-10 hidden h-11 w-11 place-items-center rounded-full border border-navy/30 bg-white text-navy shadow-md hover:bg-panel lg:grid';

// A row of cards: swipe on phones, arrows on larger screens.
const ScrollRow = ({ label, children }: ScrollRowProps) => {
  const rowRef = useRef<HTMLUListElement>(null);
  const [canScroll, setCanScroll] = useState({ back: false, forward: false });
  const count = React.Children.count(children);

  const update = () => {
    const row = rowRef.current;
    if (!row) return;
    setCanScroll({
      back: row.scrollLeft > 4,
      forward: row.scrollLeft + row.clientWidth < row.scrollWidth - 4,
    });
  };

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [count]);

  const move = (direction: 1 | -1) => {
    const row = rowRef.current;
    row?.scrollBy({ left: direction * row.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <ul
        ref={rowRef}
        onScroll={update}
        aria-label={label}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {React.Children.map(children, (child) => (
          <li className="w-[72%] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]">{child}</li>
        ))}
      </ul>
      {canScroll.back && (
        <button type="button" onClick={() => move(-1)} aria-label={`${label}: previous`} className={`${arrowClass} -left-5`}><ArrowLeft size={20} /></button>
      )}
      {canScroll.forward && (
        <button type="button" onClick={() => move(1)} aria-label={`${label}: next`} className={`${arrowClass} -right-5`}><ArrowRight size={20} /></button>
      )}
    </div>
  );
};

export default ScrollRow;
