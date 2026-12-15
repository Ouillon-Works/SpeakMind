import { psychology } from './psychology.js';
import { cognition } from './cognition.js';
import { economics } from './economics.js';
import { sociology } from './sociology.js';
import { philosophy } from './philosophy.js';
import { law } from './law.js';
import { scenarios } from './scenarios.js';
import { expansion } from './expansion.js';

export const LIBRARY_VERSION = 'v1.1.0';
export const LIBRARY = [
  ...psychology, ...cognition, ...economics, ...sociology,
  ...philosophy, ...law, ...scenarios, ...expansion
];

export function getEntryById(id) {
  return LIBRARY.find((e) => e.id === id);
}

export function sampleEntry({ mode = 'cognition', lang = null, excludeIds = [] } = {}) {
  const pool = LIBRARY.filter((e) =>
    e.mode === mode &&
    (lang === null || e.lang === lang) &&
    !excludeIds.includes(e.id)
  );
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}