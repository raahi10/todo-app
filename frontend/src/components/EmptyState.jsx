import { FaRegClipboard } from 'react-icons/fa';

const EmptyState = () => (
  <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center shadow-soft">
    <FaRegClipboard className="mx-auto mb-4 text-5xl text-brand-500" />
    <h3 className="text-xl font-semibold text-slate-700">No todos found</h3>
    <p className="mt-2 text-slate-500">Start by creating a new todo or adjust your filters.</p>
  </div>
);

export default EmptyState;
