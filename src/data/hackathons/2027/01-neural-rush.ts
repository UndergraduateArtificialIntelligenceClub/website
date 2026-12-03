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
    "Neural Rush is a weekend-long, in-person hackathon running Friday through Sunday, where the goal is simple: build the silliest, most creative thing you can with AI. You will work in small teams over the weekend, build something using AI in any form, and submit your project on Devpost at the end. No experience is required. If you are new to hackathons, new to AI, or just curious what building feels like, this is a great place to start. If you are more experienced, this is a chance to loosen up, try something unconventional, and build without pressure. There will be food, prizes, and a showcase at the end where teams share what they made. If you have ever wanted to try a hackathon but felt intimidated, Neural Rush is designed for you.",
  howItWorks: baseHowItWorks,
  logistics: [
    { label: "Food", detail: "Meals and snacks provided throughout the event — vegetarian, vegan, halal, and gluten-free options." },
    { label: "Drinks & snacks", detail: "Unlimited coffee, energy drinks, and a fully stocked snack table." },
    { label: "Workspace", detail: "In-person at DICE with Wi-Fi, whiteboards, and monitors. Venue hours: Fri 5–9 PM, Sat 9 AM–9 PM, Sun 9 AM–4 PM." },
    { label: "Overnights", detail: "The venue closes each evening — keep hacking from home overnight and return when doors reopen." },
    { label: "What to bring", detail: "Laptop, charger, student ID, and headphones. We supply the rest." },
    { label: "Cost", detail: "$10 per person — covers all meals and snacks for the weekend." },
    { label: "Submission", detail: "Devpost — one submission per team, due Sunday at 10:00 AM." },
  ],
  schedule: [
    { time: "Fri 5pm", item: "Doors open — check-in & team formation" },
    { time: "Fri 6pm", item: "Opening ceremony, then hacking begins" },
    { time: "Fri 9pm", item: "Venue closes for the night" },
    { time: "Sat 9am", item: "Doors open — day two" },
    { time: "Sat 9pm", item: "Venue closes for the night" },
    { time: "Sun 9am", item: "Doors open — final day" },
    { time: "Sun 10am", item: "Hacking ends — final Devpost submissions due (one per team)" },
    { time: "Sun 11am", item: "Demos & judging" },
    { time: "Sun 2pm", item: "Judges deliberate" },
    { time: "Sun 3pm", item: "Closing ceremony & awards" },
  ],
  prizes: [
    { place: "1st place", reward: "TBD" },
    { place: "2nd place", reward: "TBD" },
    { place: "3rd place", reward: "TBD" },
  ],
  streams: ["Healthcare", "General", "Social", "Hardware", "Energy"],
  organizers: ["TBA"],
  sponsors: ["TBA"],
  // devpost: "https://neural-rush-2027.devpost.com/",   ← add once the Devpost page is live
  // banner: "/images/hackathons/neural-rush-2027/banner.webp",
} satisfies Hackathon;
