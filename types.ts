export interface SlideData {
  id: string;
  title: string;
  subtitle?: string;
  content: string[];
  type: 'intro' | 'stage' | 'financial' | 'closing';
  context?: string; // Extra context for AI
}

export interface ProposalData {
  client: string;
  provider: string;
  area: string;
  service: string;
  slides: SlideData[];
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}