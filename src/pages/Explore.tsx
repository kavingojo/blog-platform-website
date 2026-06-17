import { useState, useMemo } from 'react';
import { db } from '../services/database';
import PostCard from '../components/PostCard';

const allCategories = ['Technology', 'Travel', 'Lifestyle'];

export default function Explore() {
  const [posts] = useState(() => db.getPosts().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));

  const tags = useMemo(() => {
    const tagMap = new Map<string, number>();
    posts.forEach((p) => p.tags.forEach((t) => tagMap.set(t, (tagMap.get(t) || 0) + 1)));
    return [...tagMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);
  }, [posts]);

  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedCat, setSelectedCat] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let result = [...posts];
    if (selectedCat) result = result.filter((p) => p.category === selectedCat);
    if (selectedTag) result = result.filter((p) => p.tags.includes(selectedTag));
    return result;
  }, [posts, selectedCat, selectedTag]);

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl font-bold text-slate-900 mb-6">Explore</h1>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setSelectedCat(null)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${!selectedCat ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'}`}>All</button>
          {allCategories.map((cat) => (
            <button key={cat} onClick={() => setSelectedCat(selectedCat === cat ? null : cat)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCat === cat ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'}`}>{cat}</button>
          ))}
        </div>

        {/* Popular tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="text-xs font-medium text-slate-400 self-center mr-1">Trending:</span>
          {tags.map(([tag, count]) => (
            <button key={tag} onClick={() => setSelectedTag(selectedTag === tag ? null : tag)} className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${selectedTag === tag ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>
              #{tag} <span className="text-slate-400">({count})</span>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-slate-500">No posts match this filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => <PostCard key={post.id} post={post} />)}
          </div>
        )}
      </div>
    </div>
  );
}
