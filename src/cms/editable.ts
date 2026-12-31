import type { CSSProperties } from 'react';
import { isPreview, imageKey, replacementImage, replacementText, showAsset, styleFor, type TextStyle } from '@/cms/content';
import { translate } from '@/i18n';
import { fontFamily } from '@/cms/fonts';
import { isColour } from '@/cms/theme';

type Props = Record<string, unknown>;

// Elements whose words are not page text.
const skipped = new Set(['style', 'script', 'title', 'textarea']);

export const cssFor = (style?: TextStyle, withSize = true): CSSProperties | undefined => {
  if (!style) return undefined;
  const css: CSSProperties = {};
  if (style.font) css.fontFamily = fontFamily(style.font);
  if (isColour(style.color)) css.color = style.color;
  if (withSize && typeof style.size === 'number') {
    // Large type shrinks on phones, small type keeps its size.
    css.fontSize = style.size <= 24 ? `${style.size}px` : `clamp(${Math.max(22, Math.round(style.size * 0.6))}px, ${(style.size / 12.8).toFixed(2)}vw, ${style.size}px)`;
    css.lineHeight = style.size > 32 ? 1.1 : 1.45;
  }
  return css;
};

const isWording = (value: unknown): value is string => typeof value === 'string' && /\p{L}{2}/u.test(value);

const changeText = (value: string) => {
  const original = value.trim();
  const changed = replacementText(original) ?? translate(original);
  return changed === original ? value : value.replace(original, () => changed);
};

// For words that a page splits up itself, such as the animated titles on the landing page.
export const editableText = (original: string, withSize = true) => ({
  text: replacementText(original) ?? translate(original),
  style: cssFor(styleFor(original), withSize),
  marker: { 'data-cms-text': JSON.stringify([original]) },
});

const editText = (type: unknown, props: Props): Props => {
  const { children } = props;
  const list = Array.isArray(children) ? children : [children];
  if (!list.some(isWording)) return props;

  const originals = list.filter(isWording).map((item) => item.trim());
  const next: Props = { ...props, children: Array.isArray(children) ? children.map((item) => (isWording(item) ? changeText(item) : item)) : changeText(children as string) };
  // A choice in a menu keeps its original value, so filters still work after renaming it.
  if (type === 'option' && props.value === undefined) next.value = list.join('');
  const styles = originals.map((item) => cssFor(styleFor(item))).filter(Boolean);
  if (styles.length) next.style = Object.assign({}, props.style, ...styles);
  if (isPreview) next['data-cms-text'] = JSON.stringify(originals);
  return next;
};

const editImage = (props: Props): Props => {
  if (typeof props.src !== 'string' || !props.src) return props;
  const replacement = replacementImage(props.src);
  const alt = isWording(props.alt) ? props.alt : undefined;
  const next: Props = { ...props, src: showAsset(replacement ?? props.src) };
  if (replacement) next.srcSet = undefined;
  if (alt) next.alt = changeText(alt);
  if (isPreview) {
    next['data-cms-img'] = imageKey(props.src);
    if (alt) next['data-cms-alt'] = alt.trim();
  }
  return next;
};

// Runs for every element on the site, which is what makes all wording and pictures editable.
export const editElement = (type: unknown, props: Props): Props => {
  if (!props || skipped.has(type as string) || window.location.pathname.toLowerCase().startsWith('/admin')) return props;
  let next = type === 'img' ? editImage(props) : props;
  if (isWording(next.placeholder)) {
    const original = next.placeholder.trim();
    next = { ...next, placeholder: changeText(next.placeholder), ...(isPreview && { 'data-cms-text': JSON.stringify([original]) }) };
  }
  return next['data-cms-text'] === undefined ? editText(type, next) : next;
};
