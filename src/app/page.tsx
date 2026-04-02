'use client';
import { useState } from 'react';
export default function Home() {
  const [form, setForm] = useState({ filmTitle: '', director: '', year: '', genre: '', plotSummary: '', rating: '', audienceType: '' });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.filmTitle || !form.director) { setError('Film title and director are required.'); return; }
    setLoading(true); setError(''); setResult('');
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'An error occurred'); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-4xl">🎥</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-400 to-rose-600 bg-clip-text text-transparent">AI Movie Review & Critical Analysis Generator</h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Generate professional film reviews with critical analysis, breakdowns, spoiler-free summaries, and recommendations.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Film Title *</label>
              <input type="text" name="filmTitle" value={form.filmTitle} onChange={handleChange} placeholder="Movie title"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Director *</label>
              <input type="text" name="director" value={form.director} onChange={handleChange} placeholder="Director name"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" required />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Year</label>
              <input type="text" name="year" value={form.year} onChange={handleChange} placeholder="e.g., 2023"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Genre</label>
              <select name="genre" value={form.genre} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500">
                <option value="">Select genre...</option>
                <option value="Drama">Drama</option>
                <option value="Thriller">Thriller</option>
                <option value="Comedy">Comedy</option>
                <option value="Horror">Horror</option>
                <option value="Sci-Fi">Sci-Fi</option>
                <option value="Action">Action</option>
                <option value="Romance">Romance</option>
                <option value="Animation">Animation</option>
                <option value="Documentary">Documentary</option>
                <option value="Mystery">Mystery</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Your Rating</label>
              <select name="rating" value={form.rating} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500">
                <option value="">Select rating...</option>
                <option value="10/10 Masterpiece">10/10 Masterpiece</option>
                <option value="9/10 Excellent">9/10 Excellent</option>
                <option value="8/10 Great">8/10 Great</option>
                <option value="7/10 Good">7/10 Good</option>
                <option value="6/10 Decent">6/10 Decent</option>
                <option value="5/10 Average">5/10 Average</option>
                <option value="4/10 Below Average">4/10 Below Average</option>
                <option value="3/10 Poor">3/10 Poor</option>
                <option value="2/10 Terrible">2/10 Terrible</option>
                <option value="1/10 Awful">1/10 Awful</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Plot Summary</label>
            <textarea name="plotSummary" value={form.plotSummary} onChange={handleChange}
              placeholder="Brief summary of the film's plot (no spoilers needed)..."
              rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 resize-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Target Audience</label>
            <select name="audienceType" value={form.audienceType} onChange={handleChange}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500">
              <option value="">Select audience...</option>
              <option value="General audiences">General audiences</option>
              <option value="Film enthusiasts">Film enthusiasts</option>
              <option value="Genre fans">Genre fans</option>
              <option value="Critics & industry">Critics & industry</option>
              <option value="Casual viewers">Casual viewers</option>
              <option value="Young adults (18-34)">Young adults (18-34)</option>
              <option value="Family audiences">Family audiences</option>
            </select>
          </div>

          {error && <div className="bg-red-900/30 border border-red-700 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}

          <button type="submit" disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-lg bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-rose-900/30">
            {loading ? <span className="flex items-center justify-center gap-3">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              Writing review...
            </span> : 'Generate Review'}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-rose-800/50 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-rose-400 mb-6 flex items-center gap-2"><span>🎬</span> Generated Review</h2>
            <pre className="whitespace-pre-wrap text-gray-300 font-mono text-sm leading-relaxed bg-gray-950 rounded-xl p-6 overflow-x-auto">{result}</pre>
          </div>
        )}
      </div>
    </main>
  );
}