import { useState } from "react";

function PostForm({ onAddPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title || !content) return;

    await onAddPost({ title, content, image });

    setTitle("");
    setContent("");
    setImage(null);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 space-y-4 rounded-[28px] border border-emerald-400/20 bg-black/70 p-6 shadow-[0_0_70px_rgba(16,185,129,0.12)] backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-white">Create a Post</h2>
        <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
          New Story
        </span>
      </div>

      <input
        type="text"
        value={title}
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-2xl border border-emerald-400/20 bg-[#07110c] p-3 text-white placeholder-slate-400 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30"
      />

      <textarea
        value={content}
        placeholder="Tell your story..."
        onChange={(e) => setContent(e.target.value)}
        className="h-32 w-full rounded-2xl border border-emerald-400/20 bg-[#07110c] p-3 text-white placeholder-slate-400 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30"
      />

      <div className="space-y-2">
        <label className="font-medium text-slate-300">Upload Image</label>

        <label className="flex h-28 w-full cursor-pointer items-center justify-center rounded-2xl border border-dashed border-emerald-400/20 bg-[#07110c] transition hover:border-emerald-400">
          <input type="file" className="hidden" onChange={(e) => setImage(e.target.files[0])} />

          <div className="text-center">
            <p className="font-medium text-slate-200">Choose an image</p>
            <p className="mt-1 text-sm text-slate-500">PNG, JPG, JPEG</p>
          </div>
        </label>

        {image && <p className="text-sm text-emerald-400">Selected: {image.name}</p>}
      </div>

      <button className="rounded-2xl bg-gradient-to-r from-emerald-500 to-lime-500 px-5 py-3 font-semibold text-black transition hover:opacity-90">
        Publish Post
      </button>
    </form>
  );
}

export default PostForm;