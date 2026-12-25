// Central place for all school content. Replace the placeholder values
// (phone, email, address, fees, staff names) with real details.

import { photos, type Photo } from "./images";

export const siteConfig = {
  name: "Edisam Educational Complex",
  shortName: "Edisam",
  tagline: "In God We Trust",
  description:
    "Edisam Educational Complex is an educational institution in n Botentia, Kumasi-Ghana, nurturing confident, curious and caring children with a balanced education that combines academic excellence with caring teachers, good discipline and a strong trust in God..",
  url: "https://www.edisam.org", 
  phone: "+233 54 503 3064" + " , " + "+233 55 650 1264" + ", " + "+233 24 375 6811", 
  phoneHref: "tel:+233556501264", 
  email: "info@edisam.org", 
  whatsapp: "233556501264", 
  address: "P.O. Box KJ 221 Kumasi", 
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 3:00 PM" },
    { days: "Saturday & Sunday", time: "Closed" },
  ],
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/p/Edisam-Educational-Complex-100090876438583/" },

    { label: "Tiktok", href: "https://www.tiktok.com/@edisam.educational?_r=1&_t=ZS-9CRF8E79oQM" },
  ],
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Gallery", href: "/gallery" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const programmes = [
  {
    title: "Nursery",
    ages: "Nursery 1 – 2 · Ages 2 – 4",
    subjects: ["Literacy", "Numeracy", "Coloring"],
    icon: "🧸",
    blurb:
      "A gentle first step into school. Little ones learn through songs, stories and play while they settle into routines, make friends and discover how much fun learning can be.",
    points: ["Songs, rhymes & storytelling", "Early numbers, colours & shapes", "Play, art & music"],
    photo: photos.nurseryFriends as Photo,
    alt: "Four young pupils in checked uniform standing together",
    position: "50% 38%",
  },
  {
    title: "Kindergarten",
    ages: "KG 1 – 2 · Ages 4 – 6",
    subjects: ["Literacy", "Numeracy", "Phonics", "Our world, Our People", "Creative Arts", "French", "Computing"],
    icon: "🎨",
    blurb:
      "Children build the skills they need for primary school: reading their first words, counting with confidence and working happily with others, all through hands-on activities.",
    points: ["Phonics & early reading", "Writing & number work", "Creative play & teamwork"],
    photo: photos.pupilsGreenWall as Photo,
    alt: "Young pupils in checked uniform standing in front of a green wall",
    position: "50% 40%",
  }, 
  {
    title: "Primary",
    ages: "Basic 1 – 6 · Ages 6 – 12",
    subjects: ["English", "Mathematics", "Science", "History", "Religious & Moral Education", "Creative Arts", "Computing", "French", "Twi"],
    icon: "📚",
    blurb:
      "Strong foundations in reading, writing and maths, supported by science, computing and creative arts. Caring teachers help every pupil grow in confidence, curiosity and good character.",
    points: ["English & Ghanaian Language", "Mathematics & Science", "Computing & Creative Arts"],
    photo: photos.primaryGroup as Photo,
    alt: "A class of pupils in red PE kits posing together",
    position: "50% 50%",
  },
  {
    title: "JHS",
    ages: "JHS 1 – 3 · Ages 12+",
    subjects: ["English", "Mathematics", "Science", "Religious & Moral Education", "Social Studies", "Career Tech", "Computing", "Twi", "C.Arts" ],
    icon: "🔬",
    blurb:
      "Pupils deepen their subject knowledge, sharpen their study skills and prepare with confidence for the BECE, while growing into responsible young leaders.",
    points: ["Core subjects & BECE preparation", "Science, ICT & Career Technology", "Leadership & service"],
    photo: photos.jhsPic as Photo,
    alt: "Older pupils gathered together on the football pitch",
    position: "50% 55%",
  },
];

