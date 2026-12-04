// Animated gradient blobs + subtle grid behind every page
const Background = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] animate-blob rounded-full bg-violet-600/30 blur-[120px]" />
    <div className="absolute -right-40 top-1/4 h-[28rem] w-[28rem] animate-blob rounded-full bg-fuchsia-600/20 blur-[120px] [animation-delay:-6s]" />
    <div className="absolute -bottom-40 left-1/3 h-[30rem] w-[30rem] animate-blob rounded-full bg-cyan-500/15 blur-[120px] [animation-delay:-12s]" />
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
  </div>
);

export default Background;
