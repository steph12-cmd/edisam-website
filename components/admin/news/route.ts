import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin/auth";
import { deleteImage, isOurImage } from "@/lib/admin/cloudinary";
import { getDb } from "@/lib/db";
import { newsCategories, type NewsDoc } from "@/lib/content-types";

function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

// Add a news post, or update it when an id is sent
export async function POST(req: Request) {
  if (!(await isAdmin())) return fail("Please log in again.", 401);

  try {
    const body = await req.json();
    const post: NewsDoc = {
      title: String(body.title ?? "").trim().slice(0, 120),
      category: String(body.category ?? ""),
      date: String(body.date ?? ""),
      excerpt: String(body.excerpt ?? "").trim().slice(0, 600),
      imageUrl: String(body.imageUrl ?? ""),
      publicId: String(body.publicId ?? ""),
      width: Number(body.width),
      height: Number(body.height),
    };

    if (!post.title || !post.excerpt) return fail("Add a title and the story.");
    if (!newsCategories.includes(post.category)) return fail("Choose a category.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(post.date)) return fail("Choose a date.");
    if (!isOurImage(post.imageUrl, post.publicId) || !(post.width > 0 && post.height > 0)) {
      return fail("Add a picture.");
    }

    const news = getDb().collection("news");
    if (!body.id) {
      await news.add(post);
    } else {
      const ref = news.doc(String(body.id));
      const old = (await ref.get()).data() as NewsDoc | undefined;
      if (!old) return fail("That post no longer exists.", 404);
      await ref.set(post);
      if (old.publicId !== post.publicId) await deleteImage(old.publicId);
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Saving news failed:", error);
    return fail("Could not save. Please try again.", 500);
  }
}

export async function DELETE(req: Request) {
  if (!(await isAdmin())) return fail("Please log in again.", 401);

  try {
    const { id } = await req.json();
    const ref = getDb().collection("news").doc(String(id));
    const old = (await ref.get()).data() as NewsDoc | undefined;
    if (old) {
      await ref.delete();
      await deleteImage(old.publicId);
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Deleting news failed:", error);
    return fail("Could not delete. Please try again.", 500);
  }
}