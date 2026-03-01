import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';

const EditTodoModal = ({ todo, open, onClose, onSave }) => {
  const [form, setForm] = useState({ title: '', description: '', status: 'pending' });

  useEffect(() => {
    if (todo) {
      setForm({
        title: todo.title,
        description: todo.description,
        status: todo.status,
      });
    }
  }, [todo]);

  if (!open || !todo) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim()) return;

    await onSave(todo._id, form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-soft">
        <h3 className="mb-4 text-xl font-bold text-slate-700">Edit Todo</h3>
        <div className="space-y-4">
          <input
            value={form.title}
            onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
          <textarea
            rows={4}
            value={form.description}
            onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
          <select
            value={form.status}
            onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-4 py-2">
            Cancel
          </button>
          <button type="submit" className="rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700">
            Save changes
          </button>
        </div>
      </form>
    </div>
  );
};

EditTodoModal.propTypes = {
  todo: PropTypes.shape({
    _id: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    status: PropTypes.string,
  }),
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};

EditTodoModal.defaultProps = {
  todo: null,
};

export default EditTodoModal;
