export enum AppStatus {
  IDLE = 'IDLE',
  PREVIEW = 'PREVIEW',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface GeneratedImageResult {
  imageUrl: string;
  originalPrompt: string;
}

export interface ErrorState {
  message: string;
  details?: string;
}