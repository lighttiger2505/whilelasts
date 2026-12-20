import { useState, useEffect, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { encodeConfig } from "@/lib/url-codec";
import { cn, getRandomElement } from "@/lib/utils";
import {
  calculateLifespan,
  calculateNextBirthdayTarget,
  calculateEndOfYearTarget,
  calculateEndOfMonthTarget,
  getCurrentTimeInTimeZone,
} from "@/lib/time-calculator";
import { useI18n } from "@/i18n";
import { buttonVariants } from "@/components/ui/button";
import { TimeCard } from "./TimeCard";
import { ShareLinkButton } from "./ShareLinkButton";
import type { ConfigV1 } from "@/types/config";

export interface ViewPageProps {
  config: ConfigV1;
  searchParam: string | undefined;
}

export function ViewPage({ config, searchParam }: ViewPageProps) {
  const { t } = useI18n();
  const [currentTime, setCurrentTime] = useState(() => getCurrentTimeInTimeZone(config.t));

  const phrase = useMemo(() => getRandomElement(t.view.phrases), [t.view.phrases]);

  useEffect(() => {
    if (!searchParam) {
      const encoded = encodeConfig(config);
      const newUrl = `${window.location.pathname}?s=${encoded}`;
      window.history.replaceState({}, "", newUrl);
    }
  }, [searchParam, config]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(getCurrentTimeInTimeZone(config.t));
    }, 1000);

    return () => clearInterval(timer);
  }, [config.t]);

  const targets = {
    lifespan: calculateLifespan(config, currentTime),
    nextBirthday: calculateNextBirthdayTarget(config.b, currentTime, config.t),
    endOfYear: calculateEndOfYearTarget(currentTime),
    endOfMonth: calculateEndOfMonthTarget(currentTime),
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <h1 className="font-serif text-3xl leading-snug md:text-5xl">{phrase}</h1>

      <TimeCard
        featured
        title={t.view.lifespan.title}
        startDate={targets.lifespan.startDate}
        targetDate={targets.lifespan.targetDate}
        currentTime={currentTime}
        remaining={targets.lifespan.remaining}
        progressMetrics={targets.lifespan.progressMetrics}
        titleUnits={["years", "months"]}
      />

      <div className="grid gap-10 md:grid-cols-3">
        <TimeCard
          title={t.view.nextBirthday.title}
          startDate={targets.nextBirthday.startDate}
          targetDate={targets.nextBirthday.targetDate}
          currentTime={currentTime}
          remaining={targets.nextBirthday.remaining}
          progressMetrics={targets.nextBirthday.progressMetrics}
          titleUnits={["months", "days"]}
        />
        <TimeCard
          title={t.view.endOfYear.title}
          startDate={targets.endOfYear.startDate}
          targetDate={targets.endOfYear.targetDate}
          currentTime={currentTime}
          remaining={targets.endOfYear.remaining}
          progressMetrics={targets.endOfYear.progressMetrics}
          titleUnits={["months", "days"]}
        />
        <TimeCard
          title={t.view.endOfMonth.title}
          startDate={targets.endOfMonth.startDate}
          targetDate={targets.endOfMonth.targetDate}
          currentTime={currentTime}
          remaining={targets.endOfMonth.remaining}
          progressMetrics={targets.endOfMonth.progressMetrics}
          titleUnits={["days"]}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/settings"
          search={{ s: encodeConfig(config) }}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-11 rounded-full border-foreground bg-transparent px-5",
          )}
        >
          {t.view.settingsButton}
        </Link>
        <ShareLinkButton />
      </div>
    </div>
  );
}
