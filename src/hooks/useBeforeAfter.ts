import { useState, useRef, useCallback } from 'react';

export function useBeforeAfter() {
  const [beforeAfterOffset, setBeforeAfterOffset] = useState(50);
  const beforeAfterRef = useRef<HTMLDivElement>(null);
  const containerWidth = useRef(0);

  const handleBeforeAfterMove = useCallback((clientX: number) => {
    if (!beforeAfterRef.current) return;
    const rect = beforeAfterRef.current.getBoundingClientRect();
    containerWidth.current = rect.width;
    const percentage = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setBeforeAfterOffset(percentage);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleBeforeAfterMove(e.touches[0].clientX);
    }
  }, [handleBeforeAfterMove]);

  const handleMouseMoveCallback = useCallback((e: MouseEvent) => {
    if (e.buttons === 1) {
      handleBeforeAfterMove(e.clientX);
    }
  }, [handleBeforeAfterMove]);

  const handleMouseUp = useCallback(() => {
    document.removeEventListener('mousemove', handleMouseMoveCallback);
    document.removeEventListener('mouseup', handleMouseUp);
  }, [handleMouseMoveCallback]);

  const handleMouseDown = useCallback(() => {
    document.addEventListener('mousemove', handleMouseMoveCallback);
    document.addEventListener('mouseup', handleMouseUp);
  }, [handleMouseMoveCallback, handleMouseUp]);

  return {
    beforeAfterOffset,
    beforeAfterRef,
    containerWidth,
    handleTouchMove,
    handleMouseDown,
  };
}
