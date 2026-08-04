import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-sm">
        <h1 className="text-3xl font-black tracking-tight">
          Ory<span className="text-[#39ff14]">x</span>
        </h1>
        <p className="text-neutral-400 text-sm">
          One page for all your links. Free, no tiers, your data.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/signup"
            className="rounded-xl bg-[#39ff14] text-black font-semibold px-5 py-3 text-sm"
          >
            Get started
          </Link>
          <Link
            href="/login"
            className="rounded-xl border border-neutral-800 px-5 py-3 text-sm"
          >
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}
