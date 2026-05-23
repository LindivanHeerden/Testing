import { Dashboard } from "@/components/Dashboard";
import { PhoneFrame } from "@/components/PhoneFrame";

const demoProfile = {
  displayName: "Sophie M.",
  initial: "S",
  location: "Au Pair in Amsterdam, Netherlands",
  bio: "Inspirational Dreamer building communication skills",
  personality: {
    number: "04",
    name: "The Caring Giver",
    tagline:
      "You give so much of yourself to others. Let's help you keep giving without losing yourself.",
    traits: ["empathetic", "devoted", "over-extends", "people-first"],
    takenAt: "Mar 12",
  },
  tracks: [
    { id: "communication", name: "Communication", level: 1, unlocked: true },
    { id: "boundaries", name: "Boundaries", level: 1, unlocked: false },
    { id: "self-care", name: "Self-care", level: 1, unlocked: false },
  ],
};

export default function DashboardPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 md:p-12">
      <PhoneFrame>
        <Dashboard profile={demoProfile} />
      </PhoneFrame>
    </main>
  );
}
