// Shared by the admin screens (browser) and the server
import type { GalleryCategory } from "./site";

export type SavedImage = {
  imageUrl: string;
  publicId: string;
  width: number;
  height: number;
};

export type NewsDoc = SavedImage & {
  title: string;
  category: string;
  date: string;
  excerpt: string;
};

export type GalleryDoc = SavedImage & {
  title: string;
  category: GalleryCategory;
  createdAt: number;
};

export type WithId<T> = T & { id: string };

export const newsCategories = ["Event", "Announcement", "Achievement", "Admissions"];