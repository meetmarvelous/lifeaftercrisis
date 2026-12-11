export interface CauseItem {
  id: string;
  title: string;
  image: string;
  progress: number;
  goal: number;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  featured?: boolean;
}

export interface PartnerItem {
  name: string;
  image: string;
  isLogo?: boolean;
  darkBg?: boolean;
}

export const SITE_INFO = {
  name: "Life After Crisis Global Organisation",
  globalLabel: "LIFE AFTER CRISIS · GLOBAL ORGANISATION",
  tagline: "Big Heart To Face Big Challenges",
  subTagline: "We are touching lives and making a difference",
  heroTitle: "A HELPING HAND FOR THE NEEDY DURING CRISIS",
  heroSubtitle: "Walk the walk with them and see them recover to live normal lives again",
  heroNote: "Love and respect them irrespective of who they are.",
  mission: "TO ASSIST, SUPPORT, ENCOURAGE, COUNSEL AND ADVOCATE FOR THEM",
  vision:
    "Love and respect them irrespective of who they are. Communicate, encourage, and enlighten them so that they can feel valued as members of the community. Listen and respect their opinions.",
  aboutIntro:
    "We are a Community Interest Company (CIC) responding to people in State of Crisis within Our Communities, Single parents, Widows and Widowers Offering Bereavement Support.",
  whatWeDoIntro:
    "Responding to people in State of Crisis within Our Communities, Single parents, Widows and Widowers Offering Bereavement Support. Assisting Those Are :",
  causesPageHeadline:
    "Life’s crises are often unavoidable—but with the right support and a hopeful mindset, you can overcome.",
  causesPageSubheadline:
    "We have a big heart for people facing life’s biggest challenges.",
  causesPageNote:
    "We walk beside individuals and families every step of the way as they recover, rebuild, and live full lives again.",
  contactPageIntro:
    "If you’re in crisis and need to talk right now, there are many helplines staffed by trained people ready to listen. They won’t judge you, and could help you make sense of what you’re feeling.",
  donationHeadline: "Make a Donation Now!",
  donationBody:
    "Have a big heart to help and support people with diverse problem. Help us! How much do you want to donate?",
  testimonialAuthor: "Gladys",
  testimonialTitle: "Testimonial Of A Survivor",
  testimonialQuote:
    "In life no body is prepared for crisis. But when crisis stops you should have a shoulder to cry on.",
  phonePrimary: "+44 7482 742514",
  phonePrimaryHref: "tel:+447482742514",
  phoneSecondary: "+44 7445 296729",
  phoneSecondaryHref: "tel:+447445296729",
  email: "support@lifeaftercrisis.org",
  donateUrl: "https://donate.stripe.com/aEU4hracB5hQeu45kk",
  address: "5 Castlebeck Drive, Sheffield, UK S2 1NP",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=5%20Castlebeck%20Drive,%20Sheffield,%20UK%20S2%201NP&t=&z=16&ie=UTF8&iwloc=&output=embed",
  copyrightYear: 2026,
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Our Cause", href: "/causes" },
  { label: "Contact Us", href: "/contact-us" },
];

export const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/Life-After-Crisis-Global-Organisation-104851861272953/",
  },
  { name: "Twitter", href: "#" },
  { name: "Instagram", href: "#" },
  {
    name: "Linkedin",
    href: "https://uk.linkedin.com/in/life-after-crisis-organization-0751691ba",
  },
];

export const WHO_WE_ASSIST = [
  "Those in violent relationship (Domestic Violence)",
  "Those undergoing some kind of Stress, Emotional or Psychological, Depression",
  "The homeless and helpless",
];

export const WHAT_WE_DO_ITEMS = [
  "Preparing hot meals once or Twice weekly",
  "Counselling and advocacy for those we support",
  "Shopping for them",
  "Arranging careers support and Day Care for their children",
  "Picking prescriptions up for them",
  "Training them on Health and Social Welfare",
  "Encouraging them to not isolate themselves",
];

export const HOME_STATS = [
  { target: 4, suffix: "+", label: "Years of activity history" },
  { target: 10, suffix: "+", label: "volunteer" },
  { target: 8, suffix: "", label: "communities" },
  { target: 25, suffix: "+", label: "Supported" },
];

export const ABOUT_STATS = [
  { target: 5, suffix: "+", label: "Years of activity history" },
  { target: 8, suffix: "", label: "communities" },
  { target: 100, suffix: "+", label: "volunteer" },
  { target: 850, suffix: "+", label: "Supported" },
];

export const CORE_VALUES = [
  "Friendship",
  "Compassion",
  "Empathy",
  "Upliftment",
  "Enlightement",
  "Encouragement",
];

export const CAUSES: CauseItem[] = [
  {
    id: "domestic-violence",
    title: "Helping those who are and have suffered from domestic violence",
    image: "/images/causes/domestic-violence-support.jpg",
    progress: 67,
    goal: 150000,
  },
  {
    id: "psychological-trauma",
    title: "Prevention from psychological Trauma",
    image: "/images/causes/psychological-trauma-support.jpg",
    progress: 52,
    goal: 100000,
  },
  {
    id: "hungry-and-homeless",
    title: "Help the hungry and homeless from suffering",
    image: "/images/causes/hungry-homeless-support.jpg",
    progress: 73,
    goal: 230000,
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Beatrice Uwadiale-Odigie",
    role: "Director AND Chairperson · Chairman and Founder",
    image: "/images/team/Beatrice.jpg",
    featured: true,
  },
  { name: "BENEDICTTA", role: "VOLUNTEER", image: "/images/team/Benedictta-1.jpg" },
  { name: "THERESA", role: "VOLUNTEER", image: "/images/team/Theresa.jpg" },
  { name: "Mary", role: "VOLUNTEER", image: "/images/team/mary.jpg" },
  { name: "SUSANNA", role: "VOLUNTEER", image: "/images/team/Susanna.jpg" },
];

export const PARTNERS: PartnerItem[] = [
  {
    name: "SACMHA",
    image: "/images/partners/sacmha.webp",
    isLogo: true,
  },
  {
    name: "ADIRA",
    image: "/images/partners/adira.png",
    isLogo: true,
  },
  {
    name: "Local Area Committees",
    image: "/images/partners/local-area-committees.png",
    isLogo: true,
    darkBg: true,
  },
  {
    name: "Family and Friends of Children with disabilities",
    image: "/images/Partner.jpg",
  },
  {
    name: "United Women Affiliate",
    image: "/images/woman.jpg",
  },
];

export const GALLERY_IMAGES = [
  { src: "/images/gallery/home-gallery-01.jpg", alt: "Life After Crisis Global Organisation community support" },
  { src: "/images/gallery/home-gallery-07.jpg", alt: "Life After Crisis Global Organisation volunteers" },
];
