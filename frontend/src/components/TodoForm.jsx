import PropTypes from 'prop-types';
import { useState } from 'react';

const initialValue = { title: '', description: '' };

const TodoForm = ({ onSubmit, loading }) => {
  const [form, setForm] = useState(initialValue);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }

    setError('');
    await onSubmit(form);
    setForm(initialValue);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white p-6 shadow-soft">
      <h2 className="text-lg font-bold text-slate-700">Add Todo</h2>
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium text-slate-600">
          Title
        </label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Create sprint backlog"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-brand-500 transition focus:ring"
        />
      </div>
      <div>
        <label htmlFor="description" className="mb-1 block text-sm font-medium text-slate-600">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          placeholder="Optional notes"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none ring-brand-500 transition focus:ring"
        />
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
      >
        {loading ? 'Saving...' : 'Add Todo'}
      </button>
    </form>
  );
};

TodoForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};

TodoForm.defaultProps = {
  loading: false,
};

export default TodoForm;
