export type SocialNetwork = "linkedin" | "instagram" | "facebook" | "youtube";

export type CaseStudy = {
  id: string;
  sector: string;
  challenge: string;
  scope: string;
  solution: string;
  image?: { src: string; alt: string; width: number; height: number };
  results?: string;
};

export type JobOpening = {
  id: string;
  title: string;
  location: string;
  description: string;
  applyUrl?: string;
  applyEmail?: string;
};

export const siteConfig = {
  name: "Nextora Robotics Corp.",
  shortName: "Nextora Robotics",
  slogan: "Engineering the Next Era.",
  description:
    "Florida-based engineering and technology company specializing in industrial automation, robotics integration, artificial intelligence, and advanced manufacturing.",
  logo: null as { src: string; alt: string; width: number; height: number } | null,
  faviconNote: "Temporary typographic mark used until the official logo is supplied.",
  officialUrl: null as string | null,
  engineeringEmail: null as string | null,
  commercialEmail: null as string | null,
  technicalEmail: null as string | null,
  hrEmail: null as string | null,
  hrUrl: null as string | null,
  whatsappE164: null as string | null,
  scheduleUrl: null as string | null,
  social: {
    linkedin: null as string | null,
    instagram: null as string | null,
    facebook: null as string | null,
    youtube: null as string | null,
  },
  defaultLocale: "en-US",
  plannedLocales: ["pt-BR", "es"] as const,
  completeLocales: ["en-US"] as const,
  legal: {
    privacyApproved: false,
    termsApproved: false,
    privacyTitle: "Privacy Notice",
    termsTitle: "Terms",
    privacyBody: null as string | null,
    termsBody: null as string | null,
    dataUseNotice:
      "Information you submit is used to respond to your engineering or commercial request. Please do not include confidential drawings or credentials.",
    dataUseNoticeApproved: false,
  },
  cases: [] as CaseStudy[],
  openings: [] as JobOpening[],
  showCamalyCredit: false,
  locationLabel: "Florida, United States",
};

export function isOfficialUrl(value: string | null): value is string {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function isEmail(value: string | null): value is string {
  return Boolean(value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
}

export function isE164(value: string | null): value is string {
  return Boolean(value && /^\+[1-9]\d{7,14}$/.test(value));
}

export function whatsappHref(value: string | null): string | null {
  if (!isE164(value)) return null;
  return `https://wa.me/${value.slice(1)}`;
}

export function officialSocialLinks() {
  const order: SocialNetwork[] = ["linkedin", "instagram", "facebook", "youtube"];
  return order
    .map((network) => ({ network, href: siteConfig.social[network] }))
    .filter((item): item is { network: SocialNetwork; href: string } => isOfficialUrl(item.href));
}

export function showLanguageSelector() {
  return siteConfig.completeLocales.length >= 2;
}

export function hasApprovedCases() {
  return siteConfig.cases.length > 0;
}

export function hasHrChannel() {
  return isEmail(siteConfig.hrEmail) || isOfficialUrl(siteConfig.hrUrl);
}
