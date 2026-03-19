import { Server, CheckCircle2, XCircle, Clock } from "lucide-react";

interface StatusSummaryProps {
  totalUp: number;
  totalDown: number;
  totalPending: number;
  totalMaintenance: number;
  totalMonitors: number;
}

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  colorClass: string;
}

function StatCard({ label, value, icon, colorClass }: StatCardProps) {
  return (
    <div className="nm-raised rounded-2xl p-4 flex items-center gap-3">
      <div className={`flex-shrink-0 w-10 h-10 rounded-xl nm-inset-sm flex items-center justify-center ${colorClass}`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-[var(--foreground)] leading-none">
          {value}
        </p>
        <p className="text-xs text-[var(--text-secondary)] mt-0.5">{label}</p>
      </div>
    </div>
  );
}

export function StatusSummary({
  totalUp,
  totalDown,
  totalPending,
  totalMaintenance,
  totalMonitors,
}: StatusSummaryProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <StatCard
        label="Online"
        value={totalUp}
        icon={<CheckCircle2 size={20} className="text-emerald-600 dark:text-emerald-400" />}
        colorClass=""
      />
      <StatCard
        label="Offline"
        value={totalDown}
        icon={<XCircle size={20} className="text-red-600 dark:text-red-400" />}
        colorClass=""
      />
      <StatCard
        label="Prüfung"
        value={totalPending}
        icon={<Clock size={20} className="text-amber-600 dark:text-amber-400" />}
        colorClass=""
      />
      <StatCard
        label="Gesamt"
        value={totalMonitors}
        icon={<Server size={20} className="text-blue-600 dark:text-blue-400" />}
        colorClass=""
      />
    </div>
  );
}
