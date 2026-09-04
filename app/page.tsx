'use client';

import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setShortUrl('');

    try {
      const res = await fetch('/api/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      if (!res.ok) {
        throw new Error('Failed to shorten URL');
      }

      const data = await res.json();
      setShortUrl(`${window.location.origin}/api/${data.code}`);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An error occurred');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50">
      <div className="z-10 max-w-xl w-full text-center">
        <h1 className="text-4xl font-bold mb-8 text-blue-600">LinkPulse</h1>
        <p className="mb-8 text-lg text-gray-600">
          The devops-first URL shortener.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter your long URL here..."
            required
            className="p-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-black"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg shadow-md transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Shortening...' : 'Shorten URL'}
          </button>
        </form>

        {error && (
          <div className="mt-6 p-4 bg-red-100 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {shortUrl && (
          <div className="mt-8 p-6 bg-white border border-gray-200 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold mb-2 text-gray-700">Your shortened URL:</h3>
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl text-blue-600 hover:underline break-all"
            >
              {shortUrl}
            </a>
            <div className="mt-4 flex gap-4 justify-center">
              <button
                onClick={() => navigator.clipboard.writeText(shortUrl)}
                className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded transition-colors"
              >
                Copy to Clipboard
              </button>
              <a
                href={`/stats/${shortUrl.split('/').pop()}`}
                className="text-sm bg-purple-100 hover:bg-purple-200 text-purple-800 py-2 px-4 rounded transition-colors inline-block"
              >
                View Stats
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
