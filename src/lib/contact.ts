import { industries, requestTypes, serviceOptions } from "@/content/en";

export const MAX_PAYLOAD_BYTES = 16_384;

export type ContactPayload = {
  fullName: string;
  workEmail: string;
  company: string;
  requestType: string;
  projectDescription: string;
  phone: string;
  industry: string;
  serviceOfInterest: string;
  projectLocation: string;
  targetTimeline: string;
  website: string;
  startedAt: number;
};

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const limits = {
  fullName: 120,
  workEmail: 160,
  company: 160,
  projectDescription: 4000,
  phone: 40,
  projectLocation: 160,
  targetTimeline: 80,
} as const;

function text(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max + 1);
}

export function normalizePayload(input: unknown): ContactPayload {
  const data = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  return {
    fullName: text(data.fullName, limits.fullName),
    workEmail: text(data.workEmail, limits.workEmail),
    company: text(data.company, limits.company),
    requestType: text(data.requestType, 80),
    projectDescription: text(data.projectDescription, limits.projectDescription),
    phone: text(data.phone, limits.phone),
    industry: text(data.industry, 80),
    serviceOfInterest: text(data.serviceOfInterest, 120),
    projectLocation: text(data.projectLocation, limits.projectLocation),
    targetTimeline: text(data.targetTimeline, limits.targetTimeline),
    website: text(data.website, 200),
    startedAt: typeof data.startedAt === "number" ? data.startedAt : Number(data.startedAt) || 0,
  };
}

export function validatePayload(payload: ContactPayload): FieldErrors {
  const errors: FieldErrors = {};

  if (payload.fullName.length < 2 || payload.fullName.length > limits.fullName) {
    errors.fullName = "Enter your full name.";
  }
  if (
    payload.workEmail.length > limits.workEmail ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.workEmail)
  ) {
    errors.workEmail = "Enter a valid work email.";
  }
  if (payload.company.length < 2 || payload.company.length > limits.company) {
    errors.company = "Enter your company name.";
  }
  if (!requestTypes.includes(payload.requestType as (typeof requestTypes)[number])) {
    errors.requestType = "Select a request type.";
  }
  if (payload.projectDescription.length < 10 || payload.projectDescription.length > limits.projectDescription) {
    errors.projectDescription = "Describe the project in at least 10 characters.";
  }
  if (payload.phone && (payload.phone.length > limits.phone || !/^[+\d][\d\s().-]{6,39}$/.test(payload.phone))) {
    errors.phone = "Enter a valid phone number or leave this field blank.";
  }
  if (payload.industry && !industries.includes(payload.industry as (typeof industries)[number])) {
    errors.industry = "Select an industry from the list.";
  }
  if (
    payload.serviceOfInterest &&
    !serviceOptions.includes(payload.serviceOfInterest as (typeof serviceOptions)[number])
  ) {
    errors.serviceOfInterest = "Select a service from the list.";
  }
  if (payload.projectLocation.length > limits.projectLocation) {
    errors.projectLocation = "Use a shorter project location.";
  }
  if (payload.targetTimeline.length > limits.targetTimeline) {
    errors.targetTimeline = "Use a shorter timeline.";
  }

  return errors;
}

export function isSpam(payload: ContactPayload, now = Date.now()) {
  if (payload.website) return true;
  if (!payload.startedAt || now - payload.startedAt < 1200) return true;
  if (now - payload.startedAt > 1000 * 60 * 60 * 12) return true;
  return false;
}
