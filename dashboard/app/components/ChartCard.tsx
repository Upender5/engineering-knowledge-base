import { ReactNode } from "react";

type ChartCardProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  insight: string;
  recommendation: string;
  className?: string;
  action?: ReactNode;
};

export function ChartCard({
  title,
  subtitle,
  children,
  insight,
  recommendation,
  className = "",
  action,
}: ChartCardProps) {
  return (
    <article className={`panel chart-card ${className}`}>
      <header className="panel-header">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        {action}
      </header>
      <div className="chart-body">{children}</div>
      <footer className="chart-explanation">
        <div><span>Why it matters</span><p>{insight}</p></div>
        <div><span>Recommendation</span><p>{recommendation}</p></div>
      </footer>
    </article>
  );
}

