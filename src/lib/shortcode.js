
import { nanoid } from 'nanoid';
import { isCodeTaken } from './storage';

const RESERVED = new Set(['stats']);

export function ensureUniqueCode(preferred) {
  const candidate = (preferred || '').trim();
  if (candidate && !RESERVED.has(candidate) && !isCodeTaken(candidate)) {
    return candidate;
  }
  // fallback: generate until unique
  let code = '';
  let tries = 0;
  do {
    code = nanoid(6).replace(/[^A-Za-z0-9_-]/g, 'a');
    tries += 1;
  } while ((RESERVED.has(code) || isCodeTaken(code)) && tries < 10);
  return code;
}