export const programmesHomepage = [
  {
    title: "Pre-School",
    ages: "Nursery 1 – 2 · Kindergarten · Ages 2 – 6",
    subjects: ["Literacy", "Numeracy", "Coloring"],
    icon: "🧸",
    blurb:
      "A gentle first step into school. Little ones learn through songs, stories and play while they settle into routines, make friends and discover how much fun learning can be.",
    points: ["Songs, rhymes & storytelling", "Early numbers, colours & shapes", "Play, art & music"],
    photo: photos.nurseryFriends as Photo,
    alt: "Four young pupils in checked uniform standing together",
    position: "50% 38%",
  },
  /*{
    title: "Kindergarten",
    ages: "KG 1 – 2 · Ages 4 – 6",
    subjects: ["Literacy", "Numeracy", "Phonics", "Our world, Our People", "Creative Arts", "French", "Computing"],
    icon: "🎨",
    blurb:
      "Children build the skills they need for primary school: reading their first words, counting with confidence and working happily with others, all through hands-on activities.",
    points: ["Phonics & early reading", "Writing & number work", "Creative play & teamwork"],
    photo: photos.pupilsGreenWall as Photo,
    alt: "Young pupils in checked uniform standing in front of a green wall",
    position: "50% 40%",
  }, */
  {
    title: "Primary",
    ages: "Basic 1 – 6 · Ages 6 – 12",
    subjects: ["English", "Mathematics", "Science", "History", "Religious & Moral Education", "Creative Arts", "Computing", "French", "Twi"],
    icon: "📚",
    blurb:
      "Strong foundations in reading, writing and maths, supported by science, computing and creative arts. Caring teachers help every pupil grow in confidence, curiosity and good character.",
    points: ["English & Ghanaian Language", "Mathematics & Science", "Computing & Creative Arts"],
    photo: photos.primaryGroup as Photo,
    alt: "A class of pupils in red PE kits posing together",
    position: "50% 50%",
  },
  {
    title: "JHS",
    ages: "JHS 1 – 3 · Ages 12+",
    subjects: ["English", "Mathematics", "Science", "Religious & Moral Education", "Social Studies", "Career Tech", "Computing", "Twi", "C.Arts" ],
    icon: "🔬",
    blurb:
      "Pupils deepen their subject knowledge, sharpen their study skills and prepare with confidence for the BECE, while growing into responsible young leaders.",
    points: ["Core subjects & BECE preparation", "Science, ICT & Career Technology", "Leadership & service"],
    photo: photos.jhsPic as Photo,
    alt: "Older pupils gathered together on the football pitch",
    position: "50% 55%",
  },
];

export const values = [
  { icon: "💛", title: "Care", text: "Every child is known, valued and looked after." },
  { icon: "🌱", title: "Growth", text: "We celebrate progress, effort and curiosity." },
  { icon: "🤝", title: "Respect", text: "Kindness and good manners in all we do." },
  { icon: "⭐", title: "Excellence", text: "High standards, with joy in learning." },
];

export const activities = ["Cadet", "Football Team", ];

export const stats = [
  { value: "Nursery to JHS", label: "One School, Every Stage" },
  { value: "Conducive", label: "Class sizes for personal care" },
  { value: "Safe", label: "Secure, supervised campus" },
  { value: "Caring", label: "Qualified, dedicated teachers" },
];

export const news = [
  
  {
    slug: "end-of-term-concert",
    category: "Event",
    date: "2026-12-18",
    title: "Carols Day",
    excerpt:
      "Our school came alive with song as pupils, teachers and parents gathered for Carols Day. The children sang carols and performed with joy and confidence, reminding us of the true meaning of Christmas. We thank every parent and guardian who came to share the day with us. From all of us at Edisam, we wish you a blessed Christmas and a happy New Year.",
    photo: photos.carolsPic as Photo,
    alt: "A group of pupils in traditional dress performing at Carols Day",
  },
];

export const staff: { name: string; role: string; photo?: string }[] = [
  { name: "MR. Samuel Owiredu Addo", role: "Proprietor / Director", photo: "/images/staff/proprietor.jpeg" },
  { name: "MRS. Edith Addo", role: "Proprietress", photo: "/images/staff/proprietress.jpeg" },
  { name: "MR. Charles Frimpong", role: "Head Teacher", photo: "/images/staff/head-teacher.jpeg" },
  { name: "MR. Epaphras Addo", role: "School Manager", photo: "/images/staff/school-manager.jpeg" },
];

export const admissionSteps = [
  { title: "Enquire", text: "Send an enquiry online, call us or visit the school office." },
  { title: "Visit", text: "Tour the school and meet our teachers and leadership team." },
  { title: "Assessment", text: "A Test to pass to find the right class" },
  { title: "Documents", text: "Submit the required documents and complete the registration form." },
  { title: "Welcome", text: "Pay fees, receive your uniform list and join the Edisam family." },
];

export const documentsRequired = [
  "National Health Insurance Scheme Card (NHIS) ",
  "Birth certificate (copy)",
  "Previous School Report",
  
];

// Placeholder fees — replace with real amounts before publishing.
// School fees (confirmed by the school admin).
export const admissionFee = {
  amount: "GH₵ 800",
  note: "One admission fee for every level, from Nursery to JHS.",
};

