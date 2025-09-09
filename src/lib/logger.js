
import React, { createContext, useContext, useMemo, useRef } from 'react';

const LoggerContext = createContext(null);
const LOGS_KEY = 'logs_v1';

function persistLog(entry) {
  try {
    const raw = localStorage.getItem(LOGS_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    arr.push(entry);
    localStorage.setItem(LOGS_KEY, JSON.stringify(arr));
  } catch (e) {
    console.error('Persist log failed', e);
  }
}

export function LoggerProvider({ children }) {
  const sessionIdRef = useRef(Math.random().toString(36).slice(2));

  const api = useMemo(() => ({
    log: (event, payload = {}) => {
      const entry = {
        ts: new Date().toISOString(),
        sessionId: sessionIdRef.current,
        event,
        ...payload,
      };
      // Persist + mirror to console
      persistLog(entry);
      console.info('[LOG]', event, payload);
    },
    getAll: () => {
      try {
        const raw = localStorage.getItem(LOGS_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch {
        return [];
      }
    },
    clear: () => localStorage.removeItem(LOGS_KEY),
  }), []);

  return (
    <LoggerContext.Provider value={api}>
      {children}
    </LoggerContext.Provider>
  );
}

export const useLogger = () => useContext(LoggerContext);
