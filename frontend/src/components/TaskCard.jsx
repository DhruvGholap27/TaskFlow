
import { Pencil, Trash2, CalendarDays } from "lucide-react";

function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const priorityColors = {
    Low: "bg-green-500/10 text-green-400",
    Medium: "bg-yellow-500/10 text-yellow-400",
    High: "bg-red-500/10 text-red-400",
  };

  const statusColors = {
    Pending: "bg-slate-700 text-slate-300",
    "In Progress": "bg-blue-500/10 text-blue-400",
    Completed: "bg-green-500/10 text-green-400",
  };
  const isOverdue =
  new Date(task.deadline) < new Date() &&
  task.status !== "Completed";

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-slate-600">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="break-words text-lg font-semibold text-white">
            {task.title}
          </h3>

          <p className="mt-2 whitespace-pre-wrap break-words text-sm text-slate-400">
            {task.description || "No description provided."}
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            className="rounded-lg p-2 text-blue-400 hover:bg-blue-500/10"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={() => onDelete(task._id)}
            aria-label="Delete task"
            className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${priorityColors[task.priority]}`}>
          {task.priority} Priority
        </span>

        <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[task.status]}`}>
          {task.status}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
        <div className="flex flex-wrap items-center gap-2">
  <p className="flex items-center gap-2 text-xs text-slate-400">
    <CalendarDays size={15} />
    {new Date(task.deadline).toLocaleDateString()}
  </p>

  {isOverdue && (
    <span className="rounded-full bg-red-500/10 px-2 py-1 text-xs font-medium text-red-400">
      Overdue
    </span>
  )}
</div>

        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white outline-none"
          aria-label="Change task status"
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>
    </div>
  );
}

export default TaskCard;
