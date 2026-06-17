import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { db, type Post } from '../services/database';
import { useAuth } from '../contexts/AuthContext';
import PostCard from '../components/PostCard';

const categories = ['All', 'Technology', 'Travel', 'Lifestyle'];

export default function Home() {
  const [posts] = useState<Post[]>(() => db.getPosts().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  const { isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let result = [...posts];
    if (selectedCategory !== 'All') result = result.filter((p) => p.category === selectedCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));
    }
    return result;
  }, [posts, selectedCategory, search]);

  const featuredPost = posts[0];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero / Featured */}
      {featuredPost && (
        <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <Link to={`/post/${featuredPost.id}`} className="grid md:grid-cols-2 gap-8 items-center group">
              <div>
                <span className="inline-block bg-indigo-500/20 text-indigo-300 text-xs font-medium px-3 py-1 rounded-full mb-4">
                  {featuredPost.category}
                </span>
                <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 group-hover:text-indigo-300 transition-colors">
                  {featuredPost.title}
                </h1>
                <p className="text-slate-400 text-lg leading-relaxed mb-6">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-lg font-bold">
                    {featuredPost.authorName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{featuredPost.authorName}</p>
                    <p className="text-sm text-slate-400">{new Date(featuredPost.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} · {Math.ceil(featuredPost.content.split(/\s+/).length / 200)} min read</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-slate-800">
                {featuredPost.coverImage ? (
                  <img src={featuredPost.coverImage} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-600">
                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  </div>
                )}
              </div>
            </Link>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex gap-3 w-full sm:w-auto items-center">
            <div className="relative flex-1 sm:w-64">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text" placeholder="Search posts..." value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            {isAuthenticated && (
              <Link to="/create-post" className="flex items-center gap-1 px-4 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m-7-7h14" /></svg>
                Write
              </Link>
            )}
          </div>
        </div>

        {/* Posts Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <h3 className="text-lg font-medium text-slate-500">No posts found</h3>
            <p className="text-sm text-slate-400 mt-1">Try a different search or category.</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-slate-500 mb-4">{filtered.length} post{filtered.length !== 1 ? 's' : ''}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
