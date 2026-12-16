'use client';

import { useEffect } from 'react';
import { LS_MY_CODE, LS_REF, cleanRefCode } from './kariah';

export const MY_CODE_EVENT = 'dq-my-code';

const ls = {
  get: (k: string) => {
    try {
      return window.localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      window.localStorage.setItem(k, v);
    } catch {
      /* mod peribadi: abaikan */
    }
  },
};

export const getMyCode = () => cleanRefCode(ls.get(LS_MY_CODE));

export function setMyCode(code: string) {
  ls.set(LS_MY_CODE, code);
  window.dispatchEvent(new Event(MY_CODE_EVENT));
}

/** Kod orang yang kongsi pautan kepada pelawat ini (bukan kod sendiri). */
export function getReferrer() {
  const ref = cleanRefCode(ls.get(LS_REF));
  return ref && ref !== getMyCode() ? ref : null;
}

/** Baca ?ref=KOD, simpan, dan kira satu lawatan bagi setiap pelayar. */
export function useRefCapture() {
  useEffect(() => {
    const code = cleanRefCode(new URLSearchParams(window.location.search).get('ref'));
    if (!code || code === getMyCode()) return;
    ls.set(LS_REF, code);
    const seenKey = `dq_seen_${code}`;
    if (ls.get(seenKey)) return;
    ls.set(seenKey, '1');
    fetch('/api/kongsi', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ code }),
      keepalive: true,
    }).catch(() => {});
  }, []);
}
