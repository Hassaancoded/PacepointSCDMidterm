'use client';
import { useRouter } from "next/navigation";

import AuroraBackground from './AuroraBackground';
import ParticlesBackground from './ParticlesBackground';

import { useState } from 'react';
import BlobCursor from './BlobCursor';
import './BlobCursor.css';

import { motion, AnimatePresence } from 'framer-motion';

export default function NewsletterPage() 
{ const router = useRouter();

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(''); // '', 'loading', 'success', 'error'
  const [hover, setHover] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!email || !email.includes('@')) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    const delay = new Promise(resolve => setTimeout(resolve, 2000));

    try {
      const request = fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const [response] = await Promise.all([request, delay]);

      if (!response.ok) throw new Error();
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <AuroraBackground />
      <ParticlesBackground />

      <BlobCursor
        blobType="circle"
        fillColor="#5227FF"
        trailCount={4}
        sizes={[60, 110, 90, 60]}
        innerSizes={[20, 30, 25, 18]}
        innerColor="rgba(255,255,255,0.9)"
        opacities={[0.7, 0.7, 0.6, 0.5]}
        shadowColor="rgba(0,0,0,0.85)"
        shadowBlur={8}
        shadowOffsetX={8}
        shadowOffsetY={8}
        filterStdDeviation={40}
        useFilter={true}
        fastDuration={0.08}
        slowDuration={0.5}
        zIndex={100}
      />

      {/* MAIN CONTENT */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0,0,0,0.70)',
          color: '#fff',
          padding: '2rem',
          fontFamily: "'Poppins', sans-serif",
          overflow: 'hidden',
          zIndex: 10,
        }}
      >

        {/* FLOATING CREATOR BADGE */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: 'absolute',
            top: '4%',
            padding: '0.5rem 1rem',
            borderRadius: 12,
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            fontSize: 14,
            letterSpacing: 1,
            backdropFilter: 'blur(12px)',
            textTransform: 'uppercase',
          }}
        >
          Created by <b>Hassaan • Jawad • Zeeshan</b>
        </motion.div>

        {/* FLOATING NEON SHOE ORBS */}
        {["#ff3d7b", "#37f7ff", "#9c6bff"].map((c, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -25, 0], x: [0, 15, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 6 + i, repeat: Infinity }}
            style={{
              position: 'absolute',
              width: 90,
              height: 90,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${c}, transparent)`,
              top: `${20 + i * 20}%`,
              left: `${10 + i * 30}%`,
              filter: "blur(20px)",
              opacity: 0.7
            }}
          />
        ))}

        {/* LOADING — OLD ORIGINAL RESTORED */}
        {status === 'loading' && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div className="container">
              <div className="line"></div>
            </div>

            <style>{`
              .container {
                --uib-size: 28;
                --uib-color: white;
                --uib-speed: 3.5s;
                --uib-stroke: 4;
                --uib-mult: calc(var(--uib-size) / var(--uib-stroke));
                --uib-stroke-px: calc(var(--uib-stroke) * 1px);
                --uib-size-px: calc(var(--uib-size) * 1px);
                position: relative;
                height: var(--uib-size-px);
                width: var(--uib-size-px);
              }

              .line {
                position: absolute;
                top: calc(50% - var(--uib-stroke-px) / 2);
                left: calc(50% - var(--uib-stroke-px) / 2);
                width: var(--uib-stroke-px);
                height: var(--uib-stroke-px);
                background-color: var(--uib-color);
                animation: center-line var(--uib-speed) ease infinite;
              }

              .container::before,
              .container::after {
                content: '';
                position: absolute;
                width: var(--uib-stroke-px);
                height: var(--uib-stroke-px);
                background-color: var(--uib-color);
                animation: explore var(--uib-speed) ease infinite;
              }

              .container::after {
                animation-delay: calc(var(--uib-speed) * -0.5);
              }

              @keyframes center-line {
                0%, 25%, 50%, 75%, 100% { transform: scaleX(1) scaleY(1); }
                12.5%, 62.5% { transform: scaleX(var(--uib-mult)) scaleY(1); }
                37.5%, 87.5% { transform: scaleX(1) scaleY(var(--uib-mult)); }
              }

              @keyframes explore {
                0%, 100% { transform: scaleX(1) scaleY(1); transform-origin: top left; top: 0; left: 0; }
                12.5% { transform: scaleX(var(--uib-mult)); }
                12.50001% { transform-origin: top right; left: auto; right: 0; }
                25% { transform: scaleX(1); }
                37.5% { transform: scaleY(var(--uib-mult)); }
                37.5001% { transform-origin: bottom right; top: auto; bottom: 0; }
                50% { transform: scaleY(1); }
                62.5% { transform: scaleX(var(--uib-mult)); }
                62.5001% { transform-origin: bottom left; right: auto; left: 0; }
                75% { transform: scaleX(1); }
                87.5% { transform: scaleY(var(--uib-mult)); }
                87.5001% { transform-origin: top left; top: 0; bottom: auto; }
              }
            `}</style>

            <motion.p animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              Saving your place in the PacePoint universe...
            </motion.p>
          </div>
        )}

        {status !== 'loading' && (
          <>
            {/* GLOW HEADING */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              style={{
                fontSize: '3.5rem',
                fontWeight: '800',
                marginBottom: '0.5rem',
                textShadow: "0 0 20px rgba(170,100,255,0.8)"
              }}
            >
              Join PacePoint
            </motion.h1>

            {/* TYPING SUB-TEXT */}
            <motion.p
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, ease: "linear" }}
              style={{
                overflow: "hidden",
                borderRight: "2px solid white",
                whiteSpace: "nowrap",
                fontSize: "1.2rem",
                marginBottom: "2rem",
                textAlign: "center",
                maxWidth: 500,
              }}
            >
              Get exclusive drops & early access for premium shoes.
            </motion.p>

            {/* FUTURISTIC FORM CONTAINER */}
            <motion.form
              onSubmit={handleSubmit}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 120 }}
              style={{
                display: 'flex',
                gap: '1rem',
                width: '100%',
                maxWidth: 420,
                padding: '1.2rem',
                borderRadius: 18,
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.15)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 0 20px rgba(80,50,255,0.4)",
              }}
            >
              {/* PULSING INPUT */}
              <motion.input
                whileFocus={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 200 }}
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                style={{
                  flex: 1,
                  padding: '1rem',
                  borderRadius: '10px',
                  border: '1px solid white',
                  background: 'rgba(0,0,0,0.7)',
                  color: '#fff',
                  fontSize: '1rem',
                }}
              />

              {/* MAGNET BUTTON */}
              <motion.button
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                animate={hover ? { scale: 1.2 } : { scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                type="submit"
                style={{
                  padding: '1rem 1.8rem',
                  backgroundColor: '#fff',
                  color: '#000',
                  fontWeight: '700',
                  borderRadius: '10px',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Subscribe
              </motion.button>
            </motion.form>

            {/* SUCCESS */}
            {status === 'success' && (
              <motion.p
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{ marginTop: '1.5rem', color: '#7CFF9C', fontSize: 18 }}
              >
                Welcome to the PacePoint family!
              </motion.p>
            )}

            {/* ERROR */}
            {status === 'error' && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ marginTop: '1.5rem', color: 'salmon', fontSize: 18 }}
              >
                Invalid email. Try again.
              </motion.p>
            )}
          </>
        )}

        {/* SUCCESS MESSAGE */}
{status === 'success' && (
  <div style={{ textAlign: 'center', marginTop: '1rem' }}>
    <p style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'white' }}>
      
    </p>

    {/* EXPLORE BUTTON APPEARS ONLY AFTER SUCCESS */}
 <button
  onClick={() => router.push('/explore')}
  className="explore-btn"
  style={{
    marginTop: '1rem',
    padding: '12px 28px',
    fontSize: '1.1rem',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    background: 'linear-gradient(135deg, #00c6ff, #0072ff)',
    color: 'white',
    fontWeight: '600',
    transition: '0.3s ease',
  }}
>
  Explore →
</button>

  </div>
)}

<style>{`
  .explore-btn:hover {
    transform: scale(1.08);
    box-shadow: 0 0 18px rgba(0, 115, 255, 0.5);
  }

  .explore-btn:active {
    transform: scale(0.95);
  }
`}</style>


        {/* FOOTER */}
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 4, repeat: Infinity }}
          style={{
            position: 'absolute',
            bottom: '4%',
            fontSize: 14,
            letterSpacing: 1,
            opacity: 0.7
          }}
        >
          PacePoint — A Vision by Hassaan • Jawad • Zeeshan
        </motion.div>

      </motion.main>
    </>
  );
}
