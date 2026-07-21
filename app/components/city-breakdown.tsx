"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

type CityItem = {
  name: string;
  value: number;
};

type CityTab = {
  id: string;
  label: string;
  title: string;
  description: string;
  items: readonly CityItem[];
};

type CityBreakdownProps = {
  content: {
    label: string;
    tabs: readonly CityTab[];
  };
};

export function CityBreakdown({ content }: CityBreakdownProps) {
  const [activeId, setActiveId] = useState(content.tabs[0].id);
  const active = content.tabs.find((tab) => tab.id === activeId) ?? content.tabs[0];
  const max = Math.max(...active.items.map((item) => item.value));

  return (
    <div className="city-breakdown" aria-label={content.label}>
      <div className="city-tabs" role="tablist" aria-label={content.label}>
        {content.tabs.map((tab) => (
          <button
            type="button"
            role="tab"
            aria-selected={active.id === tab.id}
            className={active.id === tab.id ? "is-active" : undefined}
            key={tab.id}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="city-chart-copy" aria-live="polite">
        <span className="city-chart-icon" aria-hidden="true">
          <MapPin size={17} />
        </span>
        <div>
          <h4>{active.title}</h4>
          <p>{active.description}</p>
        </div>
      </div>

      <div className="city-bars" role="tabpanel">
        {active.items.map((item) => (
          <div className="city-bar-row" key={item.name}>
            <div className="city-bar-meta">
              <span>{item.name}</span>
              <strong>{item.value}%</strong>
            </div>
            <div className="city-bar-track" aria-hidden="true">
              <span style={{ width: `${(item.value / max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
