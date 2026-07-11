export const SCORE_KEYS = [
  "maturity",
  "ecosystem",
  "developer_experience",
  "performance_efficiency",
  "scalability",
  "operability",
  "security_governance",
  "portability_lockin",
  "cost_efficiency",
  "future_outlook",
] as const;

export type ScoreKey = (typeof SCORE_KEYS)[number];

export type RawTechnology = {
  id: string;
  name: string;
  record_type: string;
  category: string;
  subcategory: string;
  summary: string;
  best_for: string;
  avoid_when: string;
  strengths: string;
  limitations: string;
  alternatives: string;
  source_title: string;
  official_source: string;
} & Record<ScoreKey, string>;

export type ReadinessBand = "Exceptional" | "Strong" | "Context-sensitive" | "Specialist";

export type Technology = Omit<RawTechnology, ScoreKey> &
  Record<ScoreKey, number> & {
    total: number;
    band: ReadinessBand;
  };

export type SortKey = "name" | "category" | "record_type" | "total" | ScoreKey;

export const SCORE_LABELS: Record<ScoreKey, string> = {
  maturity: "Maturity",
  ecosystem: "Ecosystem",
  developer_experience: "Developer experience",
  performance_efficiency: "Performance efficiency",
  scalability: "Scalability",
  operability: "Operability",
  security_governance: "Security & governance",
  portability_lockin: "Portability & lock-in",
  cost_efficiency: "Cost efficiency",
  future_outlook: "Future outlook",
};

