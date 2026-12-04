// Small bouncing dots for loading buttons
const Dots = () => (
  <span className="inline-flex gap-1">
    {[0, 1, 2].map((i) => (
      <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-white" style={{ animationDelay: `${i * 0.15}s` }} />
    ))}
  </span>
);

export default Dots;
