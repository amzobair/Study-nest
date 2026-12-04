import { Link } from "react-router-dom";
import useAuth from "../context/useAuth";

const features = [
  { icon: "📝", title: "Plan tasks", text: "Add study tasks with subject, due date, priority and estimated hours.", color: "from-violet-500 to-indigo-500" },
  { icon: "📈", title: "Track progress", text: "Tick tasks off and watch your progress bar fill up in real time.", color: "from-fuchsia-500 to-pink-500" },
  { icon: "🔐", title: "Private to you", text: "Firebase Authentication keeps every study plan tied to its owner.", color: "from-cyan-500 to-sky-500" },
];

const stats = [
  { value: "3", label: "Ways to sign in" },
  { value: "100%", label: "Free forever" },
  { value: "24/7", label: "Your plan, anywhere" },
];

// A floating preview card for the hero
const PreviewCard = () => (
  <div className="relative mx-auto w-full max-w-sm animate-float">
    <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-violet-600/40 to-fuchsia-600/30 blur-2xl" />
    <div className="glass relative space-y-3 p-5">
      <div className="flex items-center justify-between">
        <p className="font-display font-semibold text-white">Today's plan</p>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-300">2 / 3 done</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div className="relative h-full w-2/3 overflow-hidden rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500">
          <span className="absolute inset-y-0 w-1/2 animate-shimmer bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        </div>
      </div>
      {[
        { t: "Calculus — limits", s: "Math", done: true },
        { t: "Lab report draft", s: "Physics", done: true },
        { t: "React hooks practice", s: "Programming", done: false },
      ].map((task, i) => (
        <div key={task.t} className="flex animate-slide-in items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3"
          style={{ animationDelay: `${0.4 + i * 0.15}s` }}>
          <span className={`grid h-5 w-5 place-items-center rounded-md text-[10px] ${task.done ? "bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white" : "border border-white/20"}`}>
            {task.done && "✓"}
          </span>
          <span className={`flex-1 text-sm ${task.done ? "text-slate-500 line-through" : "text-slate-200"}`}>{task.t}</span>
          <span className="rounded-full bg-violet-500/15 px-2 py-0.5 text-[10px] text-violet-300">{task.s}</span>
        </div>
      ))}
    </div>
  </div>
);

const Home = () => {
  const { user } = useAuth();
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:pt-20">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-400" />
            </span>
            Smart study planner for students
          </span>
          <h1 className="mt-6 animate-fade-up text-5xl font-bold leading-[1.05] tracking-tight text-white [animation-delay:0.1s] sm:text-6xl">
            Your study plan,
            <br />
            <span className="text-gradient">beautifully organized.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg animate-fade-up text-lg text-slate-400 [animation-delay:0.2s] lg:mx-0">
            StudyNest helps you plan sessions, beat deadlines and see your progress at a glance — all in one calm, focused space.
          </p>
          <div className="mt-9 flex animate-fade-up flex-wrap justify-center gap-3 [animation-delay:0.3s] lg:justify-start">
            <Link to={user ? "/dashboard" : "/register"} className="btn-primary px-7 py-3 text-base">
              {user ? "Open my dashboard" : "Get started — it's free"} <span aria-hidden>→</span>
            </Link>
            {!user && <Link to="/login" className="btn-ghost px-6 py-3 text-base">I have an account</Link>}
          </div>
          <div className="mt-12 grid max-w-md animate-fade-up grid-cols-3 gap-4 [animation-delay:0.4s] max-lg:mx-auto">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-bold text-white">{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="animate-scale-in [animation-delay:0.3s]">
          <PreviewCard />
        </div>
      </div>

      <div className="mt-28 grid gap-6 sm:grid-cols-3">
        {features.map((f, i) => (
          <div key={f.title} className="glass glass-hover group animate-fade-up p-7" style={{ animationDelay: `${0.5 + i * 0.12}s` }}>
            <div className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${f.color} text-2xl shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6`}>
              {f.icon}
            </div>
            <h3 className="mt-5 text-lg font-semibold text-white">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Home;
