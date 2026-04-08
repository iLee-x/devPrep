import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchQuestions, setSearchTerm, setDifficultyFilter, createQuestion } from '../store/slices/questionsSlice';
import { fetchCategories } from '../store/slices/categoriesSlice';
import QuestionCard from './QuestionCard';
import Modal from './Modal';
import QuestionForm from './QuestionForm';

const DIFFICULTIES = ['', 'easy', 'medium', 'hard'];

export default function QuestionList() {
  const dispatch = useDispatch();
  const { items, loading, error, searchTerm, difficultyFilter } = useSelector((s) => s.questions);
  const { selectedId, items: categories } = useSelector((s) => s.categories);
  const [showAdd, setShowAdd] = useState(false);
  const [formError, setFormError] = useState('');

  const selectedCategory = categories.find((c) => c._id === selectedId);

  const load = useCallback(() => {
    const params = {};
    if (selectedId) params.category = selectedId;
    if (searchTerm) params.search = searchTerm;
    if (difficultyFilter) params.difficulty = difficultyFilter;
    dispatch(fetchQuestions(params));
  }, [dispatch, selectedId, searchTerm, difficultyFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (data) => {
    setFormError('');
    const result = await dispatch(createQuestion(data));
    if (createQuestion.fulfilled.match(result)) {
      setShowAdd(false);
      dispatch(fetchCategories());
    } else {
      setFormError(result.payload);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gray-50">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-4 sticky top-0 z-10">
        <div className="flex-1 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          <input
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          />
        </div>

        <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
          {DIFFICULTIES.map((d) => (
            <button
              key={d || 'all'}
              onClick={() => dispatch(setDifficultyFilter(d))}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                difficultyFilter === d
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {d || 'All'}
            </button>
          ))}
        </div>

        <button
          onClick={() => { setFormError(''); setShowAdd(true); }}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors whitespace-nowrap"
        >
          + Add Question
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              {selectedCategory ? (
                <span className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full inline-block"
                    style={{ backgroundColor: selectedCategory.color }}
                  />
                  {selectedCategory.icon} {selectedCategory.name}
                </span>
              ) : (
                'All Questions'
              )}
            </h2>
            <p className="text-sm text-gray-400 mt-0.5">{items.length} question{items.length !== 1 ? 's' : ''}</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm mb-4">{error}</div>
        )}

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 h-24 animate-pulse" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <span className="text-5xl mb-4">📝</span>
            <p className="text-lg font-medium">No questions yet</p>
            <p className="text-sm mt-1">Click "+ Add Question" to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((q) => (
              <QuestionCard key={q._id} question={q} />
            ))}
          </div>
        )}
      </div>

      {showAdd && (
        <Modal title="New Question" onClose={() => setShowAdd(false)}>
          <QuestionForm onSubmit={handleCreate} onCancel={() => setShowAdd(false)} error={formError} />
        </Modal>
      )}
    </div>
  );
}
