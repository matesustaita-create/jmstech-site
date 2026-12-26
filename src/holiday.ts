import { createContext, useContext, useEffect, useState } from 'react';

// Both boundaries are midnight in Newcastle (AEDT).
const start = Date.parse('2026-12-29T00:00:00+11:00');
const end = Date.parse('2027-02-11T00:00:00+11:00');
const preview = import.meta.env.DEV && new URLSearchParams(window.location.search).get('holiday') === '1';
const isOnLeave = () => preview || (Date.now() >= start && Date.now() < end);

export const whatsapp = 'https://wa.me/61416665227';
export const Holiday = createContext(false);
export const useHoliday = () => useContext(Holiday);

export function useHolidaySchedule() {
  const [active, setActive] = useState(isOnLeave);
  useEffect(() => {
    const refresh = () => setActive(isOnLeave());
    const timer = window.setInterval(refresh, 30000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  return active;
}
