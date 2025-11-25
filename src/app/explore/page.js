'use client';

import Link from 'next/link';
import VantaRingsBackground from '../../../mazin/components/VantaRingsBackground';

export default function ExplorePage() {
  const brands = [
    { name: 'Puma', href: '/brands/puma' },
    { name: 'Nike', href: '/brands/nike' },
    { name: 'Reebok', href: '/brands/Reebok' },
    { name: 'Adidas', href: '/brands/Adidas' },
  ];

  return (
    <div
      className="min-h-screen text-white flex flex-col font-poppins relative"
      style={{ backgroundColor: 'transparent' }}
    >
      <VantaRingsBackground />

      <header
        style={{
          fontFamily: "'Poppins', sans-serif",
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem 2rem',
          borderBottom: '1px solid rgba(255,255,255,0.15)',
          backdropFilter: 'blur(8px)',
          backgroundColor: 'rgba(0,0,0,0.5)',
          position: 'fixed',
          top: 0,
          width: '100%',
          zIndex: 20,
        }}
      >
        <Link
          href="/"
          className="cursor-pointer select-none text-white hover:text-purple-400"
          style={{
            fontWeight: '800',
            fontSize: '1.5rem',
            textShadow: '0 0 10px rgba(170,100,255,0.8)',
          }}
        >
          PACEPOINT
        </Link>
        <nav className="flex gap-8 font-semibold">
          <Link href="/explore" className="text-white hover:text-purple-400">
            Home
          </Link>
          <Link href="/about" className="text-white hover:text-purple-400">
            About Us
          </Link>
          <Link href="/terms" className="text-white hover:text-purple-400">
            Terms & Conditions
          </Link>
        </nav>
      </header>

      <div style={{ height: '64px' }} /> {/* spacer for fixed header */}

      <main
        style={{
          flexGrow: 1,
          padding: '2rem',
          fontFamily: "'Poppins', sans-serif",
          color: '#fff',
          textShadow: '0 0 10px rgba(170,100,255,0.8)',
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: 'calc(100vh - 64px)',
          gap: '3rem',
        }}
      >
        {/* Heading */}
        <h1 style={{ fontWeight: '900', fontSize: '4rem', textAlign: 'center' }}>
          Explore the Brands
        </h1>

        {/* Brand cards container */}
        <div
          style={{
            display: 'flex',
            gap: '2.5rem',
          }}
        >
          {brands.map(({ name, href }) => (
            <Link
              key={name}
              href={href}
              className="brand-card"
              style={{
                aspectRatio: '1 / 1',
                width: '300px',
                borderRadius: '15px',
                background: 'linear-gradient(145deg, #2a2a2a, #1a1a1a)',
                boxShadow: `
                  5px 5px 15px #1a1a1a,
                  -5px -5px 15px #3a3a3a,
                  inset 0 0 10px #6610f2
                `,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                textDecoration: 'none',
                color: 'white',
                userSelect: 'none',
                fontWeight: '900',
                fontSize: '3.5rem',
                textAlign: 'center',
                textShadow: '0 0 15px rgba(170,100,255,0.9)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                perspective: '500px',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-15px) rotateX(10deg) rotateY(10deg)';
                e.currentTarget.style.boxShadow = `
                  10px 10px 20px #220066,
                  -10px -10px 20px #6610f2,
                  inset 0 0 15px #aa64ff
                `;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = `
                  5px 5px 15px #1a1a1a,
                  -5px -5px 15px #3a3a3a,
                  inset 0 0 10px #6610f2
                `;
              }}
            >
              {name}
            </Link>
          ))}
        </div>

        {/* Bounce keyframes */}
        <style jsx>{`
          @keyframes bounce {
            0% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-12px);
            }
            100% {
              transform: translateY(0);
            }
          }
        `}</style>
      </main>
    </div>
  );
}
