"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { newsCategories, type NewsDoc, type WithId } from "@/lib/content-types";
import { send, uploadImage } from "./api";

type Post = WithId<NewsDoc>;

export default function NewsManager({ posts }: { posts: Post[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<Post | null>(null);
  const [formKey, setFormKey] = useState(0); // changing this empties the form
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function reset(post: Post | null) {
    setEditing(post);
    setFormKey((k) => k + 1);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const file = form.get("picture") as File;
    setBusy(true);
    setMessage("Saving...");
    try {
      // When editing without a new picture, keep the old one
      const image = file.size > 0 ? await uploadImage(file) : editing;
      if (!image) throw new Error("Add a picture.");

      await send("/api/admin/news", "POST", {
        id: editing?.id,
        title: form.get("title"),
        category: form.get("category"),
        date: form.get("date"),
        excerpt: form.get("excerpt"),
        imageUrl: image.imageUrl,
        publicId: image.publicId,
        width: image.width,
        height: image.height,
      });
      setMessage("Saved. It is now on the website.");
      reset(null);
      router.refresh();
    } catch (err) {
      setMessage((err as Error).message);
    }
    setBusy(false);
  }

  async function remove(post: Post) {
    if (!confirm(`Delete "${post.title}"?`)) return;
    try {
      await send("/api/admin/news", "DELETE", { id: post.id });
      setMessage("Deleted.");
      if (editing?.id === post.id) reset(null);
      router.refresh();
    } catch (err) {
      setMessage((err as Error).message);
    }
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <form key={formKey} onSubmit={handleSubmit} className="space-y-4 rounded-3xl bg-cream-100 p-6">
        <h2 className="font-display text-xl font-bold text-maroon-800">
          {editing ? "Edit news" : "Add news"}
        </h2>
        <input name="title" className="input" placeholder="Title" defaultValue={editing?.title} maxLength={120} required />
        <div className="grid grid-cols-2 gap-4">
          <select name="category" className="input" aria-label="Category" defaultValue={editing?.category}>
            {newsCategories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <input type="date" name="date" className="input" aria-label="Date" defaultValue={editing?.date} required />
        </div>
        <textarea name="excerpt" className="input" rows={5} placeholder="The story" defaultValue={editing?.excerpt} maxLength={600} required />
        <label className="block text-sm font-semibold text-brown-700">
          {editing ? "New picture (leave empty to keep the old one)" : "Picture"}
          <input type="file" name="picture" accept="image/jpeg,image/png,image/webp" className="input mt-2" required={!editing} />
        </label>
        <div className="flex gap-3">
          <button className="btn-primary" disabled={busy}>
            {busy ? "Saving..." : editing ? "Save changes" : "Publish"}
          </button>
          {editing && (
            <button type="button" className="btn-outline" onClick={() => reset(null)}>
              Cancel
            </button>
          )}
        </div>
        {message && <p role="status" className="text-sm font-semibold text-maroon-800">{message}</p>}
      </form>

      <ul className="space-y-3">
        {posts.length === 0 && <li className="text-brown-600">No news added yet.</li>}
        {posts.map((p) => (
          <li key={p.id} className="flex items-center gap-4 rounded-2xl border border-brown-100 p-3">
            <Image src={p.imageUrl} alt="" width={p.width} height={p.height} className="h-16 w-16 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-maroon-800">{p.title}</p>
              <p className="text-xs text-brown-500">{p.category} · {p.date}</p>
            </div>
            <button type="button" className="text-sm font-bold text-brown-700" onClick={() => reset(p)}>Edit</button>
            <button type="button" className="text-sm font-bold text-red-700" onClick={() => remove(p)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}