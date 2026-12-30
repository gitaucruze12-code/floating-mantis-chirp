// React's own element builder with one step added: the admin's changes. See editable.ts.
// vite.config.ts points every .tsx file here.
import * as runtime from 'react/jsx-runtime';
import { Link, NavLink } from 'react-router-dom';
import { editElement } from '@/cms/editable';

const motionMarker = Symbol.for('motionComponentSymbol');

// Page components pass their words on, so only the final element is changed, never both.
export const isFinalElement = (type: unknown) =>
  typeof type === 'string' || type === Link || type === NavLink
  || (typeof type === 'object' && type !== null && motionMarker in type);

export const Fragment = runtime.Fragment;
export const jsx: typeof runtime.jsx = (type, props, key) =>
  runtime.jsx(type, isFinalElement(type) ? editElement(type, props as Record<string, unknown>) : props, key);
export const jsxs: typeof runtime.jsxs = (type, props, key) =>
  runtime.jsxs(type, isFinalElement(type) ? editElement(type, props as Record<string, unknown>) : props, key);
