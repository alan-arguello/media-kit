import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  Check,
  Globe2,
  Mail,
  MapPin,
  Menu,
  Play,
} from "lucide-react";
import { contactEmail, type PartnerPageContent } from "../content";
import { createStructuredData } from "../seo";
import { CityBreakdown } from "./city-breakdown";
import { DocumentLanguage } from "./document-language";
import { EventCarousel } from "./event-carousel";
import { ReachChart } from "./reach-chart";

function getContactHref(content: PartnerPageContent, packageName?: string) {
  const subject = `Partnership · Back to the Future Summit 2026`;
  const body = packageName
    ? content.partnerships.mailBody.replace("{package}", packageName)
    : "";

  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;
}

export function PartnerPage({ content }: { content: PartnerPageContent }) {
  const contactHref = getContactHref(content);
  const structuredData = createStructuredData(content.locale, content);

  return (
    <main id="top">
      <DocumentLanguage locale={content.locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="hero">
        <Image
          className="hero-image"
          src="/images/hero-san-francisco-ascii.webp"
          alt={content.hero.imageAlt}
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-scrim" />

        <header className="site-header">
          <a className="brand" href="#top" aria-label={content.nav.home}>
            <span>Torrenegra & Co</span>
            <span>{content.brand}</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#room">{content.nav.room}</a>
            <a href="#team">{content.nav.team}</a>
            <a href="#reach">{content.nav.reach}</a>
            <a href="#proof">{content.nav.proof}</a>
            <a href="#partnerships">{content.nav.partnerships}</a>
          </nav>

          <div className="header-actions">
            <Link className="language-switch" href={content.languageHref}>
              <Globe2 aria-hidden="true" size={15} />
              {content.languageName}
            </Link>
            <a className="header-cta" href={contactHref}>
              {content.nav.contact}
            </a>
            <details className="mobile-menu">
              <summary aria-label={content.nav.menu}>
                <Menu aria-hidden="true" size={21} />
              </summary>
              <nav aria-label="Mobile navigation">
                <a href="#room">{content.nav.room}</a>
                <a href="#team">{content.nav.team}</a>
                <a href="#reach">{content.nav.reach}</a>
                <a href="#proof">{content.nav.proof}</a>
                <a href="#partnerships">{content.nav.partnerships}</a>
                <Link href={content.languageHref}>{content.languageName}</Link>
                <a href={contactHref}>{content.nav.contact}</a>
              </nav>
            </details>
          </div>
        </header>

        <div className="hero-content section-shell">
          <div className="hero-meta">
            <span>
              <CalendarDays aria-hidden="true" size={16} />
              {content.hero.date}
            </span>
            <span>
              <MapPin aria-hidden="true" size={16} />
              {content.hero.location}
            </span>
          </div>
          <h1>{content.hero.title}</h1>
          <p>{content.hero.description}</p>
          <div className="hero-actions">
            <a className="primary-cta" href="#partnerships">
              {content.hero.primaryCta}
              <ArrowDown aria-hidden="true" size={18} />
            </a>
            <a className="secondary-cta" href={contactHref}>
              <Mail aria-hidden="true" size={17} />
              {contactEmail}
            </a>
          </div>
        </div>

        <div className="hero-foot section-shell">
          <span>{content.hero.footLeft}</span>
          <span>{content.hero.footRight}</span>
        </div>
      </section>

      <section className="room section-shell" id="room">
        <div className="split-heading room-heading">
          <p className="section-index">{content.room.index}</p>
          <h2>{content.room.title}</h2>
          <p>{content.room.description}</p>
        </div>

        <div className="room-composition">
          <div className="room-image">
            <Image
              src="/images/napa-summit-room.webp"
              alt={content.room.imageAlt}
              fill
              sizes="(max-width: 820px) 100vw, 48vw"
            />
            <div className="room-image-note">
              <strong>70</strong>
              <span>{content.room.capacity}</span>
            </div>
          </div>
          <div className="audience-list">
            {content.room.profiles.map((profile) => (
              <article key={profile.number}>
                <span>{profile.number}</span>
                <div>
                  <h3>{profile.title}</h3>
                  <p>{profile.detail}</p>
                </div>
              </article>
            ))}
            <p className="curation-note">{content.room.note}</p>
          </div>
        </div>
      </section>

      <section className="team-section" id="team">
        <div className="section-shell">
          <div className="team-heading">
            <p className="section-index">{content.team.index}</p>
            <h2>{content.team.title}</h2>
            <p>{content.team.description}</p>
          </div>

          <div className="team-grid">
            {content.team.people.map((person) => (
              <article className="person" key={person.name}>
                <div className="person-photo">
                  <Image
                    src={person.image}
                    alt={person.imageAlt}
                    fill
                    sizes="(max-width: 760px) 100vw, 50vw"
                  />
                </div>
                <div className="person-copy">
                  <span>{person.role}</span>
                  <h3>{person.name}</h3>
                  <p>{person.bio}</p>
                  <div className="person-credentials">
                    {person.credentials.map((credential) => (
                      <span key={credential}>{credential}</span>
                    ))}
                  </div>
                  <div className="person-logo-block">
                    <span>{person.logoLabel}</span>
                    <div className="person-logos">
                      {person.logos.map((logo) => (
                        <div
                          className={`person-logo${"invert" in logo && logo.invert ? " person-logo-invert" : ""}`}
                          key={logo.name}
                          title={logo.name}
                        >
                          <Image
                            src={logo.src}
                            alt={logo.name}
                            fill
                            sizes="96px"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <a href={person.href} target="_blank" rel="noreferrer">
                    {person.linkLabel}
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="brand-equity">
            <div className="brand-equity-copy">
              <span>{content.team.brandEquity.label}</span>
              <h3>{content.team.brandEquity.title}</h3>
              <p>{content.team.brandEquity.description}</p>
            </div>
            <div className="brand-equity-signals">
              {content.team.brandEquity.signals.map((signal, index) => (
                <div key={signal}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{signal}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="reach" id="reach">
        <div className="reach-shell section-shell">
          <div className="split-heading reach-heading">
            <p className="section-index">{content.reach.index}</p>
            <h2>{content.reach.title}</h2>
            <p>{content.reach.description}</p>
          </div>

          <div className="reach-primary-stats">
            {content.reach.metrics.map((metric) => (
              <article key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </article>
            ))}
          </div>

          <div className="reach-story">
            <div className="reach-insight">
              <h3>{content.reach.insightTitle}</h3>
              <p>{content.reach.insight}</p>
            </div>
            <ReachChart content={content.reach.chart} />
          </div>

          <div className="geography">
            <div>
              <h3>{content.reach.geographyTitle}</h3>
              <p>{content.reach.geographyDescription}</p>
            </div>
            <CityBreakdown content={content.reach.geographyChart} />
          </div>

          <p className="data-note">{content.reach.note}</p>
        </div>
      </section>

      <section className="proof section-shell" id="proof">
        <div className="split-heading proof-heading">
          <p className="section-index">{content.proof.index}</p>
          <h2>{content.proof.title}</h2>
          <p>{content.proof.description}</p>
        </div>

        <EventCarousel events={content.proof.events} controls={content.proof.carousel} />

        <div className="video-intro">
          <h3>{content.proof.videosTitle}</h3>
          <p>{content.proof.videosDescription}</p>
        </div>

        <div className="proof-grid">
          {content.proof.videos.map((event) => (
            <article
              className="video-story"
              key={event.href}
            >
              <div className="video-image">
                {"embedUrl" in event ? (
                  <iframe
                    src={event.embedUrl}
                    title={event.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <>
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="(max-width: 760px) 100vw, 50vw"
                    />
                    <span className="play-button" aria-hidden="true">
                      <Play size={19} fill="currentColor" />
                    </span>
                  </>
                )}
              </div>
              <div className="video-copy">
                <span>{event.metric}</span>
                <h3>{event.title}</h3>
                <p>{event.context}</p>
                <a href={event.href} target="_blank" rel="noreferrer">
                  {event.action}
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="proof-strip">
          <div className="proof-photo">
            <Image
              src="/images/summit-event.webp"
              alt={content.proof.featureAlt}
              fill
              sizes="(max-width: 820px) 100vw, 46vw"
            />
          </div>
          <div className="proof-strip-copy">
            <span>{content.proof.featureKicker}</span>
            <h3>{content.proof.featureTitle}</h3>
            <p>{content.proof.featureDescription}</p>
          </div>
        </div>
      </section>

      <section className="value-flow">
        <div className="value-shell section-shell">
          <div className="value-heading">
            <p className="section-index">{content.value.index}</p>
            <h2>{content.value.title}</h2>
          </div>
          <div className="value-stages">
            {content.value.stages.map((stage) => (
              <article key={stage.timing}>
                <span>{stage.timing}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="partnerships section-shell" id="partnerships">
        <div className="split-heading partnership-heading">
          <p className="section-index">{content.partnerships.index}</p>
          <h2>{content.partnerships.title}</h2>
          <p>{content.partnerships.description}</p>
        </div>

        <div className="package-grid">
          {content.partnerships.packages.map((item) => {
            const isFeatured = "featured" in item && item.featured;

            return (
              <article className={`package package-${item.id}`} key={item.id}>
                {isFeatured ? (
                  <span className="package-featured">{content.partnerships.featured}</span>
                ) : null}
                <div className="package-top">
                  <div>
                    <span>{item.role}</span>
                    <h3>{item.name}</h3>
                  </div>
                  <strong>{item.price}</strong>
                </div>
                <p className="package-description">{item.description}</p>
                <ul>
                  {item.benefits.map((benefit) => (
                    <li key={benefit}>
                      <Check aria-hidden="true" size={15} />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <a href={getContactHref(content, item.name)}>
                  {content.partnerships.action} {item.name}
                  <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              </article>
            );
          })}
        </div>

        <div className="package-note">
          <strong>{content.partnerships.important}</strong>
          <p>{content.partnerships.note}</p>
        </div>
      </section>

      <section className="faq section-shell">
        <div className="faq-heading">
          <p className="section-index">{content.faq.index}</p>
          <h2>{content.faq.title}</h2>
        </div>
        <div className="faq-list">
          {content.faq.items.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="closing">
        <Image
          src="/images/closing-ascii.jpg"
          alt={content.closing.imageAlt}
          fill
          sizes="100vw"
        />
        <div className="closing-wash" />
        <div className="closing-content section-shell">
          <span>{content.closing.kicker}</span>
          <h2>{content.closing.title}</h2>
          <a href={contactHref}>
            {content.closing.action} {contactEmail}
            <ArrowUpRight aria-hidden="true" size={19} />
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <span>Torrenegra & Co</span>
        <span>{content.footer}</span>
      </footer>
    </main>
  );
}
