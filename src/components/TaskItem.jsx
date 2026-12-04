const priorityStyle = {
  High: "bg-rose-500/15 text-rose-300 ring-rose-400/30",
  Medium: "bg-amber-500/15 text-amber-300 ring-amber-400/30",
  Low: "bg-emerald-500/15 text-emerald-300 ring-emerald-400/30",
};
const priorityBar = { High: "from-rose-500 to-pink-500", Medium: "from-amber-400 to-orange-500", Low: "from-emerald-400 to-teal-500" };

const TaskItem = ({ task, index, onToggle, onDelete }) => {
  const due = new Date(task.dueDate + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const overdue = !task.done && due < today;

  return (
    <li
      className={`glass glass-hover group relative flex animate-slide-in items-start gap-4 overflow-hidden !rounded-xl p-4 ${task.done ? "opacity-60" : ""}`}
      style={{ animationDelay: `${Math.min(index, 8) * 0.05}s` }}
    >
      <span className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${priorityBar[task.priority]}`} />
      <button
        onClick={() => onToggle(task.id)}
        aria-label={`Mark ${task.title} ${task.done ? "not done" : "done"}`}
        className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg border text-xs text-white transition-all duration-300 ${
          task.done
            ? "scale-100 border-transparent bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-600/40"
            : "border-white/25 hover:scale-110 hover:border-violet-400"
        }`}
      >
        <span className={`transition-transform duration-300 ${task.done ? "scale-100" : "scale-0"}`}>✓</span>
      </button>
      <div className="min-w-0 flex-1">
        <p className={`font-medium transition-colors ${task.done ? "text-slate-500 line-through" : "text-white"}`}>{task.title}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 text-violet-200 ring-1 ring-violet-400/30">{task.subject}</span>
          <span className={`rounded-full px-2.5 py-0.5 ring-1 ${priorityStyle[task.priority]}`}>{task.priority}</span>
          <span className={overdue ? "font-medium text-rose-300" : "text-slate-400"}>
            {overdue ? "⚠ Overdue · " : "📅 "}{due.toLocaleDateString()}
          </span>
          <span className="text-slate-400">⏱ {task.hours}h</span>
        </div>
        {task.notes && <p className="mt-2 text-sm text-slate-400">{task.notes}</p>}
      </div>
      <button
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
        className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 opacity-0 transition-all duration-300 hover:bg-rose-500/15 hover:text-rose-300 group-hover:opacity-100 focus:opacity-100"
      >
        ✕
      </button>
    </li>
  );
};

export default TaskItem;
