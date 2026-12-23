// Cloudinary stores the pictures. The secret key never leaves the server.
import crypto from "node:crypto";

export const UPLOAD_FOLDER = "edisam";

function config() {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    throw new Error("Cloudinary is not configured.");
  }
  return {
    cloudName: CLOUDINARY_CLOUD_NAME,
    apiKey: CLOUDINARY_API_KEY,
    apiSecret: CLOUDINARY_API_SECRET,
  };
}

function sign(params: Record<string, string>) {
  const text = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  return crypto.createHash("sha1").update(text + config().apiSecret).digest("hex");
}

// Permission slip that lets the admin's browser upload straight to Cloudinary
export function uploadPermission() {
  const { cloudName, apiKey } = config();
  const params = { folder: UPLOAD_FOLDER, timestamp: String(Math.floor(Date.now() / 1000)) };
  return { cloudName, apiKey, ...params, signature: sign(params) };
}

export function isOurImage(url: string, publicId: string) {
  return (
    url.startsWith(`https://res.cloudinary.com/${config().cloudName}/`) &&
    publicId.startsWith(`${UPLOAD_FOLDER}/`)
  );
}

export async function deleteImage(publicId: string) {
  const { cloudName, apiKey } = config();
  const params = { public_id: publicId, timestamp: String(Math.floor(Date.now() / 1000)) };
  const body = new URLSearchParams({ ...params, api_key: apiKey, signature: sign(params) });
  // The item is already gone from the website, so a failure here is only logged
  try {
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) console.error("Cloudinary delete failed:", res.status);
  } catch (error) {
    console.error("Cloudinary delete failed:", error);
  }
}