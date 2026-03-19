'use client';

import React, { createContext, useContext, useReducer } from 'react';
import type { ProfileInput, Recommendation, SessionState } from '@/types';

// Actions
type Action =
  | { type: 'SET_PROFILE'; profile: ProfileInput }
  | { type: 'SET_QUESTIONS'; questions: string[] }
  | { type: 'SET_ANSWER'; index: number; answer: string }
  | { type: 'SET_CURRENT_INDEX'; index: number }
  | { type: 'SET_RECOMMENDATIONS'; recommendations: Recommendation[] }
  | { type: 'RESET' };

const initialProfile: ProfileInput = {
  name: '',
  age: 0,
  email: '',
  phone: '',
  sex: '',
  currentCareer: '',
};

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
      return {
        ...state,
        questions: action.questions,
        answers: Array(10).fill(''),
      };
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
  setQuestions: (questions: string[]) => void;
  setAnswer: (index: number, answer: string) => void;
  setCurrentIndex: (index: number) => void;
  setRecommendations: (recommendations: Recommendation[]) => void;
  reset: () => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(sessionReducer, initialState);

  const setProfile = (profile: ProfileInput) =>
    dispatch({ type: 'SET_PROFILE', profile });

  const setQuestions = (questions: string[]) =>
    dispatch({ type: 'SET_QUESTIONS', questions });

  const setAnswer = (index: number, answer: string) =>
    dispatch({ type: 'SET_ANSWER', index, answer });

  const setCurrentIndex = (index: number) =>
    dispatch({ type: 'SET_CURRENT_INDEX', index });

  const setRecommendations = (recommendations: Recommendation[]) =>
    dispatch({ type: 'SET_RECOMMENDATIONS', recommendations });

  const reset = () => dispatch({ type: 'RESET' });

  return (
    <SessionContext.Provider
      value={{ state, setProfile, setQuestions, setAnswer, setCurrentIndex, setRecommendations, reset }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return ctx;
}
