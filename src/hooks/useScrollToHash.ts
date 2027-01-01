import { useEffect } from 'react';
import type { Location } from 'react-router-dom';

// Opens a link such as /category/safari#planner at that part of the page.
export const useScrollToHash = (location: Location) => {
  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) return;
    let tries = 0;
    let timer = 0;
    const find = () => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      else if (++tries < 20) timer = window.setTimeout(find, 150);
    };
    // After the page change has put us at the top.
    timer = window.setTimeout(find, 150);
    return () => window.clearTimeout(timer);
  }, [location]);
};
