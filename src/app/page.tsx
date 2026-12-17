import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { ContactCta } from "@/components/ContactCta";
import { ContactIntentProvider } from "@/components/ContactIntent";
import { PaintLine } from "@/components/PaintLine";
import { Reveal } from "@/components/Reveal";
import { Projects } from "@/components/Projects";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  hasHrChannel,
  isEmail,
  isOfficialUrl,
  siteConfig,
  whatsappHref,
} from "@/config/site";
import { getCopy } from "@/content";

const copy = getCopy();

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  description: siteConfig.description,
  slogan: siteConfig.slogan,
  address: {
    "@type": "PostalAddress",
    addressRegion: "FL",
    addressCountry: "US",
  },
  ...(isOfficialUrl(siteConfig.officialUrl) ? { url: siteConfig.officialUrl } : {}),
  ...(isEmail(siteConfig.commercialEmail) ? { email: siteConfig.commercialEmail } : {}),
};

export default function HomePage() {
  const whatsapp = whatsappHref(siteConfig.whatsappE164);

  return (
    <ContactIntentProvider>
      <a className="skip-link" href="#main">
        {copy.skip}
      </a>
      <Header />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />

        <section id="home" className="hero">
          <picture>
            <source media="(max-width: 767px)" srcSet="/images/hero-mobile.webp" width={900} height={1400} />
            <img
              className="hero-image"
              src="/images/hero-desktop.webp"
              alt={copy.hero.imageAlt}
              width={1920}
              height={1204}
              fetchPriority="high"
            />
          </picture>
          <div className="hero-shade" />
          <div className="container hero-content">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1>{copy.hero.title}</h1>
            <p className="hero-lead">{copy.hero.subtitle}</p>
            <div className="hero-actions">
              <ContactCta className="btn btn-primary" intent="Discuss Your Project">
                {copy.hero.primary}
              </ContactCta>
              <a className="btn btn-secondary" href="#solutions">
                {copy.hero.secondary}
              </a>
            </div>
            <p className="image-caption">{copy.hero.imageCaption}</p>
          </div>
        </section>

        <div className="hero-band">
          <div className="container hero-band-inner">
            {copy.hero.anchors.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <PaintLine />

        <section id="solutions" className="section">
          <div className="container">
            <div className="section-intro">
              <h2>{copy.solutions.title}</h2>
              <p>{copy.solutions.intro}</p>
            </div>
            <div className="solution-list">
              {copy.solutions.groups.map((group, index) => (
                <article
                  key={group.id}
                  id={group.id}
                  className={`solution-block ${index % 2 === 1 ? "reverse" : ""}`}
                >
                  <div className="solution-copy">
                    <p className="eyebrow">0{index + 1}</p>
                    <h3>{group.title}</h3>
                    <ul className="service-list">
                      {group.services.map((service) => (
                        <li key={service.title}>
                          <h4>{service.title}</h4>
                          <p>{service.description}</p>
                        </li>
                      ))}
                    </ul>
                    <ContactCta className="btn btn-primary" intent="Discuss Your Project" service={group.title}>
                      {copy.solutions.discuss}
                    </ContactCta>
                  </div>
                  <figure className="solution-media">
                    <Image
                      src={group.image.src}
                      alt={group.image.alt}
                      width={group.image.width}
                      height={group.image.height}
                      className="media"
                    />
                    <figcaption>Illustrative image.</figcaption>
                  </figure>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="industries" className="section section-alt">
          <div className="container">
            <div className="section-intro">
              <h2>{copy.industriesSection.title}</h2>
            </div>
            <div className="industry-grid">
              {copy.industriesSection.items.map((item) => (
                <article className="card industry-card" key={item.title}>
                  <i className={`bi ${item.icon}`} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p className="example-label">{copy.industriesSection.exampleLabel}</p>
                  <p>{item.examples}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="capabilities" className="section section-light">
          <div className="container">
            <div className="section-intro">
              <h2>{copy.capabilities.title}</h2>
              <p>{copy.capabilities.intro}</p>
            </div>
            <div className="capability-layout">
              <figure className="capability-media">
                <Image
                  src={copy.capabilities.image.src}
                  alt={copy.capabilities.image.alt}
                  width={copy.capabilities.image.width}
                  height={copy.capabilities.image.height}
                  className="media"
                />
                <figcaption>Illustrative image.</figcaption>
              </figure>
              <ol className="level-list">
                {copy.capabilities.levels.map((level, index) => (
                  <li key={level.title}>
                    <span>0{index + 1}</span>
                    <div>
                      <h3>{level.title}</h3>
                      <p>{level.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <h3 className="steps-title">{copy.capabilities.stepsTitle}</h3>
            <ol className="step-list">
              {copy.capabilities.steps.map((step) => (
                <li key={step.title}>
                  <h4>{step.title}</h4>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Projects />

        <section id="examples" className="section">
          <div className="container">
            <div className="section-intro">
              <h2>{copy.examples.title}</h2>
              <p>{copy.examples.intro}</p>
            </div>
            <div className="example-grid">
              {copy.examples.items.map((item) => (
                <article className="card example-card" key={item.title}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="media"
                  />
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                  <p className="image-caption">Illustrative image.</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section section-alt">
          <div className="container about-layout">
            <div>
              <h2>{copy.about.title}</h2>
              <p>{copy.about.body}</p>
              <p>{copy.about.complement}</p>
              <ContactCta className="btn btn-primary" intent="Contact Engineering">
                {copy.about.cta}
              </ContactCta>
            </div>
            <figure>
              <Image
                src={copy.about.image.src}
                alt={copy.about.image.alt}
                width={copy.about.image.width}
                height={copy.about.image.height}
                className="media"
              />
              <figcaption>Illustrative image.</figcaption>
            </figure>
          </div>
        </section>

        <section id="careers" className="section">
          <div className="container careers-block">
            <h2>{copy.careers.title}</h2>
            <p>{copy.careers.intro}</p>
            {siteConfig.openings.length > 0 ? (
              <div className="opening-list">
                {siteConfig.openings.map((opening) => (
                  <article className="card" key={opening.id}>
                    <h3>{opening.title}</h3>
                    <p>{opening.location}</p>
                    <p>{opening.description}</p>
                    {opening.applyUrl ? (
                      <a className="btn btn-primary" href={opening.applyUrl}>
                        {copy.careers.apply}
                      </a>
                    ) : opening.applyEmail ? (
                      <a className="btn btn-primary" href={`mailto:${opening.applyEmail}`}>
                        {copy.careers.apply}
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : hasHrChannel() ? (
              <a
                className="btn btn-primary"
                href={siteConfig.hrUrl ?? `mailto:${siteConfig.hrEmail}`}
              >
                {copy.careers.express}
              </a>
            ) : (
              <p className="empty-note">{copy.careers.empty}</p>
            )}
          </div>
        </section>

        <section id="contact" className="section section-alt">
          <div className="container">
            <div className="section-intro">
              <h2>{copy.contact.title}</h2>
              <p>{copy.contact.intro}</p>
            </div>
            <div className="contact-layout">
              <aside className="contact-channels">
                <h3>{copy.contact.channelsTitle}</h3>
                <p>{copy.contact.location}</p>
                {isEmail(siteConfig.commercialEmail) ? (
                  <p>
                    {copy.contact.commercial}:{" "}
                    <a href={`mailto:${siteConfig.commercialEmail}`}>{siteConfig.commercialEmail}</a>
                  </p>
                ) : null}
                {isEmail(siteConfig.engineeringEmail) ? (
                  <p>
                    {copy.contact.engineering}:{" "}
                    <a href={`mailto:${siteConfig.engineeringEmail}`}>{siteConfig.engineeringEmail}</a>
                  </p>
                ) : null}
                {isEmail(siteConfig.technicalEmail) ? (
                  <p>
                    {copy.contact.engineering}:{" "}
                    <a href={`mailto:${siteConfig.technicalEmail}`}>{siteConfig.technicalEmail}</a>
                  </p>
                ) : null}
                {whatsapp ? (
                  <p>
                    <a href={whatsapp} target="_blank" rel="noreferrer">
                      WhatsApp
                    </a>
                  </p>
                ) : null}
                {isOfficialUrl(siteConfig.scheduleUrl) ? (
                  <p>
                    <a href={siteConfig.scheduleUrl}>{copy.contact.schedule}</a>
                  </p>
                ) : (
                  <ContactCta className="text-link" intent="Technical Consultation">
                    {copy.contact.requestConsult}
                  </ContactCta>
                )}
              </aside>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Reveal />
      <WhatsAppButton />
    </ContactIntentProvider>
  );
}
