import { useState, useEffect, useRef } from 'react';
import { segments } from '../../data/segments';

// Helper to pad numbers (e.g., 1 -> 0001)
const pad = (num, size) => {
  let s = num + "";
  while (s.length < size) s = "0" + s;
  return s;
};

export const useFrameLoader = () => {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const framesRef = useRef({});

  useEffect(() => {
    let loadedCount = 0;
    const totalFrames = segments.reduce((sum, seg) => sum + seg.frameCount, 0);

    // Flat list of all frame paths and their logical keys
    const frameData = [];
    
    segments.forEach(seg => {
      for (let i = 1; i <= seg.frameCount; i++) {
        const frameKey = `${seg.id}-${i}`;
        const framePath = `/frames/${encodeURIComponent(seg.path)}/ezgif-frame-${pad(i, 3)}.jpg`;
        frameData.push({ key: frameKey, path: framePath, segmentId: seg.id, localIndex: i });
      }
    });

    const loadImages = async () => {
      const promises = frameData.map((data) => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.src = data.path;
          img.onload = () => {
            loadedCount++;
            setProgress((loadedCount / totalFrames) * 100);
            
            if (!framesRef.current[data.segmentId]) {
              framesRef.current[data.segmentId] = [];
            }
            framesRef.current[data.segmentId][data.localIndex] = img;
            
            resolve();
          };
          img.onerror = () => {
            console.error(`Failed to load frame: ${data.path}`);
            // Resolve anyway to prevent hanging the whole site, maybe handle broken images later
            loadedCount++;
            setProgress((loadedCount / totalFrames) * 100);
            resolve();
          };
        });
      });

      await Promise.all(promises);
      setIsLoaded(true);
    };

    loadImages();

  }, []);

  return { progress, isLoaded, frames: framesRef.current };
};
