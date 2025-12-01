export interface MaintenanceRecord {
  project: string;
  faultStatus: string;
  process: string;
  suggestion: string;
  timestamp: string;
}

export interface WebhookConfig {
  url: string;
}

export enum SubmissionStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}