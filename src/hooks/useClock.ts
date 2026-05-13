import { useEffect, useState } from 'react';

/**
 * Live tabular clock formatted for the given IANA timezone.
 * Updates once per second.
 */
export function useClock(timeZone = 'Europe/Madrid'): string {
  const [now, setNow] = useState('');

  useEffect(() => {
    const tick = () => {
      const s = new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZone,
      });
      setNow(s);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return now;
}
