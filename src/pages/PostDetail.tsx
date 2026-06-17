import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { db, type Post, type Comment } from '../services/database';
import { useAuth } from '../contexts/AuthContext';

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [post, setPost] = useState<Post | undefined>(() => (id ? db.getPostById(id) : undefined));
  const [comments, setComments] = useState<Comment[]>(() => (id ? db.getCommentsByPost(id) : []));
  const [liked, setLiked] = useState(() => (user && id ? db.hasLiked(user.id, id) : false));
  const [likeCount, setLikeCount] = useState(post?.likes || 0);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      setPost(db.getPostById(id));
      setComments(db.getCommentsByPost(id));
    }
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-700 mb-2">Post Not Found</h2>
          <Link to="/" className="text-indigo-600 hover:underline font-medium">Back to Home</Link>
        </div>
      </div>
    );
  }

  const handleLike = () => {
    if (!user) return;
    const nowLiked = db.toggleLike(user.id, post.id);
    setLiked(nowLiked);
    setLikeCount((p) => (nowLiked ? p + 1 : Math.max(0, p - 1)));
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !commentText.trim()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 300));
    const newComment: Comment = {
      id: 'comment-' + Date.now(),
      postId: post.id,
      userId: user.id,
      userName: user.name,
      content: commentText.trim(),
      createdAt: new Date().toISOString(),
    };
    const all = db.getComments();
    all.push(newComment);
    db.saveComments(all);
    setComments((prev) => [...prev, newComment]);
    setCommentText('');
    setSubmitting(false);
  };

  const handleDeleteComment = (commentId: string) => {
    if (!confirm('Delete this comment?')) return;
    const all = db.getComments().filter((c) => c.id !== commentId);
    db.saveComments(all);
    setComments((prev) => prev.filter((c) => c.id !== commentId));
  };

  const handleDeletePost = () => {
    if (!confirm('Delete this post permanently?')) return;
    const posts = db.getPosts().filter((p) => p.id !== post.id);
    db.savePosts(posts);
    const allComments = db.getComments().filter((c) => c.postId !== post.id);
    db.saveComments(allComments);
    navigate('/');
  };

  const isAuthor = user?.id === post.authorId;
  const isAdmin = user?.role === 'admin';
  const formattedDate = new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const readTime = Math.max(1, Math.ceil(post.content.split(/\s+/).length / 200));

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header area */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <span className="inline-block bg-indigo-50 text-indigo-600 text-xs font-medium px-3 py-1 rounded-full mb-4">{post.category}</span>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6">{post.title}</h1>
          <div className="flex items-center gap-4 flex-wrap">
            <Link to={`/profile/${post.authorId}`} className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-lg font-bold">
                {post.authorName.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-medium text-slate-800">{post.authorName}</p>
                <p className="text-sm text-slate-500">{formattedDate} · {readTime} min read</p>
              </div>
            </Link>
            <div className="flex items-center gap-2 ml-auto">
              <button onClick={handleLike} className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${liked ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                <svg className="w-4 h-4" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                {likeCount}
              </button>
              <span className="flex items-center gap-1 text-sm text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                {comments.length}
              </span>
            </div>
          </div>
          {(isAuthor || isAdmin) && (
            <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100">
              {isAuthor && <Link to={`/edit-post/${post.id}`} className="text-sm text-indigo-600 hover:underline">Edit Post</Link>}
              {(isAuthor || isAdmin) && <button onClick={handleDeletePost} className="text-sm text-red-600 hover:underline">Delete Post</button>}
            </div>
          )}
        </div>
      </div>

      {/* Cover Image */}
      {post.coverImage && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-8">
          <img src={post.coverImage} alt="" className="w-full rounded-2xl shadow-lg object-cover max-h-[400px]" />
        </div>
      )}

      {/* Content (rendered as markdown-ish) */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <article className="prose prose-slate max-w-none">
          {post.content.split('\n\n').map((block, idx) => {
            if (block.startsWith('## ')) return <h2 key={idx} className="font-serif text-2xl font-bold text-slate-900 mt-10 mb-4">{block.slice(3)}</h2>;
            if (block.startsWith('### ')) return <h3 key={idx} className="font-serif text-xl font-semibold text-slate-800 mt-8 mb-3">{block.slice(4)}</h3>;
            if (block.startsWith('> ')) return <blockquote key={idx} className="border-l-4 border-indigo-400 pl-4 py-1 my-6 text-slate-600 italic bg-indigo-50/50 rounded-r-lg">{block.slice(2)}</blockquote>;
            if (block.startsWith('- ')) {
              return <ul key={idx} className="list-disc pl-6 my-4 space-y-2 text-slate-700">{block.split('\n').filter(l => l.startsWith('- ')).map((li, i) => <li key={i}>{li.slice(2)}</li>)}</ul>;
            }
            if (/^\d\. /.test(block)) {
              return <ol key={idx} className="list-decimal pl-6 my-4 space-y-2 text-slate-700">{block.split('\n').filter(l => /^\d\. /.test(l)).map((li, i) => <li key={i}>{li.replace(/^\d\. /, '')}</li>)}</ol>;
            }
            if (block.startsWith('```')) {
              const code = block.replace(/^```(\w+)?\n?/, '').replace(/```$/, '').trim();
              return <pre key={idx} className="bg-slate-900 text-slate-100 p-4 rounded-xl my-4 overflow-x-auto text-sm"><code>{code}</code></pre>;
            }
            return <p key={idx} className="text-lg leading-relaxed text-slate-700 my-5">{block}</p>;
          })}
        </article>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-10 pt-6 border-t border-slate-200">
          {post.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-sm rounded-full">#{tag}</span>
          ))}
        </div>

        {/* Comments Section */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <h2 className="font-serif text-2xl font-bold text-slate-900 mb-6">Comments ({comments.length})</h2>

          {isAuthenticated && (
            <form onSubmit={handleComment} className="mb-8">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {user?.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Share your thoughts..."
                    rows={3}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  />
                  <div className="flex justify-end mt-2">
                    <button type="submit" disabled={!commentText.trim() || submitting} className="px-5 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors">
                      {submitting ? 'Posting...' : 'Post Comment'}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}

          {!isAuthenticated && (
            <div className="mb-8 p-4 bg-slate-100 rounded-xl text-center text-sm text-slate-500">
              <Link to="/login" className="text-indigo-600 hover:underline font-medium">Sign in</Link> to leave a comment.
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-5">
            {comments.length === 0 ? (
              <p className="text-slate-400 text-center py-8">No comments yet. Be the first to share your thoughts!</p>
            ) : (
              comments.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((comment) => {
                return (
                  <div key={comment.id} className="flex gap-3">
                    <Link to={`/profile/${comment.userId}`} className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {comment.userName.charAt(0).toUpperCase()}
                    </Link>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Link to={`/profile/${comment.userId}`} className="font-medium text-sm text-slate-800 hover:text-indigo-600">{comment.userName}</Link>
                        <span className="text-xs text-slate-400">{new Date(comment.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{comment.content}</p>
                      {(user?.id === comment.userId || isAdmin) && (
                        <button onClick={() => handleDeleteComment(comment.id)} className="text-xs text-slate-400 hover:text-red-600 mt-1">Delete</button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
