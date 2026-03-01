import PropTypes from 'prop-types';
import { FaCheckCircle, FaEdit, FaTrash } from 'react-icons/fa';

const TodoItem = ({ todo, onToggle, onEdit, onDelete }) => (
  <article className="rounded-2xl bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-lg">
    <div className="flex items-start justify-between gap-4">
      <div>
        <h3 className="text-lg font-semibold text-slate-700">{todo.title}</h3>
        <p className="mt-2 text-sm text-slate-500">{todo.description || 'No description provided'}</p>
      </div>
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${
          todo.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
        }`}
      >
        {todo.status}
      </span>
    </div>

    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
      <p className="text-xs text-slate-400">Created {new Date(todo.createdAt).toLocaleString()}</p>
      <div className="flex gap-2">
        <button
          className="rounded-lg bg-emerald-600 px-3 py-2 text-white hover:bg-emerald-700"
          onClick={() => onToggle(todo)}
          aria-label="toggle-status"
        >
          <FaCheckCircle />
        </button>
        <button className="rounded-lg bg-sky-600 px-3 py-2 text-white hover:bg-sky-700" onClick={() => onEdit(todo)} aria-label="edit-todo">
          <FaEdit />
        </button>
        <button className="rounded-lg bg-rose-600 px-3 py-2 text-white hover:bg-rose-700" onClick={() => onDelete(todo._id)} aria-label="delete-todo">
          <FaTrash />
        </button>
      </div>
    </div>
  </article>
);

TodoItem.propTypes = {
  todo: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    status: PropTypes.oneOf(['pending', 'completed']).isRequired,
    createdAt: PropTypes.string.isRequired,
  }).isRequired,
  onToggle: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default TodoItem;
