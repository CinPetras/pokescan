import React, { useState } from 'react';

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/scan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: reader.result })
        });
        const data = await res.json();
        setResult(data);
      } catch (err) {
        setResult({ error: 'Failed to scan card' });
      }
      setLoading(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="text-center text-white p-6">
      <h1 className="text-4xl font-bold mb-6">Pokémon Card Scanner</h1>
      <label className="cursor-pointer inline-block px-6 py-3 bg-yellow-400 text-black font-semibold rounded-xl shadow-lg hover:bg-yellow-300 transition">
        {loading ? 'Scanning...' : 'Upload Card'}
        <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
      </label>

      {result && (
        <div className="mt-8 bg-white text-black rounded-xl shadow-lg p-6 max-w-sm mx-auto">
          {result.error ? (
            <p className="text-red-500">{result.error}</p>
          ) : (
            <>
              <img src={result.image} alt={result.name} className="mx-auto mb-4 w-32 h-32 object-contain" />
              <h2 className="text-2xl font-bold">{result.name}</h2>
              <p className="text-lg mt-2">Price: {result.price}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}