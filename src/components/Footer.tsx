import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 text-xl font-serif font-bold text-white mb-3">
              <svg className="w-7 h-7 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Inkwell
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">A place where words matter. Read, write, and connect through stories that inspire.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Latest Posts</Link></li>
              <li><Link to="/explore" className="hover:text-white transition-colors">All Categories</Link></li>
              <li><Link to="/create-post" className="hover:text-white transition-colors">Start Writing</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">About</h4>
            <p className="text-sm text-slate-400 leading-relaxed">Inkwell is an open blogging community built for writers, thinkers, and storytellers. Everyone has a voice — share yours.</p>
          </div>
        </div>
        <div className="border-t border-slate-700 mt-8 pt-6 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} Inkwell. Crafted with care.
        </div>
      </div>
    </footer>
  );
}
