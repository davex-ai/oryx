"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function VerifyEmailInner() {
  const params = useSearchParams();
  const token = params.get("token");
  const [status, setStatus] = useState<"loading" | "done" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Missing verification token");
      return;
    }

    fetch("/api/auth/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          setStatus("error");
          setMessage(data.error || "Verification failed");
          return;
        }
        setStatus("done");
        setMessage(data.message);
      })
      .catch(() => {
        setStatus("error");
        setMessage("Network error");
      });
  }, [token]);

  return (
    <div className="text-center space-y-3">
      {status === "loading" && <p className="text-sm text-neutral-400">Verifying...</p>}
      {status === "done" && (
        <>
          <p className="text-lg font-semibold">Verified ✅</p>
          <p className="text-sm text-neutral-400">{message}</p>
          <Link href="/login" className="inline-block text-sm text-[#39ff14] underline">
            Log in
          </Link>
        </>
      )}
      {status === "error" && (
        <>
          <p className="text-lg font-semibold">Something went wrong</p>
          <p className="text-sm text-red-400">{message}</p>
        </>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<p className="text-sm text-neutral-400 text-center">Loading...</p>}>
      <VerifyEmailInner />
    </Suspense>
  );
}
