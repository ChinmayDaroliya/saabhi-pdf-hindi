'use client';

import { useState } from 'react';

export default function Home() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // पहले PDF खोलो (user gesture)
    window.open('/saabhi.pdf', '_blank');

    setLoading(true);

    await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone }),
    });

    setLoading(false);
  }

  return (
    <>
      {/* HEADER */}
      <header className="w-full bg-white shadow-md relative z-20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-center">
          <img
            src="/logo.svg"
            alt="SAABHI लोगो"
            className="h-10"
          />
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main
        className="min-h-[calc(100vh-72px)] flex items-center justify-center px-4 relative"
        style={{ backgroundImage: "url('/bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/30" />

        <div className="relative z-10 w-full flex justify-center">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 w-full max-w-sm shadow-2xl rounded-2xl relative z-10 border border-black/10"
          >
            <h2 className="text-center text-lg font-semibold text-green-800 mb-4">
              स्वस्थ खाने की आपकी आयुर्वेदिक मार्गदर्शिका
            </h2>

            <input
              required
              placeholder="आपका नाम"
              className="w-full border-2 border-gray-400 rounded-lg px-4 py-2 mb-3 text-gray-900 placeholder:text-gray-500 focus:border-green-800 focus:outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              required
              type="tel"
              inputMode="numeric"
              pattern="[0-9]{10}"
              maxLength={10}
              placeholder="मोबाइल नंबर"
              className="w-full border-2 border-gray-400 rounded-lg px-4 py-2 mb-4 text-gray-900 placeholder:text-gray-500 focus:border-green-800 focus:outline-none"
              value={phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '');
                if (value.length <= 10) setPhone(value);
              }}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-800 text-white py-2 rounded-lg hover:bg-green-900 transition"
            >
              {loading ? 'कृपया प्रतीक्षा करें...' : 'PDF डाउनलोड करें'}
            </button>
          </form>
        </div>
      </main>
    </>
  );
}
