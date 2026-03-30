export interface SearchResult {
  title: string;
  snippet: string;
  link: string;
}

export interface AnalysisResult {
  trust_score: number;
  fake_review_percentage: number;
  fake_review_verdict: string;
  hidden_complaints: string[];
  verified_positives: string[];
  sentiment_consistency_score: number;
  sentiment_verdict: string;
  red_flags: string[];
  who_this_is_for: string;
  who_this_is_not_for: string;
  overall_verdict: string;
}

export interface RoadmapResult {
  buy_recommendation: 'Buy' | 'Avoid' | 'Proceed With Caution';
  buy_reasoning: string;
  better_alternatives: string[];
  questions_to_ask_before_buying: string[];
  platform_specific_warnings: {
    amazon: string;
    flipkart: string;
    general: string;
  };
  real_buyer_profile: string;
}

export interface TrueReviewResults {
  product: string;
  analysis: AnalysisResult;
  roadmap: RoadmapResult;
  timestamp: string;
}
