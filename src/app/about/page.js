'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function AboutPage() {
  // Typing effect state
  const fullText = `PacePoint is the brainchild of three visionary friends—Hassaan, Jawad, and Zeeshan—who share an unwavering passion for premium footwear and revolutionizing the way people shop for shoes online. Our journey started with a simple idea: to create a seamless platform that connects shoe enthusiasts with multiple stores under one roof, simplifying their search and purchase experience. Hassaan brings his expertise in clean, maintainable coding and a deep understanding of high-performance web applications. He ensures that PacePoint is fast, reliable, and scalable. Jawad focuses on user experience and design, crafting an intuitive and beautiful interface that makes exploring new shoe styles a joy for users of all backgrounds. Zeeshan manages partnerships and business development, ensuring we collaborate with only the best stores and provide exclusive drops and early access to premium collections. Together, we believe that buying shoes should be more than a transaction—it should be an experience that excites and inspires. PacePoint is designed to be your trusted companion in the shoe marketplace, offering curated selections from trusted retailers, authentic products, and competitive pricing. We are constantly evolving, adding new features like personalized recommendations, real-time stock updates, and integrated reviews to help you make informed decisions. Security and privacy are paramount. We employ state-of-the-art encryption and data protection measures to keep your information safe. Our customer support team is dedicated to helping you every step of the way—from browsing to checkout to after-sales service. Whether you're a sneakerhead hunting for the latest release or someone looking for comfortable everyday shoes, PacePoint caters to all tastes and budgets. Our vision is to build a vibrant community of shoe lovers who share insights, style tips, and feedback through social features and forums. We value sustainability and ethical sourcing. We aim to partner with brands that prioritize environmentally friendly practices and fair labor conditions. With a focus on innovation, PacePoint leverages cutting-edge technology like AI for personalized curation and augmented reality to virtually try on shoes. Our platform supports multiple payment methods and international shipping options to make shopping convenient regardless of your location. We are committed to transparency—clear product descriptions, honest reviews, and responsive communication. Your feedback drives us. We regularly update PacePoint based on user suggestions to enhance functionality and satisfaction. Join us in redefining shoe shopping—where style meets technology, and your perfect pair is just a few clicks away. Together, Hassaan, Jawad, and Zeeshan invite you to explore PacePoint, your gateway to the best shoe stores worldwide. Thank you for being part of our journey. We look forward to helping you find shoes that express your unique style and personality.`;

  const [displayText, setDisplayText] = useState('');
  const typingSpeed = 20; // milliseconds per character (fast typing)

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) => prev + fullText[currentIndex]);
      currentIndex++;
      if (currentIndex >= fullText.length) clearInterval(interval);
    }, typingSpeed);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-poppins relative px-8 py-6">
      {/* HEADER */}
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
        {/* Logo on left with link to "/" */}
        <Link href="/" legacyBehavior>
          <a
            className="cursor-pointer select-none text-white transition-colors duration-300 hover:text-purple-400"
            style={{
              fontWeight: '800',
              fontSize: '1.5rem',
              textShadow: '0 0 10px rgba(170,100,255,0.8)',
            }}
          >
            PACEPOINT
          </a>
        </Link>

        {/* Right navigation */}
     <nav className="flex gap-8 font-semibold">
  <Link href="/explore" legacyBehavior>
    <a
      className="text-white hover:text-purple-400 transition-colors duration-300"
    >
      Home
    </a>
  </Link>


          <Link href="/about" legacyBehavior>
            <a className="text-white hover:text-purple-400 transition-colors duration-300">
              About Us
            </a>
          </Link>
          <Link href="/terms" legacyBehavior>
            <a className="text-white hover:text-purple-400 transition-colors duration-300">
              Terms & Conditions
            </a>
          </Link>
        </nav>
      </header>

      {/* Spacer below fixed header */}
      <div style={{ height: '64px' }} />

      {/* MAIN CONTENT */}
      <main style={{ paddingTop: '1rem', maxWidth: '100%' }}>
        <h1
          className="text-center"
          style={{
            fontWeight: '800',
            fontSize: '3rem',
            marginBottom: '2rem',
            cursor: 'default',
            transition: 'color 0.3s ease',
            userSelect: 'none',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#9c6bff')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'white')}
        >
          About Us
        </h1>

        <p
          style={{
            fontSize: '1.2rem',
            lineHeight: '1.8',
            whiteSpace: 'pre-wrap',
            maxWidth: '100%',
            userSelect: 'text',
            minHeight: '50vh', // so it doesn't jump during typing
          }}
        >
          {displayText}
          <span
            style={{
              borderRight: '2px solid white',
              marginLeft: '3px',
              animation: 'blink 1s step-start 0s infinite',
            }}
          />
        </p>
      </main>

      <style>{`
        @keyframes blink {
          0%, 50% { border-color: white; }
          50.01%, 100% { border-color: transparent; }
        }
      `}</style>
    </div>
  );
}
