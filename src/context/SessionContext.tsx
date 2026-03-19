'use client';

import React, { createContext, useContext, useReducer } from 'react';
import type { ProfileInput, Recommendation, SessionState, QuizQuestion } from '@/types';

type Action =
  | { type: 'SET_PROFILE'; profile: ProfileInput }
  | { type: 'SET_QUESTIONS'; questions: QuizQuestion[] }
  | { type: 'SET_ANSWER'; index: number; answer: string }
  | { type: 'SET_CURRENT_INDEX'; index: number }
  | { type: 'SET_RECOMMENDATIONS'; recommendations: Recommendation[] }
  | { type: 'RESET' };

const initialProfile: ProfileInput = { name: '', age: 0, email: '', phone: '', sex: '', currentCareer: '' };

const initialState: SessionState = {
  profile: initialProfile,
  questions: [],
  answers: [],
  currentQuestionIndex: 0,
  recommendations: [],
};

function sessionReducer(state: SessionState, action: Action): SessionState {
  switch (action.type) {
    case 'SET_PROFILE':
      return { ...state, profile: action.profile };
    case 'SET_QUESTIONS':
      return { ...state, questions: action.questions, answers: Array(action.questions.length).fill('') };
    case 'SET_ANSWER': {
      const answers = [...state.answers];
      answers[action.index] = action.answer;
      return { ...state, answers };
    }
    case 'SET_CURRENT_INDEX':
      return { ...state, currentQuestionIndex: action.index };
    case 'SET_RECOMMENDATIONS':
      return { ...state, recommendations: action.recommendations };
    case 'RESET':
      return { ...initialState, profile: { ...initialProfile } };
    default:
      return state;
  }
}

interface SessionContextValue {
  state: SessionState;
  setProfile: (profile: ProfileInput) => void;
  setQuestions: (questions: QuizQuestion[]) => void;
  setAnswer: (index: number, answer: string) => void;
  setCurrentIndex: (index: number) => void;
  setRecommendations: (recommendations: Recommendation[]) => void;
  reset: () => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(sessionReducer, initialState);

  return (
    <SessionContext.Provider value={{
      state,
      setProfile: (profile) => dispatch({ type: 'SET_PROFILE', profile }),
      setQuestions: (questions) => dispatch({ type: 'SET_QUESTIONS', questions }),
      setAnswer: (index, answer) => dispatch({ type: 'SET_ANSWER', index, answer }),
      setCurrentIndex: (index) => dispatch({ type: 'SET_CURRENT_INDEX', index }),
      setRecommendations: (recommendations) => dispatch({ type: 'SET_RECOMMENDATIONS', recommendations }),
      reset: () => dispatch({ type: 'RESET' }),
    }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within a SessionProvider');
  return ctx;
}
