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
  tagline: "40 hours to build the most creative thing you can with AI for 1 of 5 offered streams.",
  description:
    "Neural Rush is a weekend-long, in-person hackathon running Friday through Sunday, where the goal is simple: build the most creative thing you can with AI. You will work in small teams over the weekend, build something using AI in any form relating to the different streams, and submit your project on Devpost at the end. No experience is required. If you are new to hackathons, new to AI, or just curious what building feels like, this is a great place to start. There will be food, prizes, and a showcase at the end where teams share what they made. If you have ever wanted to try a hackathon but felt intimidated, Neural Rush is designed for you giving you opportunities to try out different things.",
  howItWorks: baseHowItWorks,
  logistics: [
    { label: "Food", detail: "Meals and snacks provided." },
    { label: "Workspace", detail: "In-person at DICE with Wi-Fi, whiteboards, and monitors. Venue hours: Fri 5–9 PM, Sat 9 AM–9 PM, Sun 9 AM–4 PM." },
    { label: "Overnights", detail: "The venue closes each evening — keep hacking from home overnight and return when doors reopen." },
    { label: "What to bring", detail: "Laptop, charger, student ID, and headphones. We supply the rest." },
    { label: "Cost", detail: "$10 per person — covers all meals." },
    { label: "Submission", detail: "Devpost — one submission per team, due Sunday at 10:00 AM." },
  ],
  schedule: "Coming Soon...",
  prizes: [
    { place: "1st place", reward: "TBD" },
    { place: "2nd place", reward: "TBD" },
    { place: "3rd place", reward: "TBD" },
  ],
  streams: ["Healthcare", "General", "Hardware", "Energy"],
  organizers: ["TBA"],
  sponsors: ["TBA"],
  // devpost: "https://neural-rush-2027.devpost.com/",   ← add once the Devpost page is live
  // banner: "/images/hackathons/neural-rush-2027/banner.webp",
} satisfies Hackathon;
