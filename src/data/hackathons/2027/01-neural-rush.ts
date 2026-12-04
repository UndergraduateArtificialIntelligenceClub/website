// Neural Rush Hackathon 2027 — hackathon data.
// Auto-collected by src/data/hackathons/index.ts.

import type { Hackathon } from "@/data/_types";
import { baseHowItWorks } from "@/data/hackathons/_shared";

export default {
  slug: "neural-rush-2027", // becomes /hackathons/neural-rush-2027
  name: "Neural Rush Hackathon",
  date: "Feb 12–14, 2027",
  location: "DICE, U of A",
  status: "Upcoming",
  tagline: "40 hours to build the most creative thing you can with AI for 1 of 4 offered streams.",
  description:
    "Neural Rush is a weekend-long, in-person hackathon where the goal is simple: build the most creative thing you can with AI. Work in a small team, pick one of our four streams, and submit your project on Devpost at the end. No experience required — there will be food, prizes, and a showcase where teams share what they made.",
  howItWorks: baseHowItWorks,
  logistics: [
    { label: "Food", detail: "Meals and snacks provided." },
    { label: "Workspace", detail: "In-person at DICE with Wi-Fi, whiteboards, and monitors. Venue hours: Fri 5–9 PM, Sat 9 AM–9 PM, Sun 9 AM–4 PM." },
    { label: "Overnights", detail: "The venue closes each evening — keep hacking from home overnight and return when doors reopen." },
    { label: "What to bring", detail: "Laptop, charger, student ID, and headphones. We supply the rest." },
    { label: "Cost", detail: "$10 per person — covers all meals." },
    { label: "Submission", detail: "Devpost — one submission per team, due Sunday at 10:00 AM." },
  ],
  schedule: [{ time: "TBA", item: "Full schedule coming soon — check back closer to the event." }],
  prizes: [
    { place: "1st place", reward: "TBD" },
    { place: "2nd place", reward: "TBD" },
    { place: "3rd place", reward: "TBD" },
  ],
  streams: [
    { name: "Healthcare", description: "Build AI that helps people stay healthy — triage helpers, wellness trackers, or tools that make care more accessible." },
    { name: "General", description: "Anything goes — chatbots, games, study tools, or wild experiments. If it uses AI, it counts." },
    { name: "Hardware", description: "Pair AI with the physical world — sensors, microcontrollers, or robots that do something clever." },
    { name: "Energy", description: "Use AI for sustainability — smart grids, consumption dashboards, or tools that cut waste and emissions." },
  ],
  organizers: ["TBA"],
  sponsors: ["TBA"],
  // devpost: "https://neural-rush-2027.devpost.com/",   ← add once the Devpost page is live
  // banner: "/images/hackathons/neural-rush-2027/banner.webp",
} satisfies Hackathon;
