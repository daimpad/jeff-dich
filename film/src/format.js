import { useCurrentFrame, useVideoConfig } from 'remotion';

export const FORMATE = {
  hoch: { width: 1080, height: 1920 },
  quer: { width: 1920, height: 1080 },
};

/** 'hoch' oder 'quer', je nachdem, welche Fassung gerade läuft. */
export const useFormat = () => {
  const { width, height } = useVideoConfig();
  return height > width ? 'hoch' : 'quer';
};

/** Zeit in Sekunden seit Beginn des Clips (oder der umgebenden Sequence). */
export const useSekunde = () => useCurrentFrame() / useVideoConfig().fps;
