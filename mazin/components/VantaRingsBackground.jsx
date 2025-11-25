'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function VantaRingsBackground() {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);

  useEffect(() => {
    import('vanta/dist/vanta.rings.min').then(VANTA => {
      if (!vantaEffect && vantaRef.current) {
        setVantaEffect(
          VANTA.default({
            el: vantaRef.current,
            THREE: THREE,
            color: 0x88ff00,
            backgroundColor: 0x202428,
          })
        );
      }
    });

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return (
    <div
      ref={vantaRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
      }}
    />
  );
}
