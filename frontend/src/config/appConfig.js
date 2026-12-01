/**
 * Centralized institutional branding, API endpoint, and IMS integration configuration
 * for National Engineering College (Autonomous), K.R. Nagar, Kovilpatti.
 */

export const NEC_BRAND = {
  institutionName: "National Engineering College",
  shortName: "NEC",
  statusLabel: "Autonomous",
  affiliation: "Affiliated to Anna University, Chennai",
  approvals: "Approved by AICTE | Accredited by NBA & NAAC",
  establishedYear: "1984",
  motto: "Arivae Aakam",
  mottoMeaning: "Knowledge is Development",
  addressLine1: "K.R. Nagar, Kovilpatti",
  addressLine2: "Thoothukudi (Dt) – 628503, Tamil Nadu, India",
  phone: "04632 – 222 502",
  fax: "04632 – 232 749",
  mobileNumbers: ["+91 93859 76674", "+91 93859 76684"],
  email: "principal@nec.edu.in",
  websiteUrl: "https://nec.edu.in/",
  logoUrl: "/assets/nec-logo.webp",
  emblemUrl: "/assets/nec-emblem.webp",
  portalLinks: [
    { label: "NEC Official Website", url: "https://nec.edu.in/" },
    { label: "Academics", url: "https://nec.edu.in/academics" },
    { label: "Controller of Examinations", url: "https://nec.edu.in/coe" },
    { label: "Placement Centre", url: "https://nec.edu.in/placement" },
    { label: "Research & IQAC", url: "https://nec.edu.in/research" },
  ],
};

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000",
  endpoints: {
    query: "/query",
    destinations: "/locations",
  },
  // Database is not finalized yet; mock data serves as the primary independent source.
  useMockData: import.meta.env.VITE_USE_MOCK !== "false",
  // Optionally supplement mock results with FastAPI backend when reachable.
  enableBackendSupplement: import.meta.env.VITE_ENABLE_BACKEND === "true",
  requestTimeoutMs: 4000,
};

export const IMS_CONFIG = {
  moduleId: "campus-voice-navigation",
  moduleName: "Campus Voice Navigation System",
  defaultMode: "standalone",
  supportedRoles: ["visitor", "student", "faculty", "staff"],
};
