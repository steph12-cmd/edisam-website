// Firebase: Firestore stores the news and gallery details, Auth handles admin logins.
// Only the server talks to Firebase with this key, so the database stays locked to the public.
import { readFileSync } from "node:fs";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

function getApp() {
  if (getApps().length) return getApps()[0];

  const keyFile = process.env.FIREBASE_KEY_FILE;
  if (!keyFile) throw new Error("FIREBASE_KEY_FILE is not set.");

  const key = JSON.parse(readFileSync(/* turbopackIgnore: true */ keyFile, "utf8"));
  return initializeApp({ credential: cert(key) });
}

export function getAdminAuth() {
  return getAuth(getApp());
}

// Kept on globalThis so a code reload doesn't set Firestore up twice
const store = globalThis as unknown as { edisamDb?: Firestore };

export function getDb() {
  if (!store.edisamDb) {
    const db = getFirestore(getApp());
    db.settings({ preferRest: true }); // lighter on shared hosting
    store.edisamDb = db;
  }
  return store.edisamDb;
}