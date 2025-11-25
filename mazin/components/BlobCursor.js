'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function BlobCursor({
  blobType = "circle",
  fillColor = "#5227FF",
  trailCount = 3,
  sizes = [60, 125, 75],
  innerSizes = [20, 35, 25],
  innerColor = "rgba(255,255,255,0.8)",
  opacities = [0.6, 0.6, 0.6],
  shadowColor = "rgba(0,0,0,0.75)",
  shadowBlur = 5,
  shadowOffsetX = 10,
  shadowOffsetY = 10,
  filterStdDeviation = 30,
  useFilter = true,
  fastDuration = 0.1,
  slowDuration = 0.5,
  zIndex = 100,
}) {
  const containerRef = useRef(null);
  const blobsRef = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function handleMove(e) {
      const x = e.clientX;
      const y = e.clientY;

      blobsRef.current.forEach((blob, index) => {
        if (!blob) return;
        const duration = index === 0 ? fastDuration : slowDuration;
        gsap.to(blob, {
          x: x - blob.offsetWidth / 2,
          y: y - blob.offsetHeight / 2,
          duration,
          ease: "power3.out",
        });
      });
    }

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
    };
  }, [fastDuration, slowDuration]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex,
        overflow: 'visible',
      }}
    >
      {Array(trailCount).fill(0).map((_, i) => (
        <div
          key={i}
          ref={el => blobsRef.current[i] = el}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: sizes[i],
            height: sizes[i],
            borderRadius: blobType === "circle" ? "50%" : "20%",
            backgroundColor: fillColor,
            opacity: opacities[i],
            boxShadow: `${shadowOffsetX}px ${shadowOffsetY}px ${shadowBlur}px ${shadowColor}`,
            filter: useFilter ? `blur(${filterStdDeviation / 10}px)` : 'none',
            pointerEvents: 'none',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: innerSizes[i],
              height: innerSizes[i],
              backgroundColor: innerColor,
              borderRadius: '50%',
            }}
          />
        </div>
      ))}
    </div>
  );
}
