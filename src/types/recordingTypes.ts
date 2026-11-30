
export interface Recording {
  id: string;
  name: string;
  uri: string;
  duration: number;
  createdAt: string;
}

export interface RecordingState {
  recordings: Recording[];
  loading: boolean;
}