// Fees are charged per school day, depending on how the pupil gets to school.
export const dailyFees = [
  { option: "School bus", note: "For pupils who ride the school bus", amount: "GH₵ 15" },
  { option: "Own transport", note: "For pupils whose parents bring them to school", amount: "GH₵ 13" },
];
export const faqs = [
  {
    q: "What ages do you accept?",
    a: "We welcome children from about 2 years old into Nursery, all the way to JHS.",
  },
  {
    q: "What is the school day like?",
    a: "Lessons run in the morning and afternoon with supervised break, lunch and activity periods.",
  },
  {
    q: "Do you follow the Ghanaian curriculum?",
    a: "Yes. We teach the national curriculum and enrich it with creative arts, computing and character education.",
  },
  {
    q: "Can I visit before applying?",
    a: "Absolutely. Contact us to book a school tour or join one of our Open Days.",
  },
];

export const galleryCategories = [
  "All",
  "Campus",
  "Pupils",
  "Sports",
  "Cultural Day",
  "Fun Day",
  "Outings",
] as const;

export type GalleryCategory = Exclude<(typeof galleryCategories)[number], "All">;

export type GalleryItem = {
  title: string;
  alt: string;
  category: GalleryCategory;
  photo: Photo;
};

// The first 8 items appear on the home page, so they are a mix of categories.
// Edit titles and categories here to match what each photo really shows.
export const galleryItems: GalleryItem[] = [
  { title: "Cultural day in kente", alt: "A young girl in a gold crown and kente cloth holding a microphone", category: "Cultural Day", photo: photos.culturalCrown },
  { title: "School courtyard", alt: "The Edisam school buildings and school bus across the open courtyard", category: "Campus", photo: photos.campusCourtyard },
  { title: "Team photo on the pitch", alt: "A large group of pupils in football kits on an artificial pitch", category: "Sports", photo: photos.footballTeam },
  { title: "Bouncy castle fun", alt: "A colourful inflatable slide and bouncy castle in the school yard", category: "Fun Day", photo: photos.bouncyCastle },
  { title: "Class group photo", alt: "Pupils in red PE kits posing together against a pink wall", category: "Pupils", photo: photos.primaryGroup },
  { title: "Pupils in uniform", alt: "Four young pupils in checked school uniform in front of a green wall", category: "Pupils", photo: photos.pupilsGreenWall },
  { title: "Prefects in kente sashes", alt: "Two pupil prefects wearing kente-style prefect sashes", category: "Pupils", photo: photos.prefectsGirls },
  { title: "Playtime on the old jet", alt: "Pupils in school uniform playing on a yellow and grey jet display", category: "Outings", photo: photos.pupilsOnJet },
  { title: "Speaking at cultural day", alt: "A girl in traditional dress speaking into a microphone", category: "Cultural Day", photo: photos.culturalSpeaker },
  { title: "Wax-print outfit", alt: "A girl in a colourful wax-print outfit with her hand on her hip", category: "Cultural Day", photo: photos.culturalWaxPrint },
  { title: "Pitch-side group", alt: "Pupils gathered together on the football pitch", category: "Sports", photo: photos.footballGroup },
  { title: "Face painting", alt: "A boy with a painted face standing in front of the inflatable slide", category: "Fun Day", photo: photos.facePainting },
  { title: "School building", alt: "The three-storey school building with the school bus parked outside", category: "Campus", photo: photos.campusBuilding },
  { title: "Boys in red PE kits", alt: "A line of boys in red PE kits against a pink wall", category: "Pupils", photo: photos.boysRedKits },
  { title: "Traditional smock", alt: "A boy in a striped traditional smock", category: "Cultural Day", photo: photos.culturalSmock },
  { title: "Cotton candy", alt: "A boy holding cotton candy with his face painted blue", category: "Fun Day", photo: photos.cottonCandy },
  { title: "Boys' prefects", alt: "Two boy prefects wearing kente-style sashes", category: "Pupils", photo: photos.prefectsBoys },
  { title: "Cultural day outfit", alt: "A girl in a green top and wax-print skirt", category: "Cultural Day", photo: photos.culturalGreenDress },
  { title: "Pupil by the jet", alt: "A pupil in school uniform standing in front of the jet display", category: "Outings", photo: photos.outingPupilJet },
  { title: "Two friends", alt: "Two pupils in school uniform standing in front of the old buildings", category: "Pupils", photo: photos.pupilsFriends },
];

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
