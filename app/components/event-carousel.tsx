"use client";

import Image from "next/image";

type EventItem = {
  title: string;
  context: string;
  image: string;
  imageAlt: string;
};

type EventCarouselProps = {
  events: readonly EventItem[];
  controls: {
    label: string;
  };
};

export function EventCarousel({ events, controls }: EventCarouselProps) {
  return (
    <div className="event-carousel" aria-label={controls.label}>
      <div className="event-carousel-viewport">
        <div className="event-carousel-track">
          {[0, 1].map((groupIndex) => (
            <div
              className="event-carousel-group"
              key={groupIndex}
              aria-hidden={groupIndex === 1 ? "true" : undefined}
            >
              {events.map((event) => (
                <figure className="event-slide" key={`${groupIndex}-${event.image}`}>
                  <Image
                    src={event.image}
                    alt={groupIndex === 0 ? event.imageAlt : ""}
                    fill
                    sizes="(max-width: 560px) 78vw, (max-width: 1000px) 46vw, 32vw"
                  />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
