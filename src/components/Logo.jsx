import { Link } from "react-router-dom";

const Logo = () => (
  <Link to="/" className="group flex items-center gap-2">
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-lg shadow-lg shadow-violet-600/40 transition-transform duration-500 group-hover:rotate-[360deg]">
      📚
    </span>
    <span className="font-display text-xl font-bold tracking-tight text-white">
      Study<span className="text-gradient">Nest</span>
    </span>
  </Link>
);

export default Logo;
