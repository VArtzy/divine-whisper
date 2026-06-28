export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
] as const;

export type IconName =
  | "reflection"
  | "connection"
  | "growth"
  | "nervous-system"
  | "journal";

export const services = [
  {
    title: "Emotional Reflection",
    description:
      "A quiet space to name what you feel, uncover what sits beneath the surface, and meet your emotions with gentleness.",
    icon: "reflection",
  },
  {
    title: "Relationship & Attachment",
    description:
      "Explore the ways you connect, protect, reach for closeness, and respond to vulnerability in your relationships.",
    icon: "connection",
  },
  {
    title: "Personal Growth",
    description:
      "Clarify where you are, what is shifting, and which aligned steps support the next version of your life.",
    icon: "growth",
  },
  {
    title: "Nervous System Awareness",
    description:
      "Learn to notice stress cues, regulation patterns, and the inner conditions that help your body feel safer and steadier.",
    icon: "nervous-system",
  },
  {
    title: "Journaling & Intuitive Insight",
    description:
      "Use reflective prompts and intuitive writing to hear your own wisdom with more trust, clarity, and spaciousness.",
    icon: "journal",
  },
] as const satisfies ReadonlyArray<{
  title: string;
  description: string;
  icon: IconName;
}>;

export const featuredServices = [services[0], services[1], services[3]];

export const coreValues = [
  {
    title: "Authenticity",
    description:
      "We make room for what is true, even when it is tender, unfinished, or still finding its language.",
  },
  {
    title: "Awareness",
    description:
      "Reflection begins with noticing patterns, needs, sensations, and the stories shaping your inner world.",
  },
  {
    title: "Compassion",
    description:
      "Growth is softer and more sustainable when shame is replaced with patience, care, and understanding.",
  },
  {
    title: "Alignment",
    description:
      "Choices feel clearer when they honor your values, your timing, and the way you want your life to feel.",
  },
  {
    title: "Depth",
    description:
      "We stay with the nuance, honoring the layers beneath quick answers and surface-level self-improvement.",
  },
] as const;

export const journalArticles = [
  {
    tag: "Inner Work",
    title: "Meeting Yourself in the Middle of Change",
    excerpt:
      "A reflection on staying grounded when your identity is shifting and your next chapter is still forming.",
  },
  {
    tag: "Relationships",
    title: "What Attachment Patterns Can Teach Us About Love",
    excerpt:
      "A gentle look at closeness, protection, and the ways old patterns can shape present connection.",
  },
  {
    tag: "Awareness",
    title: "Listening for the Body’s First Yes and First No",
    excerpt:
      "Notes on nervous system cues, self-trust, and recognizing the wisdom that arrives before words do.",
  },
] as const;

export type SocialIconName = "instagram" | "whatsapp";

export const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/divinewhisper",
    icon: "instagram",
  },
  {
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send?text=Hello%20Divine%20Whisper%2C%20I%E2%80%99d%20love%20to%20learn%20more%20about%20your%20sessions.",
    icon: "whatsapp",
  },
] as const satisfies ReadonlyArray<{
  label: string;
  href: string;
  icon: SocialIconName;
}>;
