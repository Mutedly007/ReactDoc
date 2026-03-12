import axios from 'axios';
import { create } from 'zustand';

const api = axios.create({
  baseURL: 'http://localhost:3000',
});

export const useQuizStore = create((set, get) => ({
  questions: [],
  ratings: {},
  userAnswers: {},
  score: 0,
  currentIndex: 0,
  isLoading: false,
  error: '',

  fetchQuestions: async () => {
    set({ isLoading: true, error: '' });
    try {
      const response = await api.get('/questions');
      const questions = Array.isArray(response.data) ? response.data : [];
      set({ questions, isLoading: false });
    } catch {
      set({
        isLoading: false,
        error: 'Unable to load questions. Make sure json-server is running.',
      });
    }
  },

  addQuestion: async (questionPayload) => {
    set({ error: '' });
    try {
      const response = await api.post('/questions', questionPayload);
      const createdQuestion = response.data;
      set((state) => ({
        questions: [...state.questions, createdQuestion],
      }));
      return true;
    } catch {
      set({ error: 'Unable to add question.' });
      return false;
    }
  },

  deleteQuestion: async (questionId) => {
    set({ error: '' });
    try {
      await api.delete(`/questions/${questionId}`);
      set((state) => {
        const updatedQuestions = state.questions.filter((item) => item.id !== questionId);
        const updatedRatings = { ...state.ratings };
        const updatedAnswers = { ...state.userAnswers };
        delete updatedRatings[questionId];
        delete updatedAnswers[questionId];

        return {
          questions: updatedQuestions,
          ratings: updatedRatings,
          userAnswers: updatedAnswers,
          currentIndex: Math.min(state.currentIndex, Math.max(updatedQuestions.length - 1, 0)),
        };
      });
    } catch {
      set({ error: 'Unable to delete question.' });
    }
  },

  startQuiz: () => {
    set({ currentIndex: 0, score: 0, userAnswers: {} });
  },

  answerQuestion: (questionId, selectedIndex) => {
    const { questions, userAnswers } = get();
    if (userAnswers[questionId]) {
      return;
    }

    const question = questions.find((item) => item.id === questionId);
    if (!question) {
      return;
    }

    const isCorrect = selectedIndex === question.correctAnswer;
    set((state) => ({
      userAnswers: {
        ...state.userAnswers,
        [questionId]: {
          selectedIndex,
          isCorrect,
        },
      },
      score: isCorrect ? state.score + 1 : state.score,
    }));
  },

  nextQuestion: () => {
    const { currentIndex, questions } = get();
    const nextIndex = Math.min(currentIndex + 1, questions.length);
    set({ currentIndex: nextIndex });
  },

  retakeQuiz: () => {
    set({ currentIndex: 0, score: 0, userAnswers: {} });
  },

  setRating: (questionId, ratingValue) => {
    set((state) => ({
      ratings: {
        ...state.ratings,
        [questionId]: ratingValue,
      },
    }));
  },

  getAverageRating: () => {
    const { questions, ratings } = get();
    if (questions.length === 0) {
      return 0;
    }

    const total = questions.reduce((sum, question) => sum + (ratings[question.id] || 0), 0);
    return Number((total / questions.length).toFixed(2));
  },

  getUniqueSubjects: () => {
    const { questions } = get();
    return [...new Set(questions.map((item) => item.subject).filter(Boolean))];
  },
}));
