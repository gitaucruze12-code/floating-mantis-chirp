import React, { useEffect, useRef, useState } from 'react';

const WIDTHS = { computer: 1280, phone: 390 };
export type Device = keyof typeof WIDTHS;

interface SitePreviewProps {
  page: string;
  device: Device;
  frameRef: React.RefObject<HTMLIFrameElement | null>;
  onLoad?: () => void;
}

// The real site, shown at full width and scaled down to fit.
const SitePreview = ({ page, device, frameRef, onLoad }: SitePreviewProps) => {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSize({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  const width = WIDTHS[device];
  const scale = Math.min(1, size.width / width) || 1;

  return (
    <div ref={box} className="relative h-full min-h-[420px] w-full overflow-hidden rounded-xl bg-sand">
      <iframe
        ref={frameRef}
        src={page}
        title="Your site"
        onLoad={onLoad}
        className="absolute left-1/2 top-0 origin-top border-0 bg-ivory"
        style={{ width, height: size.height / scale, transform: `translateX(-50%) scale(${scale})` }}
      />
    </div>
  );
};

export default SitePreview;
