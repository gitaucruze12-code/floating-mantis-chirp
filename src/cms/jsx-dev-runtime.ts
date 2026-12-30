import * as runtime from 'react/jsx-dev-runtime';
import { editElement } from '@/cms/editable';
import { isFinalElement } from '@/cms/jsx-runtime';

type JsxDev = (type: unknown, props: unknown, ...rest: unknown[]) => unknown;
const { Fragment, jsxDEV: build } = runtime as unknown as { Fragment: unknown; jsxDEV: JsxDev };

export { Fragment };
export const jsxDEV: JsxDev = (type, props, ...rest) =>
  build(type, isFinalElement(type) ? editElement(type, props as Record<string, unknown>) : props, ...rest);
