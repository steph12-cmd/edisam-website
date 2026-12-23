// What the website shows: items added in the admin panel, plus the ones in site.ts
import { getDb } from "./db";
import { galleryItems, news } from "./site";
import type { GalleryDoc, NewsDoc, SavedImage, WithId } from "./content-types";
import type { Photo } from "./images";

export async function getSavedNews(): Promise<WithId<NewsDoc>[]> {
  const snap = await getDb().collection("news").orderBy("date", "desc").limit(50).get();
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as NewsDoc) }));
}

export async function getSavedPhotos(): Promise<WithId<GalleryDoc>[]> {
  const snap = await getDb().collection("gallery").orderBy("createdAt", "desc").limit(150).get();
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as GalleryDoc) }));
}

// Cloudinary picks the best format and quality for each visitor
function toPhoto(item: SavedImage): Photo {
  return {
    src: item.imageUrl.replace("/upload/", "/upload/f_auto,q_auto/"),
    width: item.width,
    height: item.height,
  };
}

// If Firebase has a problem, the website still loads with the built-in content
export async function getNews() {
  let saved: WithId<NewsDoc>[] = [];
  try {
    saved = await getSavedNews();
  } catch (error) {
    console.error("Could not load news:", error);
  }

  const added = saved.map((n) => ({
    slug: n.id,
    category: n.category,
    date: n.date,
    title: n.title,
    excerpt: n.excerpt,
    photo: toPhoto(n),
    alt: n.title,
  }));

  return [...added, ...news].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getGallery() {
  let saved: WithId<GalleryDoc>[] = [];
  try {
    saved = await getSavedPhotos();
  } catch (error) {
    console.error("Could not load the gallery:", error);
  }

  const added = saved.map((p) => ({
    title: p.title,
    alt: p.title,
    category: p.category,
    photo: toPhoto(p),
  }));

  return [...added, ...galleryItems];
}