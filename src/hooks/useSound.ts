import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'portfolio-sound';

function getInitialSoundEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function useSound() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(getInitialSoundEnabled);
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(soundEnabled));
    } catch {
      // ignore storage errors
    }
  }, [soundEnabled]);

  const getAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') {
      void ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const synthesizeTone = useCallback(
    (startFreq: number, endFreq: number, durationSec: number, peakGain: number, type: OscillatorType = 'triangle') => {
      const ctx = getAudioContext();
      if (!ctx) return;

      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(startFreq, now);
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + durationSec);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(peakGain, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + durationSec + 0.005);
      } catch {
        // ignore audio errors
      }
    },
    [getAudioContext],
  );

  const playClick = useCallback(() => {
    if (!soundEnabled) return;
    synthesizeTone(680, 290, 0.032, 0.045, 'triangle');
  }, [soundEnabled, synthesizeTone]);

  const playTick = useCallback(() => {
    if (!soundEnabled) return;
    synthesizeTone(920, 520, 0.022, 0.032, 'sine');
  }, [soundEnabled, synthesizeTone]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        // Play a subtle confirmation blip when unmuting
        synthesizeTone(540, 860, 0.045, 0.04, 'sine');
      }
      return next;
    });
  }, [synthesizeTone]);

  return {
    soundEnabled,
    toggleSound,
    playClick,
    playTick,
  };
}
