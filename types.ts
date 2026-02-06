
export interface MetricData {
  label: string;
  value: string | number;
  benchmark?: string | number;
  status: 'critical' | 'warning' | 'positive';
  unit?: string;
}

export interface Issue {
  id: number;
  title: string;
  criticallity: 'MAXIMA' | 'ALTA';
  impact: string;
  urgency: string;
  description: string;
  metrics: { label: string; value: string }[];
  consequences: { action: string; impact: string }[];
  solution: string[];
}

export interface ActionStep {
  week: string;
  title: string;
  items: string[];
}
