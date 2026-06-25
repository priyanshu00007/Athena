import { useState, useEffect } from 'react';

export function useShowreel() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoProgress, setVideoProgress] = useState(35);
  const [fakeViews, setFakeViews] = useState(128490);

  useEffect(() => {
    const interval = setInterval(() => {
      setFakeViews(prev => prev + Math.floor(Math.random() * 8) + 1);
      if (isPlaying) {
        setVideoProgress(prev => (prev >= 100 ? 0 : prev + 0.5));
      }
    }, 200);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return { isPlaying, setIsPlaying, isMuted, setIsMuted, videoProgress, fakeViews };
}
