import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { questionsApi } from '../../services/api';

export const fetchQuestions = createAsyncThunk('questions/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const res = await questionsApi.getAll(params);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error || 'Failed to fetch questions');
  }
});

export const createQuestion = createAsyncThunk('questions/create', async (data, { rejectWithValue }) => {
  try {
    const res = await questionsApi.create(data);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error || 'Failed to create question');
  }
});

export const updateQuestion = createAsyncThunk('questions/update', async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await questionsApi.update(id, data);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error || 'Failed to update question');
  }
});

export const deleteQuestion = createAsyncThunk('questions/delete', async (id, { rejectWithValue }) => {
  try {
    await questionsApi.remove(id);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.error || 'Failed to delete question');
  }
});

const questionsSlice = createSlice({
  name: 'questions',
  initialState: {
    items: [],
    loading: false,
    error: null,
    searchTerm: '',
    difficultyFilter: '',
  },
  reducers: {
    setSearchTerm: (state, action) => { state.searchTerm = action.payload; },
    setDifficultyFilter: (state, action) => { state.difficultyFilter = action.payload; },
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuestions.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchQuestions.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchQuestions.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(createQuestion.fulfilled, (state, action) => { state.items.unshift(action.payload); })
      .addCase(createQuestion.rejected, (state, action) => { state.error = action.payload; })

      .addCase(updateQuestion.fulfilled, (state, action) => {
        const idx = state.items.findIndex((q) => q._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(updateQuestion.rejected, (state, action) => { state.error = action.payload; })

      .addCase(deleteQuestion.fulfilled, (state, action) => {
        state.items = state.items.filter((q) => q._id !== action.payload);
      })
      .addCase(deleteQuestion.rejected, (state, action) => { state.error = action.payload; });
  },
});

export const { setSearchTerm, setDifficultyFilter, clearError } = questionsSlice.actions;
export default questionsSlice.reducer;
