import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getCopy } from "@/content";

const copy = getCopy();

export function Projects() {
  if (siteConfig.cases.length === 0) return null;

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>{copy.projects.title}</h2>
        <div className="case-list">
          {siteConfig.cases.map((item) => (
            <article className="card" key={item.id}>
              <p className="eyebrow">{item.sector}</p>
              {item.image ? (
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  className="media"
                />
              ) : null}
              <details>
                <summary>{copy.projects.details}</summary>
                <h3>{copy.projects.challenge}</h3>
                <p>{item.challenge}</p>
                <h3>{copy.projects.scope}</h3>
                <p>{item.scope}</p>
                <h3>{copy.projects.solution}</h3>
                <p>{item.solution}</p>
                {item.results ? (
                  <>
                    <h3>{copy.projects.results}</h3>
                    <p>{item.results}</p>
                  </>
                ) : null}
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
