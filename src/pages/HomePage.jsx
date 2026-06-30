import { useEffect, useState } from "react";
import PostList from "../components/PostList";
import PostForm from "../components/PostForm";
import { getPosts, createPost, deletePost } from "../api/postApi";

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async function fetchPosts() {
      try {
        setLoading(true);
        const data = await getPosts();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  async function handleAddPost(post) {
    try {
      const newPost = await createPost(post);
      setPosts((prev) => [newPost, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((post) => post._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="rounded-3xl border border-emerald-500/20 bg-black/60 px-8 py-6 shadow-[0_0_80px_rgba(16,185,129,0.16)] backdrop-blur-xl">
          <h1 className="text-3xl font-semibold text-emerald-300">Loading your elegant feed...</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 text-center">
        <div className="rounded-3xl border border-red-500/20 bg-black/70 px-8 py-6 text-red-300 shadow-[0_0_80px_rgba(248,113,113,0.15)]">
          <h1 className="text-2xl font-semibold">{error}</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
      <div className="relative mb-8 overflow-hidden rounded-[32px] border border-emerald-400/20 bg-black/60 px-8 py-10 shadow-[0_0_100px_rgba(16,185,129,0.16)] backdrop-blur-xl sm:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(52,211,153,0.25),transparent_35%)]" />
        <div className="relative">
          <div className="mb-4 inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium uppercase tracking-[0.35em] text-emerald-300">
            Premium Social Studio
          </div>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Showcase your stories in <span className="text-emerald-400">elegant</span> style.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            A refined green-and-black experience designed to feel luxurious, modern, and unforgettable.
          </p>
        </div>
      </div>

      <PostForm onAddPost={handleAddPost} />
      <PostList posts={posts} onDelete={handleDelete} />
    </div>
  );
}

export default HomePage;