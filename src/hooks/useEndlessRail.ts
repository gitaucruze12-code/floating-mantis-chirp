import { useRef, useState } from 'react';
import { type PanInfo, useAnimationFrame, useMotionValue, useTransform } from 'framer-motion';

const DRIFT_SPEED = 45; // pixels per second

const wrap = (value: number, size: number) => ((value % size) + size) % size;

// Moves a row of repeated cards round and round like a wheel, with no end and no jump.
export const useEndlessRail = (count: number, cardStep: number, still: boolean) => {
  const loop = count * cardStep;
  const distance = useMotionValue(0);
  const x = useTransform(distance, (value) => -wrap(value, loop));
  const speed = useRef(0);
  const resting = useRef(false);
  const dragging = useRef(false);
  const dragged = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useAnimationFrame((_time, delta) => {
    const seconds = Math.min(delta, 50) / 1000;
    if (!dragging.current) {
      const target = still || resting.current ? 0 : DRIFT_SPEED;
      // Ease towards the target speed, so hovering and letting go never feel abrupt.
      speed.current += (target - speed.current) * (1 - Math.exp(-3 * seconds));
      if (Math.abs(speed.current) > 0.1) distance.set(distance.get() + speed.current * seconds);
    }
    const nearest = Math.round(wrap(distance.get(), loop) / cardStep) % count;
    if (nearest !== activeIndex) setActiveIndex(nearest);
  });

  return {
    x,
    activeIndex,
    setResting: (value: boolean) => { resting.current = value; },
    showCard: (index: number) => { speed.current = 0; distance.set(index * cardStep); },
    panHandlers: {
      onPointerDown: () => { dragged.current = false; },
      onPanStart: (_event: PointerEvent, info: PanInfo) => {
        // Leave vertical swipes to the page.
        if (Math.abs(info.offset.x) < Math.abs(info.offset.y)) return;
        dragging.current = true;
        dragged.current = true;
      },
      onPan: (_event: PointerEvent, info: PanInfo) => {
        if (dragging.current) distance.set(distance.get() - info.delta.x);
      },
      onPanEnd: (_event: PointerEvent, info: PanInfo) => {
        if (dragging.current) speed.current = Math.max(-1800, Math.min(1800, -info.velocity.x));
        dragging.current = false;
      },
      onWheel: (event: React.WheelEvent) => {
        if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) distance.set(distance.get() + event.deltaX);
      },
      // A drag that ends on a card should not open it.
      onClickCapture: (event: React.MouseEvent) => {
        if (dragged.current) event.preventDefault();
        dragged.current = false;
      },
    },
  };
};
