import { useState } from 'react';
import { db, type Post, type User, type Comment } from '../services/database';

type Tab = 'posts' | 'users' | 'comments';

export default function AdminDashboard() {
  const [tab, setTab] = useState<Tab>('posts');
  const [posts, setPosts] = useState<Post[]>(() => db.getPosts().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  const [users, setUsers] = useState<User[]>(() => db.getUsers());
  const [comments, setComments] = useState<Comment[]>(() => db.getComments());
  const [message, setMessage] = useState('');

  const refreshPosts = () => setPosts(db.getPosts().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));

  const handleDeletePost = (postId: string) => {
    if (!confirm('Delete this post?')) return;
    db.savePosts(db.getPosts().filter((p) => p.id !== postId));
    db.saveComments(db.getComments().filter((c) => c.postId !== postId));
    refreshPosts();
    setMessage('Post deleted.');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDeleteComment = (commentId: string) => {
    if (!confirm('Delete this comment?')) return;
    db.saveComments(db.getComments().filter((c) => c.id !== commentId));
    setComments(db.getComments());
    setMessage('Comment deleted.');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDeleteUser = (userId: string) => {
    if (!confirm('Delete this user and all their content?')) return;
    const remainingUsers = db.getUsers().filter((u) => u.id !== userId);
    db.saveUsers(remainingUsers);
    db.savePosts(db.getPosts().filter((p) => p.authorId !== userId));
    db.saveComments(db.getComments().filter((c) => c.userId !== userId));
    setUsers(remainingUsers);
    refreshPosts();
    setComments(db.getComments());
    setMessage('User and all associated content deleted.');
    setTimeout(() => setMessage(''), 3000);
  };

  const getPostTitle = (postId: string) => db.getPostById(postId)?.title || 'Unknown Post';

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-2xl font-bold text-slate-900 mb-6">Admin Dashboard</h1>

        {message && <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">{message}</div>}

        <div className="flex gap-1 mb-6 bg-white rounded-xl p-1 border border-slate-200 w-fit">
          {(['posts', 'users', 'comments'] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all ${tab === t ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
              {t} {t === 'posts' ? `(${posts.length})` : t === 'users' ? `(${users.length})` : `(${comments.length})`}
            </button>
          ))}
        </div>

        {/* Posts Table */}
        {tab === 'posts' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Title</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Author</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Category</th>
                    <th className="text-center px-4 py-3 font-medium text-slate-600">Likes</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Date</th>
                    <th className="text-right px-4 py-3 font-medium text-slate-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium text-slate-800 max-w-[250px] truncate">{post.title}</td>
                      <td className="px-4 py-3 text-slate-500">{post.authorName}</td>
                      <td className="px-4 py-3"><span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">{post.category}</span></td>
                      <td className="px-4 py-3 text-center">{post.likes}</td>
                      <td className="px-4 py-3 text-slate-500 text-xs">{new Date(post.createdAt).toLocaleDateString()}</td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => handleDeletePost(post.id)} className="px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Table */}
        {tab === 'users' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">User</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Email</th>
                    <th className="text-center px-4 py-3 font-medium text-slate-600">Role</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Joined</th>
                    <th className="text-right px-4 py-3 font-medium text-slate-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">{u.name.charAt(0)}</div>
                          <span className="font-medium text-slate-800">{u.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-500">{u.email}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${u.role === 'admin' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>{u.role}</span>
                      </td>
                      <td className="px-4 py-3 text-slate-500 text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td className="px-4 py-3 text-right">
                        {u.role !== 'admin' && (
                          <button onClick={() => handleDeleteUser(u.id)} className="px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors">Delete</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Comments Table */}
        {tab === 'comments' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Content</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Author</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">On Post</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Date</th>
                    <th className="text-right px-4 py-3 font-medium text-slate-600">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comments.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((comment) => (
                    <tr key={comment.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-slate-700 max-w-[250px] truncate">{comment.content}</td>
                      <td className="px-4 py-3 text-slate-500">{comment.userName}</td>
                      <td className="px-4 py-3 text-slate-500 text-xs max-w-[150px] truncate">{getPostTitle(comment.postId)}</td>
                      <td className="px-4 py-3 text-slate-500 text-xs">{new Date(comment.createdAt).toLocaleDateString()}</td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => handleDeleteComment(comment.id)} className="px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
