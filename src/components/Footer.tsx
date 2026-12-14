import {
  hasApprovedCases,
  isEmail,
  officialSocialLinks,
  siteConfig,
} from "@/config/site";
import { getCopy } from "@/content";
import { ContactCta } from "./ContactCta";
import { Year } from "./Year";

const copy = getCopy();

const socialIcon: Record<string, string> = {
  linkedin: "bi-linkedin",
  instagram: "bi-instagram",
  facebook: "bi-facebook",
  youtube: "bi-youtube",
};

const socialLabel: Record<string, string> = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
};

export function Footer() {
  const socials = officialSocialLinks();
  const showProjects = hasApprovedCases();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">{siteConfig.name}</p>
          <p className="footer-slogan">{siteConfig.slogan}</p>
          <p>{copy.footer.blurb}</p>
        </div>
        <div>
          <h2 className="footer-heading">{copy.footer.solutions}</h2>
          <ul>
            {copy.solutions.groups.map((group) => (
              <li key={group.id}>
                <a href={`#${group.id}`}>{group.title}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footer-heading">{copy.footer.company}</h2>
          <ul>
            <li>
              <a href="#industries">{copy.nav.industries}</a>
            </li>
            <li>
              <a href="#capabilities">{copy.nav.capabilities}</a>
            </li>
            {showProjects ? (
              <li>
                <a href="#projects">{copy.nav.projects}</a>
              </li>
            ) : null}
            <li>
              <a href="#about">{copy.nav.about}</a>
            </li>
            <li>
              <a href="#careers">{copy.nav.careers}</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="footer-heading">{copy.footer.contact}</h2>
          <p>{siteConfig.locationLabel}</p>
          {isEmail(siteConfig.commercialEmail) ? (
            <p>
              <a href={`mailto:${siteConfig.commercialEmail}`}>{siteConfig.commercialEmail}</a>
            </p>
          ) : null}
          <p>
            <ContactCta intent="Technical Consultation">{copy.footer.technical}</ContactCta>
          </p>
          {socials.length > 0 ? (
            <ul className="social-list">
              {socials.map((item) => (
                <li key={item.network}>
                  <a href={item.href} rel="noreferrer" target="_blank" aria-label={socialLabel[item.network]}>
                    <i className={`bi ${socialIcon[item.network]}`} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
      <div className="container footer-bottom">
        <p>
          © <Year /> {siteConfig.name}
        </p>
        <div className="footer-legal">
          {siteConfig.legal.privacyApproved && siteConfig.legal.privacyBody ? (
            <a href="#privacy">{siteConfig.legal.privacyTitle}</a>
          ) : null}
          {siteConfig.legal.termsApproved && siteConfig.legal.termsBody ? (
            <a href="#terms">{siteConfig.legal.termsTitle}</a>
          ) : null}
          <a href="#home">{copy.footer.backToTop}</a>
        </div>
      </div>
      {siteConfig.showCamalyCredit ? <p className="container camaly-credit">Camaly</p> : null}
      {siteConfig.legal.privacyApproved && siteConfig.legal.privacyBody ? (
        <section id="privacy" className="container legal-block">
          <h2>{siteConfig.legal.privacyTitle}</h2>
          <p>{siteConfig.legal.privacyBody}</p>
        </section>
      ) : null}
      {siteConfig.legal.termsApproved && siteConfig.legal.termsBody ? (
        <section id="terms" className="container legal-block">
          <h2>{siteConfig.legal.termsTitle}</h2>
          <p>{siteConfig.legal.termsBody}</p>
        </section>
      ) : null}
    </footer>
  );
}
