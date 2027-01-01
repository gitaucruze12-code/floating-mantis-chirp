// Runs only in the preview inside the admin. Reports what was clicked and what is on the page.
import { currentPage } from '@/cms/content';

export interface PageItem {
  texts: string[];
  image?: string;
  alt?: string;
  shown?: string; // address of the picture as displayed
  size?: number;
  link?: string; // a button that can be pointed elsewhere
  to?: string; // where it goes unless changed
}

export type PreviewMessage =
  | { type: 'adventra:selected'; page: string; item: PageItem }
  | { type: 'adventra:page'; page: string; items: PageItem[] };

const read = (element: Element): PageItem => {
  const texts = element.getAttribute('data-cms-text');
  const image = element.getAttribute('data-cms-img');
  return {
    texts: texts ? JSON.parse(texts) as string[] : [],
    ...(image && { image, alt: element.getAttribute('data-cms-alt') ?? undefined, shown: (element as HTMLImageElement).src }),
    ...(element.hasAttribute('data-cms-link') && { link: element.getAttribute('data-cms-link')!, to: element.getAttribute('data-cms-to')! }),
    ...(texts && { size: Math.round(parseFloat(getComputedStyle(element).fontSize)) }),
  };
};

const isVisible = (element: Element) => {
  for (let node: Element | null = element; node; node = node.parentElement) {
    if (Number(getComputedStyle(node).opacity) < 0.1) return false;
  }
  return true;
};

export const startPreview = (refresh: () => void) => {
  let browsing = false;
  const send = (message: PreviewMessage) => window.parent.postMessage(message, window.location.origin);

  const style = document.createElement('style');
  style.textContent = `
    html:not(.cms-browsing) [data-cms-text]:hover, html:not(.cms-browsing) [data-cms-img]:hover { outline: 2px dashed #C08A14; outline-offset: 3px; cursor: pointer; }
    html:not(.cms-browsing) .cms-selected { outline: 3px solid #C08A14 !important; outline-offset: 3px; }
    html:not(.cms-browsing) img.cms-selected { outline-offset: -4px; }`;
  document.head.append(style);

  const select = (elements: Element[]) => {
    document.querySelectorAll('.cms-selected').forEach((item) => item.classList.remove('cms-selected'));
    elements.forEach((item) => item.classList.add('cms-selected'));
  };

  const stop = (event: Event) => {
    if (browsing) return;
    event.preventDefault();
    event.stopPropagation();
  };

  document.addEventListener('click', (event) => {
    if (browsing) return;
    stop(event);
    const under = document.elementsFromPoint(event.clientX, event.clientY).filter(isVisible);
    // Photos often sit behind their caption, so one click can offer both.
    const text = under.map((item) => item.closest('[data-cms-text]')).find(Boolean);
    const image = under.find((item) => item.hasAttribute('data-cms-img'));
    if (!text && !image) return;
    select([text, image].filter((item): item is Element => Boolean(item)));
    send({
      type: 'adventra:selected',
      page: currentPage(),
      item: { ...(image && read(image)), texts: text ? read(text).texts : [], size: text ? read(text).size : undefined, link: text ? read(text).link : undefined, to: text ? read(text).to : undefined },
    });
  }, true);
  document.addEventListener('submit', stop, true);
  document.addEventListener('keydown', (event) => {
    if (!browsing && (event.key === 'Enter' || event.key === ' ')) stop(event);
  }, true);

  let lastReport = '';
  const report = () => {
    const items = [...document.querySelectorAll('[data-cms-text], [data-cms-img]')].map(read);
    const message: PreviewMessage = { type: 'adventra:page', page: currentPage(), items };
    const text = JSON.stringify(message);
    if (text === lastReport) return;
    lastReport = text;
    send(message);
  };
  let timer = 0;
  new MutationObserver(() => {
    window.clearTimeout(timer);
    timer = window.setTimeout(report, 250);
  }).observe(document.getElementById('root')!, { childList: true, subtree: true });

  window.__adventraRefresh = refresh;
  window.addEventListener('message', (event: MessageEvent) => {
    if (event.origin !== window.location.origin || event.source !== window.parent) return;
    if (event.data?.type === 'adventra:browse') {
      browsing = Boolean(event.data.on);
      document.documentElement.classList.toggle('cms-browsing', browsing);
      if (browsing) select([]);
    }
    if (event.data?.type === 'adventra:report') { lastReport = ''; report(); }
  });
  window.setTimeout(report, 300);
};
