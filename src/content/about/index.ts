export const aboutOverview = {
  intro:
    "Bhaavam Foundation is a growing mental health initiative centered on awareness, education, and compassionate connection. We create approachable conversations around emotional wellbeing so people can understand themselves and support one another with more empathy.",
  body:
    "Our work brings together mental health education, thoughtful storytelling, community participation, and resource-sharing. We want people to feel less alone, less judged, and more able to take the next step toward support.",
};

export const visionContent = {
  headline: "Our Vision",
  body:
    "We envision communities where mental health is discussed openly, support-seeking is normalized, and people can access guidance without fear, stigma, or confusion. Over time, Bhaavam aims to contribute to a culture where awareness leads to action and care leads to lasting change.",
};

export interface FounderProfile {
  name: string;
  title: string;
  /** Optional short biography. Leave out until it is ready. */
  bio?: string;
  /** Optional photo path, e.g. "/images/team/ashwin-dev.jpg". Initials show when it is missing. */
  image?: string;
}

export const founders: FounderProfile[] = [
  { name: "Mevit Mathew", title: "Founder" },
  { name: "Nivedita V", title: "Founder" },
  { name: "Ashwin Dev", title: "Founder" },
  { name: "Gowrishankar Manu", title: "Founder" },
  { name: "Manu Moncy", title: "Founder" },
];
