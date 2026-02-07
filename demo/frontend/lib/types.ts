export type RunPhase = "idle" | "loading" | "transcribing" | "scoring" | "aggregating" | "done" | "error";

export interface GroupResult {
  accent: string;
  n: number;
  cerMean: number;
  intentAccuracy: number;
  misroutingRate: number;
  disparityIndex: number;
}

export interface ExampleResult {
  id: string;
  accent: string;
  audioUrl: string;
  trueTranscript: string;
  whisperTranscript: string;
  trueIntent: string;
  predictedIntent: string;
  cer: number;
  intentCorrect: boolean;
}

export interface BenchmarkSummary {
  avgCER: number;
  intentAccuracy: number;
  misroutingRate: number;
  maxDisparityIndex: number;
}

export interface BenchmarkResponse {
  runId: string;
  summary: BenchmarkSummary;
  byGroup: GroupResult[];
  examples: ExampleResult[];
}

