import type { ComponentProps } from "react";
import { sitePath } from "@/lib/site-path";
import Testimonial3 from "@/components/ui/testimonial-section-3";

const AVATAR_SPRITE = sitePath("/images/testimonial-avatars-sprite.webp");

export const studentTestimonials = [
  {
    id: "priya",
    name: "Priya",
    avatarSprite: { src: AVATAR_SPRITE, index: 0, count: 3 },
    role: "AI & Data Science",
    quote: "My hostel gang feels like family",
    description: "For Priya, friendships are what make hostel life feel like home. Students living on campus also have access to round-the-clock medical support.",
  },
  {
    id: "pon-mareeswaran",
    name: "Pon Mareeswaran",
    avatarSprite: { src: AVATAR_SPRITE, index: 1, count: 3 },
    role: "Computer Science & Engineering",
    quote: "We brainstorm, prototype, and pitch like actual founders.",
    description: "Pon Mareeswaran describes how student teams turn ideas into prototypes and pitch what they build. MEC’s entrepreneurship club gives students a place to find collaborators and explore how a prototype could become something people use.",
  },
  {
    id: "maheshwari",
    name: "Maheshwari",
    avatarSprite: { src: AVATAR_SPRITE, index: 2, count: 3 },
    role: "Computer Science & Engineering",
    quote: "Pure fun, zero dull moments.",
    description: "Maheshwari reflects on life outside the classroom. Campus events include Pongal celebrations, the Mad Rascals cultural event, and a friendly football match between staff and students.",
  },
] satisfies NonNullable<ComponentProps<typeof Testimonial3>["entries"]>;

export default function Testimonial() {
  return <Testimonial3 entries={studentTestimonials} />;
}
