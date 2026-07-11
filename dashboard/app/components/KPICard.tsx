import { LucideIcon } from "lucide-react";

type KPICardProps = {
  label: string;
  value: string;
  context: string;
  icon: LucideIcon;
  tone?: "blue" | "green" | "amber" | "violet";
};

export function KPICard({ label, value, context, icon: Icon, tone = "blue" }: KPICardProps) {
  return (
    <article className={`kpi-card kpi-${tone}`}>
      <div className="kpi-icon" aria-hidden="true"><Icon size={18} /></div>
      <p className="kpi-label">{label}</p>
      <strong className="kpi-value">{value}</strong>
      <p className="kpi-context">{context}</p>
    </article>
  );
}

