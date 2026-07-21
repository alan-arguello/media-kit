"use client";

import { useState } from "react";
import { BarChart3, UsersRound } from "lucide-react";

type ChartItem = {
  name: string;
  value: number;
  display: string;
};

type ReachChartProps = {
  content: {
    label: string;
    tabs: {
      linkedin: string;
      audience: string;
    };
    linkedinTitle: string;
    linkedinDescription: string;
    audienceTitle: string;
    audienceDescription: string;
    linkedinItems: readonly ChartItem[];
    audienceItems: readonly ChartItem[];
  };
};

export function ReachChart({ content }: ReachChartProps) {
  const [view, setView] = useState<"linkedin" | "audience">("linkedin");
  const items = view === "linkedin" ? content.linkedinItems : content.audienceItems;
  const max = Math.max(...items.map((item) => item.value));
  const title = view === "linkedin" ? content.linkedinTitle : content.audienceTitle;
  const description =
    view === "linkedin" ? content.linkedinDescription : content.audienceDescription;

  return (
    <div className="reach-chart" aria-label={content.label}>
      <div className="chart-toolbar" role="tablist" aria-label={content.label}>
        <button
          type="button"
          role="tab"
          aria-selected={view === "linkedin"}
          className={view === "linkedin" ? "is-active" : undefined}
          onClick={() => setView("linkedin")}
        >
          <BarChart3 aria-hidden="true" size={16} />
          {content.tabs.linkedin}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === "audience"}
          className={view === "audience" ? "is-active" : undefined}
          onClick={() => setView("audience")}
        >
          <UsersRound aria-hidden="true" size={16} />
          {content.tabs.audience}
        </button>
      </div>

      <div className="chart-copy" aria-live="polite">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <span>{view === "linkedin" ? "3,598,698" : "514,967"}</span>
      </div>

      <div className="bar-chart" role="tabpanel">
        {items.map((item, index) => {
          const width = (item.value / max) * 100;

          return (
            <div className="bar-row" key={item.name}>
              <div className="bar-meta">
                <span>{item.name}</span>
                <strong>{item.display}</strong>
              </div>
              <div className="bar-track" aria-hidden="true">
                <span
                  className={`bar-fill bar-fill-${index + 1}`}
                  style={{ width: `${width}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
