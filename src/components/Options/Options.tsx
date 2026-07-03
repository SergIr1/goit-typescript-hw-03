import css from './Options.module.css';
import { FeedBackType } from '../types/global';

interface OptionsProps {
  textBtns: FeedBackType[];
  totalFeedback: number;
  onLeaveFeedback: (type: FeedBackType) => void;
  onReset: () => void;
}

export default function Options({
  onLeaveFeedback,
  onReset,
  textBtns,
  totalFeedback,
}: OptionsProps) {
  return (
    <>
      <div className={css.container}>
        {textBtns.map(type => (
          <button
            className={css.btn}
            key={type}
            onClick={() => onLeaveFeedback(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}

        {/* <button onClick={() => onLeaveFeedback('good')}>{textBtn[0]}</button>
        <button onClick={() => onLeaveFeedback('neutral')}>{textBtn[1]}</button>
        <button onClick={() => onLeaveFeedback('bad')}>{textBtn[2]}</button> */}
        {totalFeedback > 0 && (
          <button className={css.btn} onClick={onReset}>
            Reset
          </button>
        )}
      </div>
    </>
  );
}
