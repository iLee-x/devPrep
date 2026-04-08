import { useState } from 'react';
import { useSelector } from 'react-redux';

const DIFFICULTIES = ['easy', 'medium', 'hard'];

const DIFFICULTY_STYLES = {
  easy: 'bg-green-100 text-green-700 border-green-300',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  hard: 'bg-red-100 text-red-700 border-red-300',
};

export default function QuestionForm({ initial, onSubmit, onCancel, error }) {
  const categories = useSelector((s) => s.categories.items);
  const defaultCategory = useSelector((s) => s.categories.selectedId);

  const [form, setForm] = useState({
    title: initial?.title || '',
    answer: initial?.answer || '',
    category: initial?.category?._id || initial?.category || defaultCategory || '',
    difficulty: initial?.difficulty || 'medium',
    tags: initial?.tags?.join(', ') || '',
  });

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const tags = form.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    onSubmit({ ...form, tags });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Question *</label>
        <input
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={form.title}
          onChange={set('title')}
          placeholder="e.g. What is the difference between HashMap and ConcurrentHashMap?"
          required
          autoFocus
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Answer *</label>
        <textarea
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 font-mono leading-relaxed resize-none"
          value={form.answer}
          onChange={set('answer')}
          placeholder="Write the answer here. Supports plain text."
          rows={8}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
          <select
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
            value={form.category}
            onChange={set('category')}
            required
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
          <div className="flex gap-2">
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setForm((f) => ({ ...f, difficulty: d }))}
                className={`flex-1 py-2 rounded-xl text-xs font-semibold border capitalize transition-all ${
                  form.difficulty === d
                    ? DIFFICULTY_STYLES[d]
                    : 'border-gray-200 text-gray-400 hover:border-gray-300'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
        <input
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={form.tags}
          onChange={set('tags')}
          placeholder="thread-safety, locks, synchronized  (comma separated)"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-indigo-600 text-white py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
        >
          {initial ? 'Save Changes' : 'Add Question'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl font-medium hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
