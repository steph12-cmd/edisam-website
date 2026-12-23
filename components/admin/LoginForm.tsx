"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { send } from "./api";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await send("/api/admin/login", "POST", { email, password });
      sessionStorage.setItem("edisam-admin", "yes"); // remembers this tab only
      router.refresh();
    } catch (err) {
      setMessage((err as Error).message);
      setBusy(false);
    }
  }

  async function resetPassword() {
    if (!email) return setMessage("Type your email first.");
    try {
      await send("/api/admin/login", "POST", { email, reset: true });
      setMessage("If that email is an admin, a reset link has been sent. Check spam too.");
    } catch (err) {
      setMessage((err as Error).message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-sm space-y-4 rounded-3xl bg-cream-100 p-8">
      <h1 className="font-display text-2xl font-bold text-maroon-800">School admin</h1>
      <input
        type="email"
        className="input"
        placeholder="Email"
        aria-label="Email"
        autoComplete="username"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        className="input"
        placeholder="Password"
        aria-label="Password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {message && <p role="status" className="text-sm font-semibold text-maroon-800">{message}</p>}
      <button className="btn-primary w-full" disabled={busy}>
        {busy ? "Checking..." : "Log in"}
      </button>
      <button type="button" className="w-full text-sm font-bold text-brown-700" onClick={resetPassword}>
        Forgot password?
      </button>
    </form>
  );
}