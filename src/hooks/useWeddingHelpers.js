import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useGuestName(fallback = 'Nama Tamu') {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const to = params.get('to');
  return to && to.trim() ? to.trim() : fallback;
}

export function useCountdown(targetISO) {
  const calc = () => {
    const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds };
  };

  const [time, setTime] = useState(calc);

  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, [targetISO]);

  return time;
}

export function useWebAudioMusic() {
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    setPlaying((prev) => !prev);
  };

  return { playing, setPlaying, toggle };
}
