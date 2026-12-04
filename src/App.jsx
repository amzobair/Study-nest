import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Background from "./components/Background";

const App = () => {
  const location = useLocation();
  return (
    <div className="relative flex min-h-screen flex-col">
      <Background />
      <Navbar />
      {/* key makes every page fade in on route change */}
      <main key={location.pathname} className="flex-1 animate-fade-up">
        <Outlet />
      </main>
      <footer className="border-t border-white/5 py-6 text-center text-xs text-slate-500">
        Crafted with <span className="text-fuchsia-400">♥</span> · StudyNest · React + Vite + Tailwind + Firebase Auth
      </footer>
    </div>
  );
};

export default App;
