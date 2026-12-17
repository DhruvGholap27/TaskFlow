
import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  ListTodo,
  Clock,
  CheckCircle2,
  LogOut,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import API from "../services/api";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import toast from "react-hot-toast";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Search, filter and sorting states
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  // Fetch all tasks
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/tasks");
      const data = response.data;

      setTasks(Array.isArray(data) ? data : data.tasks || []);
    } catch (err) {
      const message =
        err.response?.data?.message || "Unable to load tasks.";

      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Create a task
  const handleCreate = async (taskData) => {
    try {
      await API.post("/tasks", taskData);

      setShowForm(false);
      setEditingTask(null);

      toast.success("Task created successfully!");
      await fetchTasks();
    } catch (err) {
      const message =
        err.response?.data?.message || "Could not create task.";

      toast.error(message);
      throw new Error(message);
    }
  };

  // Update a task
  const handleUpdate = async (taskData) => {
    try {
      await API.put(`/tasks/${editingTask._id}`, taskData);

      setEditingTask(null);
      setShowForm(false);

      toast.success("Task updated successfully!");
      await fetchTasks();
    } catch (err) {
      const message =
        err.response?.data?.message || "Could not update task.";

      toast.error(message);
      throw new Error(message);
    }
  };

  // Delete a task
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await API.delete(`/tasks/${id}`);

      toast.success("Task deleted successfully!");
      await fetchTasks();
    } catch (err) {
      const message =
        err.response?.data?.message || "Could not delete task.";

      setError(message);
      toast.error(message);
    }
  };

  // Update task status
  const handleStatusChange = async (id, status) => {
    try {
      await API.put(`/tasks/${id}`, { status });

      toast.success("Task status updated!");
      await fetchTasks();
    } catch (err) {
      const message =
        err.response?.data?.message || "Could not update task status.";

      setError(message);
      toast.error(message);
    }
  };

  // Open edit form
  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  // Search, filter and sort tasks
  const filteredTasks = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    const result = tasks.filter((task) => {
      const matchesSearch =
        (task.title || "").toLowerCase().includes(searchText) ||
        (task.description || "").toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });

    // Sort tasks
    result.sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }

      if (sortBy === "oldest") {
        return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
      }

      if (sortBy === "deadline") {
        return new Date(a.deadline || 0) - new Date(b.deadline || 0);
      }

      if (sortBy === "priority") {
        const priorityOrder = {
          High: 3,
          Medium: 2,
          Low: 1,
        };

        return (
          (priorityOrder[b.priority] || 0) -
          (priorityOrder[a.priority] || 0)
        );
      }

      return 0;
    });

    return result;
  }, [tasks, search, statusFilter, priorityFilter, sortBy]);

  // Calculate dashboard statistics
  const stats = useMemo(() => {
    const now = new Date();

    return {
      total: tasks.length,

      pending: tasks.filter(
        (task) => task.status === "Pending"
      ).length,

      progress: tasks.filter(
        (task) => task.status === "In Progress"
      ).length,

      completed: tasks.filter(
        (task) => task.status === "Completed"
      ).length,

      overdue: tasks.filter(
        (task) =>
          task.deadline &&
          new Date(task.deadline) < now &&
          task.status !== "Completed"
      ).length,
    };
  }, [tasks]);

  // Logout
  const handleLogout = () => {
    logout();
    navigate("/login");
    toast.success("Logged out successfully!");
  };

  // Close task form
  const closeForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  // Dashboard statistics cards
  const statCards = [
    {
      label: "Total Tasks",
      value: stats.total,
      icon: ListTodo,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
    },
    {
      label: "In Progress",
      value: stats.progress,
      icon: TrendingUp,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      label: "Completed",
      value: stats.completed,
      icon: CheckCircle2,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      label: "Overdue",
      value: stats.overdue,
      icon: AlertTriangle,
      color: "text-red-400",
      bg: "bg-red-500/10",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <h1 className="text-2xl font-bold">
            Task<span className="text-blue-500">Flow</span>
          </h1>

          <div className="flex items-center gap-4">

            <span className="hidden text-sm text-slate-400 sm:block">
              Welcome, {user?.name || "User"}
            </span>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm transition hover:bg-slate-800"
            >
              <LogOut size={16} />
              Logout
            </button>

          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="mx-auto max-w-7xl px-5 py-8 sm:py-10">

        {/* Dashboard Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h2 className="text-3xl font-bold">
              My Dashboard
            </h2>

            <p className="mt-2 text-slate-400">
              Organize your work and stay productive.
            </p>
          </div>

          <button
            onClick={() => {
              setEditingTask(null);
              setShowForm(true);
            }}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700"
          >
            <Plus size={19} />
            Create Task
          </button>

        </div>

        {/* Statistics Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.label}
                className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-slate-700"
              >
                <div className="flex items-center justify-between">

                  <p className="text-sm text-slate-400">
                    {card.label}
                  </p>

                  <div className={`rounded-lg p-2 ${card.bg}`}>
                    <Icon className={card.color} size={20} />
                  </div>

                </div>

                <p className="mt-4 text-3xl font-bold">
                  {card.value}
                </p>

              </div>
            );
          })}

        </div>

        {/* Task Form */}
        {showForm && (
          <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">

            <div className="mb-6 flex items-center justify-between">

              <h3 className="text-xl font-semibold">
                {editingTask ? "Edit Task" : "Create New Task"}
              </h3>

              <button
                onClick={closeForm}
                className="text-sm text-slate-400 transition hover:text-white"
              >
                Cancel
              </button>

            </div>

            <TaskForm
              initialTask={editingTask}
              onSubmit={editingTask ? handleUpdate : handleCreate}
              onCancel={closeForm}
            />

          </div>
        )}

        {/* Search and Filters */}
        <div className="mt-10">

          <h3 className="mb-4 text-xl font-semibold">
            Manage Your Tasks
          </h3>

          <div className="flex flex-col gap-4 lg:flex-row">

            {/* Search */}
            <div className="relative flex-1">

              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                size={18}
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks by title or description..."
                className="w-full rounded-lg border border-slate-800 bg-slate-900 py-3 pl-11 pr-4 text-white outline-none transition focus:border-blue-500"
              />

            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            {/* Priority Filter */}
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
            >
              <option value="All">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            {/* Sorting */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="deadline">Deadline</option>
              <option value="priority">Priority</option>
            </select>

          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-red-400">

            <span>{error}</span>

            <button
              onClick={fetchTasks}
              className="font-semibold underline hover:text-red-300"
            >
              Retry
            </button>

          </div>
        )}

        {/* Task List */}
        <div className="mt-10">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

            <h3 className="text-xl font-semibold">
              Your Tasks
            </h3>

            <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">
              {filteredTasks.length}{" "}
              {filteredTasks.length === 1 ? "task" : "tasks"}
            </span>

          </div>

          {/* Loading */}
          {loading ? (
            <div className="py-16 text-center text-slate-400">
              <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />
              Loading tasks...
            </div>

          ) : filteredTasks.length === 0 ? (

            /* Empty State */
            <div className="rounded-xl border border-dashed border-slate-700 py-16 text-center">

              <ListTodo
                className="mx-auto text-slate-500"
                size={42}
              />

              <p className="mt-4 text-lg font-semibold">
                No tasks found
              </p>

              <p className="mt-2 text-sm text-slate-400">
                {tasks.length === 0
                  ? "Create your first task to get started!"
                  : "Try changing your search or filters."}
              </p>

              {tasks.length === 0 && (
                <button
                  onClick={() => setShowForm(true)}
                  className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 font-semibold transition hover:bg-blue-700"
                >
                  Create Your First Task
                </button>
              )}

            </div>

          ) : (

            /* Task Cards */
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

              {filteredTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                />
              ))}

            </div>

          )}

        </div>

      </main>
    </div>
  );
}

export default Dashboard;
