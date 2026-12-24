/** An area of focus. None of this claims a result. */
export interface ResearchArea {
  id: "privacy" | "security" | "wireless" | "automation" | "robotics-ai" | "space";
  title: string;
  body: string;
  /** Slugs of products that already deal with the subject. */
  related: string[];
  advice?: string[];
}

export const researchAreas: ResearchArea[] = [
  {
    id: "privacy",
    title: "Privacy projects",
    body: "Our focus is software that keeps your data with you. We are exploring how to do more work on the device and send less away from it.",
    related: ["browser", "black", "search"],
  },
  {
    id: "security",
    title: "Cyber security and internet safety",
    body: "We focus on safer browsing: fewer trackers and less exposure. We are also exploring how to explain online risks in plain language.",
    related: ["browser", "black"],
    advice: [
      "Install updates for your system, browser and apps.",
      "Use a different password for every account; a password manager helps.",
      "Check where a link leads before you open it, and type important addresses yourself.",
    ],
  },
  {
    id: "wireless",
    title: "Wireless technology",
    body: "We are exploring wireless links over both short and long range, with high bandwidth as a goal. The focus is on connecting devices where a shared network is weak or missing.",
    related: [],
  },
  {
    id: "automation",
    title: "Mechanical automation",
    body: "We are interested in machines that take over repetitive physical work. Our focus is on how gears, linkages, conveyors and controls fit together into dependable mechanisms.",
    related: [],
  },
  {
    id: "robotics-ai",
    title: "Robotics and artificial intelligence",
    body: "We are exploring how software that perceives and decides can guide machines that move. A focus is keeping people in control of what such systems do.",
    related: ["search"],
  },
  {
    id: "space",
    title: "Space and technology",
    body: "We follow space technology with a focus on satellites, orbits and the ground systems that talk to them. We are exploring what it can mean for connectivity and learning on Earth.",
    related: [],
  },
];
