"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { GalleryDoc, NewsDoc, WithId } from "@/lib/content-types";
import { send } from "./api";
import GalleryManager from "./GalleryManager";
import NewsManager from "./NewsManager";

type Props = { posts: WithId<NewsDoc>[]; photos: WithId<GalleryDoc>[] };

export default function AdminPanel({ posts, photos }: Props) {
  const router = useRouter();
  const [tab, setTab] = useState<"news" | "gallery">("news");

  async function logout() {
    sessionStorage.removeItem("edisam-admin");
    await send("/api/admin/login", "DELETE");
    router.refresh();
  }

  // sessionStorage is emptied when the tab is closed, so a new tab must log in again
  useEffect(() => {
    if (!sessionStorage.getItem("edisam-admin")) logout();
  }, []);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <h1 className="mr-auto font-display text-3xl font-bold text-maroon-800">School admin</h1>
        <button type="button" className={tab === "news" ? "btn-primary" : "btn-outline"} onClick={() => setTab("news")}>
          News
        </button>
        <button type="button" className={tab === "gallery" ? "btn-primary" : "btn-outline"} onClick={() => setTab("gallery")}>
          Gallery
        </button>
        <button type="button" className="text-sm font-bold text-brown-700" onClick={logout}>
          Log out
        </button>
      </div>
      {tab === "news" ? <NewsManager posts={posts} /> : <GalleryManager photos={photos} />}
    </div>
  );
}