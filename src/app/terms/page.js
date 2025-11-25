'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function TermsPage() {
  const fullText = `Welcome to PacePoint's Terms and Conditions.

Please read these terms and conditions carefully before using the PacePoint website operated by PacePoint. By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service.

1. Accounts
When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account.

2. **Intellectual Property**
The Service and its original content, features, and functionality are and will remain the exclusive property of PacePoint and its licensors.

3. Purchases
If you wish to purchase any product or service made available through the Service, you may be asked to supply certain information relevant to your purchase including, without limitation, your credit card number.

4. Links To Other Web Sites
Our Service may contain links to third-party web sites or services that are not owned or controlled by PacePoint.

5. Termination
We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever.

6. Limitation Of Liability
In no event shall PacePoint, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages.

7. Governing Law
These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which PacePoint operates.

8. Changes
We reserve the right, at our sole discretion, to modify or replace these Terms at any time.

9. Contact Us
If you have any questions about these Terms, please contact us at support@pacepoint.com.
`;

  const [displayText, setDisplayText] = useState('');
  const typingSpeed = 15;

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
    <div className="min-h-screen bg-black text-white font-poppins relative overflow-hidden px-8 py-6">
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
        <Link href="/" className="cursor-pointer select-none text-white transition-colors duration-300 hover:text-purple-400" style={{ fontWeight: '800', fontSize: '1.5rem', textShadow: '0 0 10px rgba(170,100,255,0.8)' }}>
          PACEPOINT
        </Link>

        <nav className="flex gap-8 font-semibold">
          <Link href="/explore" className="text-white hover:text-purple-400 transition-colors duration-300">Home</Link>
          <Link href="/about" className="text-white hover:text-purple-400 transition-colors duration-300">About Us</Link>
          <Link href="/terms" className="text-white hover:text-purple-400 transition-colors duration-300">Terms & Conditions</Link>
        </nav>
      </header>

      <div style={{ height: '64px' }} /> {/* To offset fixed header */}

      {/* MAIN CONTENT */}
      <main style={{ paddingTop: '1rem', maxWidth: '100%', position: 'relative', zIndex: 10 }}>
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
          Terms & Conditions
        </h1>

        <p
          style={{
            fontSize: '1.1rem',
            lineHeight: '1.8',
            whiteSpace: 'pre-wrap',
            maxWidth: '100%',
            userSelect: 'text',
            minHeight: '70vh',
            paddingRight: '1rem',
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

      <style jsx>{`
        @keyframes blink {
          0%, 50% { border-color: white; }
          50.01%, 100% { border-color: transparent; }
        }
      `}</style>
    </div>
  );
}
