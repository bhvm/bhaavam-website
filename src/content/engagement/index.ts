export const supportContent = {
  title: "Get Support",
  intro:
    "Bhaavam does not directly provide therapy or clinical counselling. We do, however, want to help people find the right next step.",
  body:
    "If you reach out, we can help connect you with appropriate mental health professionals, organizations, or trusted resources based on what you are looking for.",
  emailSubject: "Bhaavam support request",
};

/**
 * Government-run helplines shown on the Get Support page.
 * Check every number against the official source before changing it.
 */
export const helplinesContent = {
  emergency: {
    before: "If you or someone else is in immediate danger, call ",
    number: { label: "112", tel: "112" },
    after: " (national emergency number).",
  },
  title: "Free, government-run helplines",
  intro: "These helplines are free, confidential and open 24x7.",
  helplines: [
    {
      id: "tele-manas",
      name: "Tele-MANAS",
      provider:
        "National Tele Mental Health Programme, Ministry of Health & Family Welfare, Government of India",
      description:
        "Talk to a trained mental health counsellor in your language, including Malayalam. Available across India.",
      numbers: [
        { label: "14416", tel: "14416" },
        { label: "1-800-891-4416", tel: "18008914416" },
      ],
      link: {
        label: "Visit Tele-MANAS",
        href: "https://telemanas.mohfw.gov.in/",
      },
    },
    {
      id: "disha",
      name: "DISHA – Kerala Health Helpline",
      provider:
        "Department of Health, Government of Kerala & National Health Mission",
      description:
        "Doctors and social workers offer confidential support for stress, anxiety, depression, trauma and general health questions. For Kerala and Lakshadweep.",
      numbers: [
        { label: "1056", tel: "1056" },
        { label: "0471 2552056 (landline)", tel: "04712552056" },
      ],
      link: {
        label: "Visit DISHA",
        href: "https://health.kerala.gov.in/Disha",
      },
    },
  ],
  otherTitle: "Other national helplines",
  otherHelplines: [
    { name: "Child Helpline", label: "1098", tel: "1098" },
    { name: "Women Helpline", label: "181", tel: "181" },
    { name: "Elderline (senior citizens, 8am–8pm)", label: "14567", tel: "14567" },
  ],
  note: "Bhaavam is not affiliated with these services. Numbers verified from official government sources in December 2026.",
};

export const donateContent = {
  title: "Donate",
  intro:
    "Your support helps Bhaavam continue awareness efforts, community initiatives, and educational work around mental health.",
  options: [
    "Support awareness campaigns and educational content.",
    "Help us strengthen volunteer-led community initiatives.",
    "Enable future partnerships, events, and resource-building.",
  ],
};

export const involvementSections = [
  {
    id: "advisory",
    title: "Join the Advisory Board",
    description:
      "We are building an advisory community of people who can guide strategy, partnerships, mental health programming, governance, and long-term growth.",
    points: [
      "Offer strategic guidance and thoughtful feedback.",
      "Support partnerships, networks, and institutional credibility.",
      "Contribute expertise in mental health, education, outreach, law, fundraising, or operations.",
    ],
    ctaLabel: "Apply to Join",
    ctaHref: "/contact-us?topic=advisory",
  },
  {
    id: "volunteer",
    title: "Volunteer With Us",
    description:
      "Volunteers can support content creation, outreach, event coordination, community engagement, design, research, and operational support.",
    points: [
      "Contribute to campaigns, resources, and awareness initiatives.",
      "Help organize community-driven events and collaborations.",
      "Bring your skills in writing, research, design, social media, or people operations.",
    ],
    ctaLabel: "Apply to Volunteer",
    ctaHref: "/contact-us?topic=volunteer",
  },
] as const;

export const contactContent = {
  title: "Contact Us",
  intro:
    "Reach out with questions, partnerships, media inquiries, volunteer interest, or general messages for the Bhaavam team.",
  successMessage:
    "Thank you for reaching out. Your details are ready to send, and we will do our best to respond with care.",
};
