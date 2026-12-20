import { intervalToDuration } from "date-fns";
import { useI18n } from "@/i18n";
import { Progress } from "@/components/ui/progress";
import { Field, FieldLabel } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { calculateProgress, type TimeRemaining, type ProgressMetrics } from "@/lib/time-calculator";

export interface TimeCardProps {
  title: string;
  startDate: Date;
  targetDate: Date;
  currentTime: Date;
  remaining: TimeRemaining;
  progressMetrics: ProgressMetrics;
  titleUnits?: Array<keyof TimeRemaining>;
  featured?: boolean;
}

export function TimeCard({
  title,
  startDate,
  targetDate,
  currentTime,
  remaining,
  progressMetrics,
  titleUnits,
  featured = false,
}: TimeCardProps) {
  const { t } = useI18n();

  const progress = calculateProgress(startDate, currentTime, targetDate);

  type TimeUnit = {
    key: keyof typeof remaining;
    getValue: (r: typeof remaining) => number;
    getLabel: (units: typeof t.view.units) => string;
  };

  const gridUnits: TimeUnit[] = [
    { key: "years", getValue: (r) => r.years, getLabel: (u) => u.years },
    { key: "months", getValue: (r) => r.months, getLabel: (u) => u.months },
    { key: "weeks", getValue: (r) => r.weeks, getLabel: (u) => u.weeks },
    { key: "days", getValue: (r) => r.days, getLabel: (u) => u.days },
    { key: "hours", getValue: (r) => r.hours, getLabel: (u) => u.hours },
    { key: "minutes", getValue: (r) => r.minutes, getLabel: (u) => u.minutes },
  ];

  const duration = intervalToDuration({
    start: currentTime,
    end: targetDate,
  });

  const getHierarchicalValue = (unitKey: keyof typeof remaining): number => {
    switch (unitKey) {
      case "years":
        return duration.years ?? 0;
      case "months":
        return duration.months ?? 0;
      case "weeks":
        return Math.floor((duration.days ?? 0) / 7);
      case "days":
        return duration.days ?? 0;
      case "hours":
        return duration.hours ?? 0;
      case "minutes":
        return duration.minutes ?? 0;
      case "seconds":
        return duration.seconds ?? 0;
      default:
        return 0;
    }
  };

  return (
    <section className={cn("space-y-3", featured && "space-y-4 border-b pb-10")}>
      <h2 className={cn("font-serif font-bold", featured ? "text-lg" : "text-base")}>{title}</h2>
      {titleUnits && titleUnits.length > 0 && (
        <p
          className={cn(
            "font-serif font-light leading-none tracking-tight",
            featured ? "text-6xl md:text-8xl" : "text-4xl md:text-5xl",
          )}
        >
          {titleUnits
            .map((unitKey, index) => {
              const unit = gridUnits.find((u) => u.key === unitKey);
              if (!unit) return null;
              const value = getHierarchicalValue(unitKey);
              const label = unit.getLabel(t.view.units);
              return (
                <span key={unitKey} className="mr-4 last:mr-0">
                  {value.toLocaleString()}
                  <span className={cn("ml-1", featured ? "text-2xl md:text-3xl" : "text-lg")}>
                    {label}
                  </span>
                  {index < titleUnits.length - 1 && ""}
                </span>
              );
            })
            .filter(Boolean)}
        </p>
      )}

      <Field>
        <Progress
          value={progress}
          className={cn(
            "rounded-none bg-border",
            featured ? "h-2 [&>*]:bg-brand" : "h-1.5 [&>*]:bg-foreground",
          )}
        />
        <FieldLabel className="w-full text-xs text-muted-foreground font-normal tabular-nums">
          <span>
            {t.view.progressFormat
              .replace("{elapsed}", Math.max(0, progressMetrics.elapsed).toLocaleString())
              .replace("{total}", Math.max(0, progressMetrics.total).toLocaleString())}
            {t.view.units[progressMetrics.unit]}
          </span>
          <span className="ml-auto">{progress.toFixed(1)}%</span>
        </FieldLabel>
      </Field>
    </section>
  );
}
