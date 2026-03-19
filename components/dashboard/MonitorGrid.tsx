import type { GroupWithStatus, TimeRange } from "@/lib/types";
import { MonitorGroup } from "./MonitorGroup";

interface MonitorGridProps {
  groups: GroupWithStatus[];
  locale: string;
  timeRange: TimeRange;
  translations: {
    online: string;
    offline: string;
    pending: string;
    maintenance: string;
    paused: string;
    responseTime: string;
    details: string;
    graphOnly24h: string;
    monitors: (count: number) => string;
  };
}

export function MonitorGrid({ groups, locale, timeRange, translations }: MonitorGridProps) {
  if (groups.length === 0) {
    return (
      <p className="text-center py-12 text-[var(--text-secondary)]">
        {translations.monitors(0)}
      </p>
    );
  }

  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <MonitorGroup
          key={group.id}
          group={group}
          locale={locale}
          timeRange={timeRange}
          translations={translations}
          monitorCount={translations.monitors(group.monitors.length)}
        />
      ))}
    </div>
  );
}
