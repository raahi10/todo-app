import { useEffect, useState } from 'react';
import EditTodoModal from '../components/EditTodoModal';
import LoadingSpinner from '../components/LoadingSpinner';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { useTodos } from '../context/TodoContext';

const TodoDashboard = () => {
  const {
    todos,
    loading,
    filters,
    pagination,
    theme,
    setTheme,
    setFilters,
    loadTodos,
    addTodo,
    editTodo,
    removeTodo,
  } = useTodos();

  const [editingTodo, setEditingTodo] = useState(null);

  useEffect(() => {
    loadTodos(filters);
  }, [filters.page, filters.search, filters.status]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this todo?');
    if (!confirmed) return;
    await removeTodo(id);
  };

  const handleToggle = async (todo) => {
    await editTodo(todo._id, {
      status: todo.status === 'completed' ? 'pending' : 'completed',
      title: todo.title,
      description: todo.description,
    });
  };

  const isDark = theme === 'dark';

  return (
    <main className={isDark ? 'dark' : ''}>
      <section className="mx-auto min-h-screen max-w-6xl p-4 sm:p-8">
        <header className="mb-6 flex flex-col gap-4 rounded-2xl bg-white/80 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Todo Dashboard</h1>
            <p className="text-slate-500">Plan, track, and manage your daily workflow.</p>
          </div>
          <button
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold"
          >
            {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
          </button>
        </header>

        <section className="mb-6 grid gap-4 md:grid-cols-3">
          <TodoForm onSubmit={addTodo} loading={loading} />

          <div className="md:col-span-2 space-y-4 rounded-2xl bg-white p-6 shadow-soft">
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                placeholder="Search todos..."
                value={filters.search}
                onChange={(event) => setFilters((prev) => ({ ...prev, search: event.target.value, page: 1 }))}
                className="rounded-lg border border-slate-300 px-3 py-2 sm:col-span-2"
              />
              <select
                value={filters.status}
                onChange={(event) => setFilters((prev) => ({ ...prev, status: event.target.value, page: 1 }))}
                className="rounded-lg border border-slate-300 px-3 py-2"
              >
                <option value="all">All status</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            {loading ? (
              <LoadingSpinner />
            ) : (
              <TodoList todos={todos} onToggle={handleToggle} onEdit={setEditingTodo} onDelete={handleDelete} />
            )}

            <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-sm">
              <p className="text-slate-500">{pagination.total} total todos</p>
              <div className="flex items-center gap-2">
                <button
                  disabled={filters.page <= 1}
                  onClick={() => setFilters((prev) => ({ ...prev, page: prev.page - 1 }))}
                  className="rounded border border-slate-300 px-3 py-1 disabled:opacity-50"
                >
                  Prev
                </button>
                <span>
                  {filters.page} / {pagination.totalPages}
                </span>
                <button
                  disabled={filters.page >= pagination.totalPages}
                  onClick={() => setFilters((prev) => ({ ...prev, page: prev.page + 1 }))}
                  className="rounded border border-slate-300 px-3 py-1 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </section>
      </section>

      <EditTodoModal
        todo={editingTodo}
        open={Boolean(editingTodo)}
        onClose={() => setEditingTodo(null)}
        onSave={editTodo}
      />
    </main>
  );
};

export default TodoDashboard;
