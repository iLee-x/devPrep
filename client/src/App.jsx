import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchCategories } from './store/slices/categoriesSlice';
import { fetchQuestions } from './store/slices/questionsSlice';
import CategorySidebar from './components/CategorySidebar';
import QuestionList from './components/QuestionList';

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchQuestions({}));
  }, [dispatch]);

  return (
    <div className="flex min-h-screen">
      <CategorySidebar />
      <QuestionList />
    </div>
  );
}
