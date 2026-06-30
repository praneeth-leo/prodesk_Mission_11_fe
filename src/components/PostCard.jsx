function PostCard({ post, onDelete }) {
  return (
    <div className="mb-8 overflow-hidden rounded-[28px] border border-emerald-400/20 bg-black/70 shadow-[0_0_70px_rgba(16,185,129,0.1)] backdrop-blur-xl">
      {post.imageUrl && (
        <div className="relative">
          <img src={post.imageUrl} alt={post.title} className="h-72 w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>
      )}

      <div className="p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
            Featured
          </span>
          <span className="text-sm text-slate-400">Premium Story</span>
        </div>

        <h2 className="mb-3 text-2xl font-semibold text-white">{post.title}</h2>
        <p className="leading-7 text-slate-300">{post.content}</p>

        <button
          onClick={() => onDelete(post._id)}
          className="mt-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 font-medium text-rose-300 transition hover:bg-rose-500/20"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default PostCard;