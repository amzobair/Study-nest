const AuthCard = ({ title, subtitle, children }) => (
  <div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
    <div className="relative w-full max-w-md animate-scale-in">
      {/* glowing border */}
      <div className="absolute -inset-px animate-gradient rounded-2xl bg-gradient-to-r from-violet-500/60 via-fuchsia-500/40 to-cyan-400/60 bg-[length:200%_auto] opacity-70 blur-[2px]" />
      <div className="glass relative !bg-[#0d0d24]/90 p-8">
        <h1 className="text-3xl font-bold text-white">{title}</h1>
        {subtitle && <p className="mt-1.5 text-sm text-slate-400">{subtitle}</p>}
        <div className="mt-7">{children}</div>
      </div>
    </div>
  </div>
);

export default AuthCard;
