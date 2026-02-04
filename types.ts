
export type MessageRole = 'coach' | 'candidate';

export interface FeedbackData {
  strengths: string[];
  improvements: string[];
  technicalAccuracy: string;
  sampleAnswer: string;
}

export interface Message {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: number;
  feedback?: FeedbackData;
  isInitial?: boolean;
}

export interface InterviewSession {
  roleName: string;
  status: 'initial' | 'interviewing' | 'completed';
}
