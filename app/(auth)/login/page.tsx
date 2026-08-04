"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Login failed");
        return;
      }

      router.push("/dashboard");
    } catch {
      setStatus("error");
      setMessage("Network error — try again");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h1 className="text-xl font-bold">Welcome back</h1>

      <div className="space-y-1.5">
        <label className="text-xs text-neutral-400">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-3 text-sm outline-none focus:border-[#39ff14] transition-colors"
          placeholder="you@example.com"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs text-neutral-400">Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl bg-neutral-900 border border-neutral-800 px-4 py-3 text-sm outline-none focus:border-[#39ff14] transition-colors"
          placeholder="••••••••"
        />
      </div>

      {status === "error" && <p className="text-sm text-red-400">{message}</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-xl bg-[#39ff14] text-black font-semibold py-3 text-sm hover:brightness-95 transition disabled:opacity-50"
      >
        {status === "loading" ? "Logging in..." : "Log in"}
      </button>

      <div className="flex items-center gap-3 py-2">
        <div className="h-px flex-1 bg-neutral-800" />
        <span className="text-xs text-neutral-500">or</span>
        <div className="h-px flex-1 bg-neutral-800" />
      </div>

      <div className="space-y-2">
        <a
          href="/api/auth/google"
          className="flex items-center justify-center gap-2 w-full rounded-xl border border-neutral-800 py-3 text-sm hover:bg-neutral-900 transition"
        >
          Continue with Google
        </a>
        <a
          href="/api/auth/github"
          className="flex items-center justify-center gap-2 w-full rounded-xl border border-neutral-800 py-3 text-sm hover:bg-neutral-900 transition"
        >
          Continue with GitHub
        </a>
      </div>

      <p className="text-center text-sm text-neutral-500 pt-2">
        Don&apos;t have a page yet?{" "}
        <Link href="/signup" className="text-[#39ff14]">
          Sign up
        </Link>
      </p>
    </form>
  );
}
