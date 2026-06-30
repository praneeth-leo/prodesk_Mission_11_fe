import PostCard from "./PostCard";

function PostList({ posts, onDelete }) {
  if (posts.length === 0) {
    return (
      <div className="mt-10 rounded-[28px] border border-emerald-400/20 bg-black/60 px-8 py-10 text-center shadow-[0_0_60px_rgba(16,185,129,0.08)] backdrop-blur-xl">
        <h3 className="text-2xl font-semibold text-white">No posts yet</h3>
        <p className="mt-2 text-slate-400">Create your first luxurious post to begin the story.</p>
      </div>
    );
  }

  return (
    <>
      {posts.map((post) => (
        <PostCard key={post._id} post={post} onDelete={onDelete} />
      ))}
    </>
  );
}

export default PostList;