import { useEffect, useMemo, useState } from "react";
import useAuth from "../context/useAuth";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import { SUBJECTS } from "../utils/constants";

// Each user's tasks are stored under their Firebase uid
const storageKey = (uid) => `studynest-tasks-${uid}`;

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem(storageKey(user.uid)) || "[]"));
  const [filter, setFilter] = useState("all");
  const [subject, setSubject] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem(storageKey(user.uid), JSON.stringify(tasks));
  }, [tasks, user.uid]);

  const addTask = (task) => setTasks((prev) => [task, ...prev]);
  const toggleTask = (id) => setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const visible = useMemo(
    () =>
      tasks
        .filter((t) => (filter === "all" ? true : filter === "done" ? t.done : !t.done))
        .filter((t) => (subject ? t.subject === subject : true))
        .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
    [tasks, filter, subject, search]
  );

  const doneCount = tasks.filter((t) => t.done).length;
  const percent = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;
  const hoursLeft = tasks.filter((t) => !t.done).reduce((sum, t) => sum + t.hours, 0);
  const name = user.displayName || user.email.split("@")[0];

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-violet-300">{greeting()} 👋</p>
          <h1 className="mt-1 text-4xl font-bold text-white">
            Hi, <span className="text-gradient">{name}</span>
          </h1>
          <p className="mt-1 text-slate-400">Here is your study plan. Let's make today count.</p>
        </div>
        <ProgressRing percent={percent} />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Stat icon="📚" label="Total tasks" value={tasks.length} color="from-violet-500 to-indigo-500" delay={0} />
        <Stat icon="✅" label="Completed" value={doneCount} color="from-emerald-400 to-teal-500" delay={0.08} />
        <Stat icon="⏱" label="Hours left" value={hoursLeft} color="from-fuchsia-500 to-pink-500" delay={0.16} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[360px_1fr]">
        <TaskForm onAdd={addTask} />

        <div>
          <div className="glass flex flex-wrap gap-2 p-2">
            <div className="relative min-w-44 flex-1">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">⌕</span>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tasks..."
                className="field !border-transparent !bg-transparent pl-9" />
            </div>
            <select value={subject} onChange={(e) => setSubject(e.target.value)} className="field !w-auto">
              <option value="">All subjects</option>
              {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <div className="flex rounded-xl bg-white/[0.04] p-1 text-sm">
              {["all", "pending", "done"].map((f) => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`rounded-lg px-3.5 py-1.5 capitalize transition-all duration-300 ${
                    filter === f ? "bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-lg shadow-violet-600/30" : "text-slate-400 hover:text-white"
                  }`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          {visible.length ? (
            <ul className="mt-4 space-y-3">
              {visible.map((t, i) => <TaskItem key={t.id} task={t} index={i} onToggle={toggleTask} onDelete={deleteTask} />)}
            </ul>
          ) : (
            <div className="glass mt-4 flex animate-scale-in flex-col items-center px-6 py-16 text-center">
              <span className="animate-float text-5xl">{tasks.length ? "🔍" : "🪺"}</span>
              <p className="mt-4 font-display text-lg font-semibold text-white">
                {tasks.length ? "No tasks match your filters" : "Your nest is empty"}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                {tasks.length ? "Try a different search or filter." : "Add your first study task to get started."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const Stat = ({ icon, label, value, color, delay }) => (
  <div className="glass glass-hover group relative animate-fade-up overflow-hidden p-5" style={{ animationDelay: `${delay}s` }}>
    <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${color} opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40`} />
    <div className="flex items-center gap-4">
      <span className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${color} text-xl shadow-lg`}>{icon}</span>
      <div>
        <p className="text-sm text-slate-400">{label}</p>
        <p key={value} className="animate-scale-in font-display text-3xl font-bold text-white">{value}</p>
      </div>
    </div>
  </div>
);

const ProgressRing = ({ percent }) => {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="glass flex items-center gap-4 px-5 py-3">
      <svg width="84" height="84" viewBox="0 0 84 84" className="-rotate-90">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
        <circle cx="42" cy="42" r={r} fill="none" stroke="url(#ring)" strokeWidth="8" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (percent / 100) * c}
          style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.22,1,0.36,1)" }} />
      </svg>
      <div>
        <p className="font-display text-3xl font-bold text-white">{percent}%</p>
        <p className="text-xs text-slate-400">overall progress</p>
      </div>
    </div>
  );
};

export default Dashboard;
