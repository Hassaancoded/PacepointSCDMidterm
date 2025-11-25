"use client"; // enable client-side rendering for hooks

import { useState, useEffect } from 'react';
import NewsletterPopup from '../../mazin/components/NewsletterPopup';



export default function Home() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    setShowPopup(true);
  }, []);

  return (
    <main style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Welcome to Pacepoint</h1>

      {showPopup && <NewsletterPopup onClose={() => setShowPopup(false)} />}
    </main>
  );
}
