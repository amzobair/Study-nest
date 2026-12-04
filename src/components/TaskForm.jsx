import { useState } from "react";
import FormField from "./FormField";
import { validateTask } from "../utils/validate";

import { SUBJECTS } from "../utils/constants";
const emptyTask = { title: "", subject: "", dueDate: "", hours: "", priority: "Medium", notes: "" };

const TaskForm = ({ onAdd }) => {
  const [task, setTask] = useState(emptyTask);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const next = { ...task, [e.target.name]: e.target.value };
    setTask(next);
    if (submitted) setErrors(validateTask(next));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validateTask(task);
    setErrors(found);
    if (Object.keys(found).length) return;

    onAdd({
      ...task,
      title: task.title.trim(),
      notes: task.notes.trim(),
      hours: Number(task.hours),
      id: crypto.randomUUID(),
      done: false,
      createdAt: Date.now(),
    });
    setTask(emptyTask);
    setErrors({});
    setSubmitted(false);
  };

  const selectClass = (err) => `field ${err ? "field-error" : ""}`;
  const priorityChip = {
    Low: "peer-checked:border-emerald-400/60 peer-checked:bg-emerald-500/15 peer-checked:text-emerald-200",
    Medium: "peer-checked:border-amber-400/60 peer-checked:bg-amber-500/15 peer-checked:text-amber-200",
    High: "peer-checked:border-rose-400/60 peer-checked:bg-rose-500/15 peer-checked:text-rose-200",
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="glass h-fit space-y-4 p-6 lg:sticky lg:top-24">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-white"><span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm">＋</span>Add a study task</h2>

      <FormField label="Title" name="title" value={task.title} onChange={handleChange}
        error={errors.title} placeholder="e.g. Revise chapter 4" />

      <FormField label="Subject" name="subject" error={errors.subject}>
        <select id="subject" name="subject" value={task.subject} onChange={handleChange} className={selectClass(errors.subject)}>
          <option value="">Select a subject</option>
          {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </FormField>

      <div className="grid grid-cols-2 gap-3">
        <FormField label="Due date" name="dueDate" type="date" value={task.dueDate}
          onChange={handleChange} error={errors.dueDate} />
        <FormField label="Est. hours" name="hours" type="number" min="0.5" step="0.5" value={task.hours}
          onChange={handleChange} error={errors.hours} placeholder="2" />
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-slate-300">Priority</legend>
        <div className="grid grid-cols-3 gap-2">
          {["Low", "Medium", "High"].map((p) => (
            <label key={p} className="cursor-pointer">
              <input type="radio" name="priority" value={p} checked={task.priority === p} onChange={handleChange} className="peer sr-only" />
              <span className={`block rounded-xl border border-white/10 bg-white/[0.03] py-2 text-center text-sm text-slate-400 transition-all duration-300 hover:border-white/25 peer-focus-visible:ring-2 peer-focus-visible:ring-violet-400 ${priorityChip[p]}`}>
                {p}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <FormField label={`Notes (optional) — ${task.notes.length}/200`} name="notes" error={errors.notes}>
        <textarea id="notes" name="notes" rows="3" maxLength={200} value={task.notes} onChange={handleChange}
          className={selectClass(false)} placeholder="Anything to remember?" />
      </FormField>

      <button type="submit" className="btn-primary w-full">
        Add task <span aria-hidden>✦</span>
      </button>
    </form>
  );
};

export default TaskForm;
