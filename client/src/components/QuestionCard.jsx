import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteQuestion, updateQuestion } from '../store/slices/questionsSlice';
import { fetchCategories } from '../store/slices/categoriesSlice';
import Modal from './Modal';
import QuestionForm from './QuestionForm';

const DIFFICULTY_BADGE = {
  easy: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  hard: 'bg-red-100 text-red-700',
};

export default function QuestionCard({ question }) {
  const dispatch = useDispatch();
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const { title, answer, category, difficulty, tags } = question;

  const handleUpdate = async (data) => {
    setFormError('');
    const result = await dispatch(updateQuestion({ id: question._id, data }));
    if (updateQuestion.fulfilled.match(result)) {
      setEditing(false);
      dispatch(fetchCategories());
    } else {
      setFormError(result.payload);
    }
  };

  const handleDelete = async () => {
    await dispatch(deleteQuestion(question._id));
    dispatch(fetchCategories());
    setConfirmDelete(false);
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <button
              className="flex-1 text-left"
              onClick={() => setExpanded((v) => !v)}
            >
              <p className="text-gray-800 font-medium leading-snug">{title}</p>
            </button>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => { setFormError(''); setEditing(true); }}
                className="text-gray-300 hover:text-indigo-500 transition-colors p-1"
                title="Edit"
              >
                ✏️
              </button>
              <button
                onClick={() => setConfirmDelete(true)}
                className="text-gray-300 hover:text-red-400 transition-colors p-1"
                title="Delete"
              >
                🗑️
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-3">
            {category && (
              <span
                className="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full text-white"
                style={{ backgroundColor: category.color }}
              >
                {category.icon} {category.name}
              </span>
            )}
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${DIFFICULTY_BADGE[difficulty]}`}>
              {difficulty}
            </span>
            {tags?.map((tag) => (
              <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-500">
                #{tag}
              </span>
            ))}
            <button
              onClick={() => setExpanded((v) => !v)}
              className="ml-auto text-xs text-indigo-500 hover:text-indigo-700 font-medium transition-colors"
            >
              {expanded ? '▲ Hide answer' : '▼ Show answer'}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="px-5 pb-5 border-t border-gray-50 pt-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Answer</p>
            <pre className="text-sm text-gray-700 font-mono whitespace-pre-wrap leading-relaxed bg-gray-50 rounded-xl px-4 py-3">
              {answer}
            </pre>
          </div>
        )}
      </div>

      {editing && (
        <Modal title="Edit Question" onClose={() => setEditing(false)}>
          <QuestionForm
            initial={question}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(false)}
            error={formError}
          />
        </Modal>
      )}

      {confirmDelete && (
        <Modal title="Delete Question" onClose={() => setConfirmDelete(false)}>
          <p className="text-gray-600 mb-5">
            Delete <strong>"{title}"</strong>? This cannot be undone.
          </p>
          <div className="flex gap-3">
            <button
              onClick={handleDelete}
              className="flex-1 bg-red-500 text-white py-2.5 rounded-xl font-medium hover:bg-red-600 transition-colors"
            >
              Delete
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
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
