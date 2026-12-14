export const requestTypes = [
  "Request a Quote",
  "Technical Consultation",
  "Discuss Your Project",
  "Contact Engineering",
] as const;

export type RequestType = (typeof requestTypes)[number];

export const industries = [
  "Automotive",
  "Aerospace",
  "Food & Beverage",
  "Pharmaceuticals",
  "Energy",
  "Logistics",
  "Other",
] as const;

export const serviceOptions = [
  "Robotics & Inspection",
  "Industrial Robotics Integration & Programming",
  "Machine Vision & Automated Quality Inspection",
  "Industrial Controls",
  "PLC, HMI & SCADA Programming",
  "Industrial Automation & Control Systems",
  "Commissioning, Maintenance & Technical Support",
  "Industrial Intelligence",
  "Artificial Intelligence & Machine Learning",
  "Industry 4.0 & Smart Manufacturing",
  "Industrial Data Analytics & Predictive Maintenance",
  "ERP & Manufacturing Systems Integration",
  "Logistics & Engineering Support",
  "Warehouse & Logistics Automation",
  "Engineering Consulting & Specialized Technical Staffing",
] as const;

export const en = {
  locale: "en-US",
  skip: "Skip to content",
  nav: {
    solutions: "Solutions",
    industries: "Industries",
    capabilities: "Capabilities",
    projects: "Projects",
    about: "About",
    careers: "Careers",
    contact: "Contact",
    quote: "Request a Quote",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    solutionsMenu: "Solution groups",
  },
  hero: {
    eyebrow: "Industrial Robotics & Automation",
    title: "Engineering the Next Era of Industrial Intelligence.",
    subtitle:
      "Transforming industries through robotics, intelligent automation and advanced engineering solutions.",
    primary: "Let’s Automate Your Future",
    secondary: "Explore Our Solutions",
    imageAlt:
      "Illustrative view of an industrial robot arm working in a production cell.",
    imageCaption: "Illustrative image.",
    anchors: [
      { label: "Robotics Integration", href: "#robotics" },
      { label: "Industrial Controls", href: "#controls" },
      { label: "Smart Manufacturing", href: "#intelligence" },
    ],
  },
  solutions: {
    title: "Engineering Solutions for the Factory Floor and Beyond",
    intro:
      "From robotic cells to manufacturing systems, we help teams modernize production, improve quality, and make better use of operational data.",
    discuss: "Discuss This Solution",
    groups: [
      {
        id: "robotics",
        title: "Robotics & Inspection",
        image: {
          src: "/images/robotics.webp",
          alt: "Illustrative industrial robot arm positioned over a work surface.",
          width: 1400,
          height: 934,
        },
        services: [
          {
            title: "Industrial Robotics Integration & Programming",
            description:
              "Integrate and program industrial robots for applications such as machine tending, assembly, material handling, and palletizing.",
          },
          {
            title: "Machine Vision & Automated Quality Inspection",
            description:
              "Use industrial cameras and inspection logic to detect defects, verify components, and flag deviations on the line.",
          },
        ],
      },
      {
        id: "controls",
        title: "Industrial Controls",
        image: {
          src: "/images/controls.webp",
          alt: "Illustrative industrial control panel with operator buttons and a small display.",
          width: 1400,
          height: 933,
        },
        services: [
          {
            title: "PLC, HMI & SCADA Programming",
            description:
              "Develop machine logic, operator interfaces, and supervisory systems for day-to-day production.",
          },
          {
            title: "Industrial Automation & Control Systems",
            description:
              "Design and integrate control systems that coordinate equipment, production sequences, and plant operations.",
          },
          {
            title: "Commissioning, Maintenance & Technical Support",
            description:
              "Support equipment commissioning, troubleshooting, maintenance, and ongoing operation.",
          },
        ],
      },
      {
        id: "intelligence",
        title: "Industrial Intelligence",
        image: {
          src: "/images/intelligence.webp",
          alt: "Illustrative close view of an electronic control board used in industrial equipment.",
          width: 1400,
          height: 933,
        },
        services: [
          {
            title: "Artificial Intelligence & Machine Learning",
            description:
              "Apply AI and machine learning to suitable manufacturing use cases, from anomaly detection to process analysis.",
          },
          {
            title: "Industry 4.0 & Smart Manufacturing",
            description:
              "Connect equipment and production data to improve visibility across manufacturing operations.",
          },
          {
            title: "Industrial Data Analytics & Predictive Maintenance",
            description:
              "Analyze equipment and process data to identify trends and guide maintenance decisions.",
          },
          {
            title: "ERP & Manufacturing Systems Integration",
            description:
              "Connect production systems with ERP workflows to support consistent data exchange between operations and business teams.",
          },
        ],
      },
      {
        id: "engineering-support",
        title: "Logistics & Engineering Support",
        image: {
          src: "/images/logistics.webp",
          alt: "Illustrative warehouse aisle with stored materials along a logistics corridor.",
          width: 1400,
          height: 1867,
        },
        services: [
          {
            title: "Warehouse & Logistics Automation",
            description:
              "Automate material movement, sorting, and handling where it fits the warehouse or distribution workflow.",
          },
          {
            title: "Engineering Consulting & Specialized Technical Staffing",
            description:
              "Add engineering expertise and specialized technical capacity for defined project needs.",
          },
        ],
      },
    ],
  },
  industriesSection: {
    title: "Automation for Your Industry",
    exampleLabel: "Example applications",
    items: [
      {
        title: "Automotive",
        examples: "Robotic assembly, machine tending, and in-line inspection.",
        icon: "bi-car-front",
      },
      {
        title: "Aerospace",
        examples: "Precision handling, inspection, and production data collection.",
        icon: "bi-airplane",
      },
      {
        title: "Food & Beverage",
        examples: "Packaging, palletizing, and line monitoring.",
        icon: "bi-cup-hot",
      },
      {
        title: "Pharmaceuticals",
        examples: "Packaging automation, visual inspection, and traceability workflows.",
        icon: "bi-capsule",
      },
      {
        title: "Energy",
        examples: "Equipment monitoring, control system integration, and maintenance analytics.",
        icon: "bi-lightning-charge",
      },
      {
        title: "Logistics",
        examples: "Sorting, automated handling, and warehouse material flow.",
        icon: "bi-box-seam",
      },
    ],
  },
  capabilities: {
    title: "From Machine Control to Manufacturing Data",
    intro:
      "Bring equipment, operators, and manufacturing systems together around the needs of your operation.",
    image: {
      src: "/images/assembly.webp",
      alt: "Illustrative production workstation where equipment, controls, and engineering work meet.",
      width: 1400,
      height: 934,
    },
    levels: [
      {
        title: "Equipment & Sensing",
        detail: "Robots, industrial cameras, and sensors.",
      },
      {
        title: "Control & Supervision",
        detail: "PLC, HMI, and SCADA.",
      },
      {
        title: "Manufacturing Systems & Data",
        detail: "ERP integration, analytics, and maintenance insights.",
      },
    ],
    stepsTitle: "Suggested discussion steps",
    steps: [
      {
        title: "Assess Requirements",
        detail: "Review the process, equipment, quality goals, and constraints that define the scope.",
      },
      {
        title: "Plan the Integration",
        detail: "Outline how robots, controls, inspection, and manufacturing data should work together.",
      },
      {
        title: "Commission & Support",
        detail: "Plan startup, handover, and the technical support needed for ongoing operation.",
      },
    ],
  },
  examples: {
    title: "Example Applications",
    intro:
      "These scenes illustrate typical automation topics. They are not delivered projects or a client portfolio.",
    items: [
      {
        title: "Robotic Palletizing",
        detail: "Illustrative example of end-of-line handling and pallet flow.",
        src: "/images/palletizing.webp",
        alt: "Illustrative warehouse racks with palletized goods.",
        width: 1200,
        height: 800,
      },
      {
        title: "In-Line Vision Inspection",
        detail: "Illustrative example of inspection near production equipment.",
        src: "/images/inspection.webp",
        alt: "Illustrative engineer reviewing equipment at a production workstation.",
        width: 1200,
        height: 800,
      },
      {
        title: "Connected Production Monitoring",
        detail: "Illustrative example of operator visibility into line status.",
        src: "/images/monitoring.webp",
        alt: "Illustrative industrial control panel used for operator monitoring.",
        width: 1200,
        height: 800,
      },
    ],
  },
  projects: {
    title: "Projects & Case Studies",
    challenge: "Challenge",
    scope: "Scope",
    solution: "Solution",
    results: "Documented results",
    details: "View details",
  },
  about: {
    title: "An Engineering Partner for Industrial Automation",
    body: "Nextora Robotics Corp. is a Florida-based engineering and technology company specializing in industrial automation, robotics integration, artificial intelligence, and advanced manufacturing. We help businesses improve productivity and manufacturing quality, manage operating costs, and move forward with digital transformation.",
    complement:
      "Based in Florida, United States. Available to discuss projects nationwide and international engagements.",
    cta: "Contact Our Engineering Team",
    image: {
      src: "/images/about.webp",
      alt: "Illustrative engineering workstation beside production equipment.",
      width: 1400,
      height: 934,
    },
  },
  careers: {
    title: "Engineering Careers",
    intro:
      "Interested in industrial robotics, controls, or advanced manufacturing? Explore engineering opportunities with Nextora Robotics.",
    empty: "Current openings will be published here.",
    express: "Express Interest",
    apply: "Apply",
  },
  contact: {
    title: "Let’s Talk About Your Automation Project",
    intro:
      "Tell us what you want to automate, improve, or connect. Share your project goals and any equipment, site, or timing constraints that can help us understand the scope.",
    channelsTitle: "Engineering channels",
    location: "Florida, United States",
    schedule: "Schedule a Technical Consultation",
    requestConsult: "Request a Technical Consultation",
    commercial: "Commercial inquiries",
    engineering: "Technical consultation",
    unavailable:
      "This form is not available for sending yet. Official channels will be listed here when they are configured.",
    unavailableWithChannels:
      "This form is not available for sending yet. Please use an official channel listed on this page.",
    submitting: "Submitting…",
    success: "Your request was received.",
    failure: "We couldn’t send your request. Please try again.",
    submit: "Send Request",
    requiredNote: "Required fields are marked with an asterisk.",
    errorSummary: "Please correct the following fields.",
    labels: {
      fullName: "Full Name",
      workEmail: "Work Email",
      company: "Company",
      requestType: "Request Type",
      projectDescription: "Project Description",
      phone: "Phone",
      industry: "Industry",
      service: "Service of Interest",
      location: "Project Location",
      timeline: "Target Timeline",
      optional: "Optional",
      select: "Select an option",
    },
  },
  footer: {
    blurb:
      "Industrial automation and engineering services for manufacturers and operators.",
    solutions: "Solutions",
    company: "Company",
    contact: "Contact",
    backToTop: "Back to Top",
    technical: "Technical consultation",
  },
} as const;

export type SiteCopy = typeof en;
