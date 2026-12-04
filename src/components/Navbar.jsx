import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";
import Logo from "./Logo";

const linkClass = ({ isActive }) =>
  `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
    isActive ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
  }`;

const Navbar = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    await logOut();
    navigate("/login");
  };

  const initial = (user?.displayName || user?.email || "?").charAt(0).toUpperCase();

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-500 ${
        scrolled ? "border-b border-white/10 bg-[#07071a]/70 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Logo />
        <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1 backdrop-blur">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          {user && <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>}
          {user && <NavLink to="/profile" className={linkClass}>Profile</NavLink>}
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/profile" className="hidden items-center gap-2 sm:flex">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" className="h-8 w-8 rounded-full object-cover ring-2 ring-violet-500/50" />
                ) : (
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold text-white ring-2 ring-violet-500/30">
                    {initial}
                  </span>
                )}
                <span className="max-w-32 truncate text-sm text-slate-300">{user.displayName || user.email}</span>
              </Link>
              <button onClick={handleLogout} className="btn-ghost">Log out</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>Log in</NavLink>
              <Link to="/register" className="btn-primary !px-4 !py-2 text-sm">Sign up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
