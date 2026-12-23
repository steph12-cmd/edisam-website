import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { deleteImage, isOurImage } from "@/lib/admin/cloudinary";
import { getDb } from "@/lib/db";
import { galleryCategories, type GalleryCategory } from "@/lib/site";
import type { GalleryDoc } from "@/lib/content-types";

function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return fail("Please log in again.", 401);

  try {
    const body = await req.json();
    const category = String(body.category ?? "") as GalleryCategory;
    const photo: GalleryDoc = {
      title: String(body.title ?? "").trim().slice(0, 100) || `${category} at Edisam`,
      category,
      imageUrl: String(body.imageUrl ?? ""),
      publicId: String(body.publicId ?? ""),
      width: Number(body.width),
      height: Number(body.height),
      createdAt: Date.now(),
    };

    if (!galleryCategories.includes(category) || (category as string) === "All") {
      return fail("Choose a category.");
    }
    if (!isOurImage(photo.imageUrl, photo.publicId) || !(photo.width > 0 && photo.height > 0)) {
      return fail("Add a picture.");
    }

    await getDb().collection("gallery").add(photo);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Saving photo failed:", error);
    return fail("Could not save. Please try again.", 500);
  }
}

export async function DELETE(req: Request) {
  if (!(await isAdmin())) return fail("Please log in again.", 401);

  try {
    const { id } = await req.json();
    const ref = getDb().collection("gallery").doc(String(id));
    const old = (await ref.get()).data() as GalleryDoc | undefined;
    if (old) {
      await ref.delete();
      await deleteImage(old.publicId);
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Deleting photo failed:", error);
    return fail("Could not delete. Please try again.", 500);
  }
}