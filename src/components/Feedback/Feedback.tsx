import css from './Feedback.module.css';
import { State } from '../types/global';

interface FeedbackProps {
  value: State;
  positiveFeedback: number;
  totalFeedback: number;
}

export default function Feedback({
  value: { good, neutral, bad },
  positiveFeedback,
  totalFeedback,
}: FeedbackProps) {
  return (
    <div className={css.container}>
      <p className={css.text}>Good: {good}</p>
      <p className={css.text}>Neutral: {neutral}</p>
      <p className={css.text}>Bad: {bad}</p>
      <p className={css.text}>Total: {totalFeedback}</p>
      <p className={css.text}>Positive: {positiveFeedback}%</p>
    </div>
  );
}
