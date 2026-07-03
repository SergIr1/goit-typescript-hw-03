import './App.module.css';
import { useState, useEffect } from 'react';

import Description from '../Description/Description';
import Options from '../Options/Options';
import Feedback from '../Feedback/Feedback';
import Notification from '../Notification/Notification';
import { State, FeedBackType } from '../types/global';

// type FeedBackType = keyof State;
// type FeedBackType = 'good' | 'neutral' | 'bad';

const state: State = {
  good: 0,
  neutral: 0,
  bad: 0,
};

export default function App() {
  const [feedback, setFeedback] = useState<State>(() => {
    const savedFeedback = localStorage.getItem('feedback');

    if (savedFeedback !== null) {
      return JSON.parse(savedFeedback) as State;
    }
    return state;
    // ======= або варіант 2 через тернарник ============

    // return savedFeedback ? JSON.parse(savedFeedback) : state;

    // ======= /через тернарник ============
  });
  const feedbackTyps: FeedBackType[] = ['good', 'neutral', 'bad'];
  const totalFeedback: number = feedback.good + feedback.neutral + feedback.bad;
  const positiveFeedback: number = totalFeedback
    ? Math.round((feedback.good / totalFeedback) * 100)
    : 0;

  const updateFeedback = (feedbackType: FeedBackType): void => {
    setFeedback({
      ...feedback,
      [feedbackType]: feedback[feedbackType] + 1,
    });
  };

  const resetFeedBack = () => {
    setFeedback(state);
  };

  useEffect(() => {
    localStorage.setItem('feedback', JSON.stringify(feedback));
  }, [feedback]);

  return (
    <>
      <Description />

      <Options
        textBtns={feedbackTyps}
        totalFeedback={totalFeedback}
        onLeaveFeedback={updateFeedback}
        onReset={resetFeedBack}
      />

      {totalFeedback > 0 ? (
        <Feedback
          value={feedback}
          positiveFeedback={positiveFeedback}
          totalFeedback={totalFeedback}
        />
      ) : (
        <Notification />
      )}
    </>
  );
}
