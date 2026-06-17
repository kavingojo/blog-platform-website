import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { db, type User, type Post } from '../services/database';
import { useAuth } from '../contexts/AuthContext';
import PostCard from '../components/PostCard';

export default function Profile() {
  const { id } = useParams<{ id: string }>();
  const { user: currentUser, updateProfile } = useAuth();
  const [profileUser, setProfileUser] = useState<User | undefined>(() => (id ? db.getUserById(id) : undefined));
  const [userPosts, setUserPosts] = useState<Post[]>(() => (id ? db.getPostsByAuthor(id) : []));
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState('');

  const isOwnProfile = currentUser?.id === id;

  useEffect(() => {
    if (id) {
      setProfileUser(db.getUserById(id));
      setUserPosts(db.getPostsByAuthor(id));
    }
  }, [id]);

  if (!profileUser) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-700">User not found</h2>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    updateProfile({ bio, avatar });
    setProfileUser((prev) => (prev ? { ...prev, bio, avatar } : prev));
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile header */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            {profileUser.avatar ? (
              <img src={profileUser.avatar} alt="" className="w-20 h-20 rounded-full object-cover" />
            ) : (
              <div className="w-20 h-20 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-3xl font-bold flex-shrink-0">
                {profileUser.name.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="text-center sm:text-left flex-1">
              <h1 className="font-serif text-2xl font-bold text-slate-900">{profileUser.name}</h1>
              <p className="text-sm text-slate-500">{profileUser.email}</p>
              {profileUser.bio && !editing && <p className="text-slate-600 mt-2">{profileUser.bio}</p>}
              {editing ? (
                <div className="mt-3 space-y-2">
                  <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Write a short bio..." rows={2} className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
                  <input value={avatar} onChange={(e) => setAvatar(e.target.value)} placeholder="Avatar URL" className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <div className="flex gap-2">
                    <button onClick={handleSave} className="px-4 py-1.5 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors">Save</button>
                    <button onClick={() => setEditing(false)} className="px-4 py-1.5 border border-slate-200 text-slate-600 text-sm rounded-lg hover:bg-slate-50 transition-colors">Cancel</button>
                  </div>
                </div>
              ) : (
                isOwnProfile && (
                  <button
                    onClick={() => { setBio(profileUser.bio || ''); setAvatar(profileUser.avatar || ''); setEditing(true); }}
                    className="mt-2 text-sm text-indigo-600 hover:underline"
                  >
                    Edit Profile
                  </button>
                )
              )}
              <p className="text-xs text-slate-400 mt-2">Joined {new Date(profileUser.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</p>
            </div>
          </div>
        </div>

        {/* User's posts */}
        <h2 className="font-serif text-xl font-bold text-slate-900 mb-4">
          {isOwnProfile ? 'Your Posts' : `Posts by ${profileUser.name}`} ({userPosts.length})
        </h2>

        {userPosts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <p className="text-slate-500 mb-3">No posts yet.</p>
            {isOwnProfile && <Link to="/create-post" className="text-indigo-600 hover:underline font-medium">Write your first post</Link>}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {userPosts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
