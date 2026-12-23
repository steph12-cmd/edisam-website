// Small helpers used by the admin screens
import type { SavedImage } from "@/lib/content-types";

export async function send(url: string, method: "POST" | "DELETE", data?: object) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
  return json;
}

// Shrink big phone photos before uploading (saves data and removes location info)
async function shrink(file: File): Promise<Blob> {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not read that picture."))), "image/jpeg", 0.85)
  );
}

export async function uploadImage(file: File): Promise<SavedImage> {
  const permission = await send("/api/admin/upload", "POST");

  const form = new FormData();
  form.append("file", await shrink(file), "photo.jpg");
  form.append("api_key", permission.apiKey);
  form.append("timestamp", permission.timestamp);
  form.append("folder", permission.folder);
  form.append("signature", permission.signature);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${permission.cloudName}/image/upload`,
    { method: "POST", body: form }
  );
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message || "Upload failed.");

  return { imageUrl: json.secure_url, publicId: json.public_id, width: json.width, height: json.height };
}