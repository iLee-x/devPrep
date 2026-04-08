import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setSelectedCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../store/slices/categoriesSlice';
import Modal from './Modal';
import CategoryForm from './CategoryForm';

export default function CategorySidebar() {
  const dispatch = useDispatch();
  const { items, selectedId, loading } = useSelector((s) => s.categories);
  const questions = useSelector((s) => s.questions.items);
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formError, setFormError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);

  const totalCount = questions.length;

  const handleCreate = async (data) => {
    setFormError('');
    const result = await dispatch(createCategory(data));
    if (createCategory.fulfilled.match(result)) {
      setShowAdd(false);
    } else {
      setFormError(result.payload);
    }
  };

  const handleUpdate = async (data) => {
    setFormError('');
    const result = await dispatch(updateCategory({ id: editing._id, data }));
    if (updateCategory.fulfilled.match(result)) {
      setEditing(null);
    } else {
      setFormError(result.payload);
    }
  };

  const handleDelete = async () => {
    await dispatch(deleteCategory(confirmDelete._id));
    setConfirmDelete(null);
  };

  return (
    <>
      <aside className="w-64 min-h-screen bg-gray-900 text-white flex flex-col">
        <div className="px-5 py-6 border-b border-gray-700">
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-indigo-400">dev</span>Prep
          </h1>
          <p className="text-xs text-gray-400 mt-1">Interview Knowledge Base</p>
        </div>

        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 mb-2">Categories</p>

          <button
            onClick={() => dispatch(setSelectedCategory(null))}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm mb-1 transition-colors ${
              selectedId === null
                ? 'bg-indigo-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            <span className="flex items-center gap-2">
              <span>🗂️</span> All Questions
            </span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${selectedId === null ? 'bg-indigo-500' : 'bg-gray-700 text-gray-400'}`}>
              {totalCount}
            </span>
          </button>

          {loading && (
            <div className="text-center text-gray-500 text-xs py-4">Loading...</div>
          )}

          {items.map((cat) => (
            <div
              key={cat._id}
              className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm mb-1 transition-colors cursor-pointer ${
                selectedId === cat._id
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
              onClick={() => dispatch(setSelectedCategory(cat._id))}
            >
              <span className="flex items-center gap-2 truncate">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: cat.color }}
                />
                <span>{cat.icon}</span>
                <span className="truncate">{cat.name}</span>
              </span>
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray-500 font-medium">{cat.questionCount}</span>
                <div className="hidden group-hover:flex gap-1 ml-1">
                  <button
                    onClick={(e) => { e.stopPropagation(); setFormError(''); setEditing(cat); }}
                    className="text-gray-400 hover:text-white p-0.5 rounded"
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); setConfirmDelete(cat); }}
                    className="text-gray-400 hover:text-red-400 p-0.5 rounded"
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="px-3 pb-4">
          <button
            onClick={() => { setFormError(''); setShowAdd(true); }}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-gray-600 text-gray-400 hover:border-indigo-400 hover:text-indigo-400 text-sm transition-colors"
          >
            + Add Category
          </button>
        </div>
      </aside>

      {showAdd && (
        <Modal title="New Category" onClose={() => setShowAdd(false)}>
          <CategoryForm onSubmit={handleCreate} onCancel={() => setShowAdd(false)} error={formError} />
        </Modal>
      )}

      {editing && (
        <Modal title="Edit Category" onClose={() => setEditing(null)}>
          <CategoryForm initial={editing} onSubmit={handleUpdate} onCancel={() => setEditing(null)} error={formError} />
        </Modal>
      )}

      {confirmDelete && (
        <Modal title="Delete Category" onClose={() => setConfirmDelete(null)}>
          <p className="text-gray-600 mb-2">
            Delete <strong>{confirmDelete.name}</strong>? This will also delete all its questions.
          </p>
          <p className="text-sm text-red-500 mb-5">This action cannot be undone.</p>
          <div className="flex gap-3">
            <button
              onClick={handleDelete}
              className="flex-1 bg-red-500 text-white py-2.5 rounded-xl font-medium hover:bg-red-600 transition-colors"
            >
              Delete
            </button>
            <button
              onClick={() => setConfirmDelete(null)}
              className="flex-1 border border-gray-200 text-gray-600 py-2.5 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
