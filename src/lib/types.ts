export interface SummaryResponse {
  title: string;
  shortSummary: string[];
  keyConcepts: string[];
  beginnerExplanation: string;
  importantClaims: string[];
  practicalTakeaways: string[];
  caveats: string[];
  friendExplanation: string;
}

export interface SummarizeRequest {
  url: string;
}

export interface ApiErrorResponse {
  error: string;
}
