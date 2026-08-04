export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="text-2xl font-black tracking-tight">
            Ory<span className="text-[#39ff14]">x</span>
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
