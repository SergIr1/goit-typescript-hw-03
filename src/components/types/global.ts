export interface State {
  good: number;
  neutral: number;
  bad: number;
}

export type FeedBackType = keyof State;
