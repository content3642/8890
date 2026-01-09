export enum AppState {
  IDLE = 'IDLE',
  CAMERA = 'CAMERA',
  PREVIEW = 'PREVIEW',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export interface GeneratedImageResult {
  imageUrl: string;
  originalUrl: string;
}

export interface GeminiError {
  message: string;
}
