"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { galleryCategories } from "@/lib/site";
import type { GalleryDoc, WithId } from "@/lib/content-types";
import { send, uploadImage } from "./api";

type Photo = WithId<GalleryDoc>;

export default function GalleryManager({ photos }: { photos: Photo[] }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    const files = form.getAll("pictures") as File[];
    setBusy(true);
    let done = 0;
    try {
      // Upload one at a time so a weak network copes better
      for (const file of files) {
        setMessage(`Uploading ${done + 1} of ${files.length}...`);
        const image = await uploadImage(file);
        await send("/api/admin/gallery", "POST", {
          ...image,
          title: form.get("title"),
          category: form.get("category"),
        });
        done++;
      }
      setMessage(`${done} photo(s) added.`);
      formElement.reset();
    } catch (err) {
      setMessage(`${done} added, then it stopped: ${(err as Error).message}`);
    }
    router.refresh();
    setBusy(false);
  }

  async function remove(photo: Photo) {
    if (!confirm("Delete this photo?")) return;
    try {
      await send("/api/admin/gallery", "DELETE", { id: photo.id });
      setMessage("Deleted.");
      router.refresh();
    } catch (err) {
      setMessage((err as Error).message);
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="max-w-xl space-y-4 rounded-3xl bg-cream-100 p-6">
        <h2 className="font-display text-xl font-bold text-maroon-800">Add photos</h2>
        <select name="category" className="input" aria-label="Category">
          {galleryCategories.filter((c) => c !== "All").map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input name="title" className="input" placeholder="Short description (optional)" maxLength={100} />
        <input type="file" name="pictures" accept="image/jpeg,image/png,image/webp" multiple required className="input" aria-label="Pictures" />
        <button className="btn-primary" disabled={busy}>
          {busy ? "Uploading..." : "Upload"}
        </button>
        {message && <p role="status" className="text-sm font-semibold text-maroon-800">{message}</p>}
      </form>

      {photos.length === 0 && <p className="text-brown-600">No photos added yet.</p>}
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {photos.map((p) => (
          <li key={p.id} className="overflow-hidden rounded-2xl border border-brown-100">
            <Image src={p.imageUrl} alt={p.title} width={p.width} height={p.height} className="aspect-square w-full object-cover" />
            <div className="flex items-center justify-between gap-2 p-3">
              <p className="truncate text-xs text-brown-600">{p.category}</p>
              <button type="button" className="text-sm font-bold text-red-700" onClick={() => remove(p)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}