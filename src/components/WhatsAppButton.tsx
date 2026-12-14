import { whatsappHref, siteConfig } from "@/config/site";

export function WhatsAppButton() {
  const href = whatsappHref(siteConfig.whatsappE164);
  if (!href) return null;

  return (
    <a className="whatsapp-float" href={href} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <i className="bi bi-whatsapp" aria-hidden="true" />
    </a>
  );
}
