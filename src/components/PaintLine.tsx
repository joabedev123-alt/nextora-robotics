import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { getCopy } from "@/content";

const copy = getCopy().paint;

/** Drop a real photo at public/images/paint-robot.(webp|jpg|jpeg|png) and it replaces the illustration. */
function findPhoto() {
  for (const ext of ["webp", "jpg", "jpeg", "png"]) {
    const file = `paint-robot.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", "images", file))) return `/images/${file}`;
  }
  return null;
}

function PaintCell() {
  return (
    <svg className="paint-svg" viewBox="0 0 640 360" role="img" aria-label={copy.visualAlt}>
      <defs>
        <linearGradient id="pv-car" x1="0" x2="1">
          <stop offset="0" stopColor="#1a56c4" />
          <stop offset="0.55" stopColor="#12b5e5" />
          <stop offset="1" stopColor="#ff6b2c" />
        </linearGradient>
        <linearGradient id="pv-spray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9a5c" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ff9a5c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pv-floor" x1="0" x2="1">
          <stop offset="0" stopColor="#152338" />
          <stop offset="1" stopColor="#0c1728" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#pv-floor)" />
      <g className="pv-grid" stroke="#408aff" strokeOpacity="0.12">
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={i} x1={i * 42} y1="0" x2={i * 42} y2="360" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1="0" y1={i * 42} x2="640" y2={i * 42} />
        ))}
      </g>
      <rect x="0" y="300" width="640" height="14" fill="#0a111d" />
      <g className="pv-conveyor" stroke="#408aff" strokeOpacity="0.5">
        {Array.from({ length: 22 }).map((_, i) => (
          <line key={i} x1={i * 32} y1="300" x2={i * 32 - 10} y2="314" />
        ))}
      </g>
      <g className="pv-car">
        <path
          d="M110 280 L140 280 Q150 250 182 250 Q214 250 224 280 L388 280 Q398 250 430 250 Q462 250 472 280 L520 280 Q536 280 536 262 L530 236 Q526 228 512 224 L452 214 L408 178 Q398 170 384 170 L262 170 Q248 170 238 180 L204 214 L136 224 Q122 228 118 238 L106 264 Q104 280 110 280Z"
          fill="url(#pv-car)"
        />
        <path d="M252 182 L226 214 L330 214 L330 182Z M342 182 L342 214 L420 214 L390 182Z" fill="#0c1728" fillOpacity="0.55" />
        <circle cx="182" cy="282" r="22" fill="#080d16" stroke="#b8c5d6" strokeWidth="3" />
        <circle cx="430" cy="282" r="22" fill="#080d16" stroke="#b8c5d6" strokeWidth="3" />
      </g>
      <g className="pv-robot">
        <rect x="285" y="0" width="70" height="18" fill="#243044" />
        <g className="pv-arm">
          <rect x="311" y="14" width="18" height="86" rx="9" fill="#b8c5d6" />
          <circle cx="320" cy="104" r="14" fill="#f5f8fc" stroke="#ff6b2c" strokeWidth="4" />
          <g className="pv-forearm">
            <rect x="312" y="104" width="16" height="64" rx="8" fill="#f5f8fc" />
            <rect x="306" y="162" width="28" height="12" rx="4" fill="#ff6b2c" />
            <path className="pv-spray" d="M312 174 L328 174 L372 258 L268 258Z" fill="url(#pv-spray)" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export function PaintLine() {
  const photo = findPhoto();
  return (
    <section id="paint" className="section paint-section">
      <div className="container">
        <div className="paint-top">
          <div className="paint-lead">
            <p className="eyebrow eyebrow-hot">{copy.eyebrow}</p>
            <h2>{copy.title}</h2>
            <p>{copy.intro}</p>
            <ul className="badge-list" aria-label="Capabilities">
              {copy.badges.map((badge) => (
                <li key={badge}>{badge}</li>
              ))}
            </ul>
          </div>
          <figure className="paint-visual">
            {photo ? (
              <Image
                src={photo}
                alt={copy.photoAlt}
                width={1400}
                height={934}
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="paint-photo"
              />
            ) : (
              <PaintCell />
            )}
          </figure>
        </div>

        <h3 className="paint-subtitle">{copy.servicesTitle}</h3>
        <div className="paint-grid">
          {copy.services.map((service, index) => (
            <article className="paint-card" key={service.title}>
              <span className="paint-index">0{index + 1}</span>
              <i className={`bi ${service.icon}`} aria-hidden="true" />
              <h4>{service.title}</h4>
              <p>{service.description}</p>
            </article>
          ))}
        </div>

        <h3 className="paint-subtitle">{copy.flowTitle}</h3>
        <ol className="flow-list">
          {copy.flow.map((step, index) => (
            <li className="flow-step" key={step.title}>
              <span>{index + 1}</span>
              <h4>{step.title}</h4>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
        <p className="paint-note">
          <i className="bi bi-shield-check" aria-hidden="true" /> {copy.note}
        </p>
      </div>
    </section>
  );
}
