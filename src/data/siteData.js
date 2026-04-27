// ============================================================
// Rugaan Healthcare — Centralized Site Data
// Single source of truth for all content across the website.
// ============================================================

// ── Brand & Contact ──────────────────────────────────────────
export const siteInfo = {
  name: "Rugaan Healthcare",
  tagline: "Nurturing Growth, Empowering Potential",
  description:
    "A multidisciplinary rehabilitation center focused on early intervention, child development, and holistic therapy for all age groups — from infants to adults.",
  phone: "+91 97113 91525",
  email: "care@rugaan.in",
  whatsapp: "919711391525",
  address: "12 Residency Rd, Ashok Nagar, Bengaluru",
  hours: "Mon – Sat, 9 AM – 7 PM",
  social: {
    instagram: "https://www.instagram.com/rugaanhealthcare",
    facebook: "https://www.facebook.com/rugaanhealthcare",
  },
};

// ── Founder ──────────────────────────────────────────────────
export const founder = {
  name: "Dr. Rupali Gulati",
  title: "Occupational Therapist & Founder",
  credentials: "MOT, NDTA Certified",
  philosophy:
    "Our approach is not deficit-based, but growth-oriented. We help individuals enhance their abilities in a supportive, nurturing environment — because every milestone matters.",
  shortBio:
    "With years of clinical experience, Dr. Rupali Gulati founded Rugaan Healthcare to provide evidence-based, doctor-led rehabilitation that goes beyond treatment — focusing on growth, support, and lasting confidence for every individual and family.",
};

// ── Services ─────────────────────────────────────────────────
export const services = {
  main: {
    id: "occupational-therapy",
    title: "Occupational Therapy",
    shortTitle: "Occupational Therapy",
    tagline: "Our Core Specialty",
    description:
      "Helping children and adults develop the skills needed for daily living and independence through purposeful, play-based, and evidence-driven activities.",
    features: [
      "Fine & Gross Motor Skills",
      "Sensory Integration Therapy",
      "Daily Living Skills Training",
      "Handwriting & School Skills",
    ],
    icon: "Hand",
  },
  other: [
    {
      id: "speech-therapy",
      title: "Speech Therapy",
      description:
        "Supporting communication development — from first words to fluent speech — with personalized, engaging therapy sessions.",
      features: [
        "Speech & Language Development",
        "Articulation Therapy",
        "Fluency & Voice Therapy",
        "Feeding & Swallowing Support",
      ],
      icon: "MessageCircle",
    },
    {
      id: "special-education",
      title: "Special Education",
      description:
        "Individualized learning plans designed to help every child reach their academic and social potential at their own pace.",
      features: [
        "Individualized Education Plans",
        "Pre-Academic & Academic Skills",
        "Behavioral Support",
        "Social Skills Training",
      ],
      icon: "BookOpen",
    },
    {
      id: "psychological-counseling",
      title: "Psychological Counseling & Assessments",
      shortTitle: "Psychological Counseling",
      description:
        "Comprehensive psychological assessments and supportive counseling for children and families navigating developmental challenges.",
      features: [
        "Developmental Assessments",
        "IQ & Behavioral Testing",
        "Parent Counseling",
        "Emotional Support Therapy",
      ],
      icon: "Brain",
    },
    {
      id: "gynae-rehabilitation",
      title: "Gynae Rehabilitation",
      description:
        "Specialized rehabilitation programs for women, including prenatal and postnatal recovery, pelvic floor therapy, and holistic wellness.",
      features: [
        "Prenatal & Postnatal Care",
        "Pelvic Floor Rehabilitation",
        "Diastasis Recti Recovery",
        "Holistic Women's Wellness",
      ],
      icon: "Heart",
    },
    {
      id: "neuro-rehabilitation",
      title: "Neuro Rehabilitation",
      description:
        "Evidence-based neuro-rehabilitation to restore function and independence for individuals affected by neurological conditions.",
      features: [
        "Stroke Recovery",
        "Spinal Cord Injury Rehab",
        "Gait & Balance Training",
        "Cognitive Rehabilitation",
      ],
      icon: "Activity",
    },
    {
      id: "sports-rehabilitation",
      title: "Sports Rehabilitation",
      description:
        "Helping athletes and active individuals recover from injuries and return to peak performance safely and confidently.",
      features: [
        "Injury Recovery Programs",
        "Movement Analysis",
        "Strength & Conditioning",
        "Return-to-Sport Protocols",
      ],
      icon: "Zap",
    },
    {
      id: "geriatric-rehabilitation",
      title: "Geriatric Rehabilitation",
      description:
        "Compassionate care for older adults to maintain mobility, independence, and quality of life through tailored rehabilitation.",
      features: [
        "Fall Prevention Programs",
        "Joint & Mobility Therapy",
        "Chronic Pain Management",
        "Functional Independence",
      ],
      icon: "Shield",
    },
  ],
};

// Helper: flat list of all services
export const allServicesList = [
  services.main,
  ...services.other,
];

// Simple name list for dropdowns & booking
export const serviceNames = allServicesList.map((s) => s.title);

// ── Programs ─────────────────────────────────────────────────
export const programs = [
  {
    id: "early-intervention",
    title: "Early Intervention Programs",
    subtitle: "For Infants & Toddlers (0–3 years)",
    description:
      "The earliest years are the most critical for brain development. Our early intervention programs identify and address developmental concerns early, giving your child the best possible start.",
    highlights: [
      "Developmental milestone tracking",
      "Parent-guided therapy sessions",
      "Sensory and motor stimulation",
      "Communication kickstart activities",
    ],
    icon: "Baby",
  },
  {
    id: "school-readiness",
    title: "School Readiness Programs",
    subtitle: "For Children (3–6 years)",
    description:
      "Preparing children for the academic and social demands of school through structured play, fine motor development, attention building, and social-emotional learning.",
    highlights: [
      "Pre-writing & handwriting skills",
      "Attention & focus building",
      "Social interaction practice",
      "Self-care & independence skills",
    ],
    icon: "GraduationCap",
  },
  {
    id: "group-therapy-camps",
    title: "Group Therapy & Camps",
    subtitle: "Summer Camps · Social Skills Groups · Workshops",
    description:
      "Fun, structured group sessions where children learn, play, and grow together. Our camps and groups provide a safe space for social skill building, teamwork, and confidence.",
    highlights: [
      "Summer therapy camps",
      "Social skills groups",
      "Parent awareness workshops",
      "Sibling support sessions",
    ],
    icon: "Users",
  },
];

// ── Age Groups ───────────────────────────────────────────────
export const ageGroups = [
  {
    label: "Newborns",
    range: "0 – 1 year",
    description: "Early developmental screening & sensory stimulation",
    icon: "Baby",
  },
  {
    label: "Toddlers",
    range: "1 – 3 years",
    description: "Early intervention & milestone support",
    icon: "Smile",
  },
  {
    label: "Children",
    range: "3 – 12 years",
    description: "Therapy, school readiness & social skills",
    icon: "Star",
  },
  {
    label: "Adolescents",
    range: "12 – 18 years",
    description: "Counseling, academic support & rehabilitation",
    icon: "Sparkles",
  },
  {
    label: "Adults",
    range: "18 – 60 years",
    description: "Neuro, sports & gynae rehabilitation",
    icon: "User",
  },
  {
    label: "Elderly",
    range: "60+ years",
    description: "Geriatric care, mobility & independence",
    icon: "HeartHandshake",
  },
];

// ── Process / Journey Steps ──────────────────────────────────
export const processSteps = [
  {
    num: "01",
    title: "Connect",
    desc: "Reach out via call, WhatsApp, or book online. We're here to listen and guide you from the very first step.",
  },
  {
    num: "02",
    title: "Assess",
    desc: "A thorough, compassionate evaluation by our specialists to understand your unique needs and goals.",
  },
  {
    num: "03",
    title: "Personalized Plan",
    desc: "We design a tailored therapy program — combining the right therapies, frequency, and family involvement.",
  },
  {
    num: "04",
    title: "Grow & Thrive",
    desc: "Regular sessions, progress tracking, and plan adjustments to ensure consistent growth and lasting results.",
  },
];

// ── Testimonials ─────────────────────────────────────────────
export const testimonials = [
  {
    name: "Priya Mehta",
    location: "Bengaluru",
    relation: "Mother of Arjun, age 4",
    text: "When Arjun wasn't speaking at age 2, we were so worried. Dr. Rupali and her team made us feel heard and supported. Within 6 months of speech and OT therapy, he started forming sentences. We can't thank Rugaan enough!",
    stars: 5,
  },
  {
    name: "Sneha & Rahul Verma",
    location: "Bengaluru",
    relation: "Parents of Aadhya, age 3",
    text: "The early intervention program at Rugaan was a game-changer for our daughter. The therapists are so patient and the environment feels like a second home — warm, safe, and full of encouragement.",
    stars: 5,
  },
  {
    name: "Kavitha Reddy",
    location: "Bengaluru",
    relation: "Mother of Nikhil, age 7",
    text: "Nikhil's school readiness program helped him transition smoothly into first grade. His handwriting, focus, and confidence improved so much. The team truly cares about every child's progress.",
    stars: 5,
  },
  {
    name: "Amit Sharma",
    location: "Bengaluru",
    relation: "Son of patient, age 68",
    text: "After my father's stroke, the neuro-rehab team at Rugaan helped him regain independence. The personalized approach and genuine care made all the difference in his recovery journey.",
    stars: 5,
  },
];

// ── FAQs ─────────────────────────────────────────────────────
export const faqs = [
  {
    question: "What age groups does Rugaan Healthcare work with?",
    answer:
      "We serve all age groups — from newborns to elderly adults. Our therapists specialize in early intervention for infants and toddlers, school-readiness for children, and rehabilitation services for adults and seniors.",
  },
  {
    question: "What is early intervention and why is it important?",
    answer:
      "Early intervention refers to therapy services provided to infants and toddlers (0–3 years) who show signs of developmental delay. Research shows that the brain is most adaptable in the early years, making this the ideal time to address concerns and support optimal development.",
  },
  {
    question: "Do I need a doctor's referral to visit Rugaan?",
    answer:
      "No referral is needed. You can directly book a consultation with our team. However, if you have any existing medical reports or assessments, please bring them along to help us understand your child's needs better.",
  },
  {
    question: "How long does a typical therapy session last?",
    answer:
      "Most individual therapy sessions last between 45 to 60 minutes. Group sessions and camps may be longer. The frequency and duration are tailored to each individual's needs and are discussed during the initial assessment.",
  },
  {
    question: "What conditions do you commonly work with?",
    answer:
      "We work with a wide range of conditions including developmental delays, autism spectrum disorder, ADHD, sensory processing difficulties, speech and language delays, learning disabilities, cerebral palsy, Down syndrome, and neurological conditions in adults.",
  },
  {
    question: "Can parents be involved in therapy sessions?",
    answer:
      "Absolutely! We encourage parent involvement. For young children especially, parent-guided therapy is a key part of our approach. We also offer parent counseling and home program guidance to support carry-over of skills.",
  },
];

// ── Gallery Items ────────────────────────────────────────────
export const galleryItems = [
  { title: "Therapy Room", size: "wide" },
  { title: "Play-Based Learning", size: "tall" },
  { title: "Sensory Integration", size: "small" },
  { title: "One-on-One Sessions", size: "small" },
  { title: "Group Activities", size: "wide" },
];

// ── Key Stats ────────────────────────────────────────────────
export const stats = [
  { value: "All Ages", label: "Newborn to Elderly" },
  { value: "8+", label: "Therapy Disciplines" },
  { value: "1000+", label: "Happy Families" },
];

// ── Appointment Slots ─────────────────────────────────────────
// Available appointment slots for the booking system.
// In production these would come from an API. For the demo,
// we generate slots for the next 14 days.

const generateSlots = () => {
  const slots = [];
  const today = new Date();

  for (let d = 1; d <= 14; d++) {
    const date = new Date(today);
    date.setDate(today.getDate() + d);

    // Skip Sundays
    if (date.getDay() === 0) continue;

    const dateStr = date.toISOString().split("T")[0]; // YYYY-MM-DD

    // Morning slots
    const morningTimes = ["09:00", "09:45", "10:30", "11:15"];
    // Afternoon slots
    const afternoonTimes = ["14:00", "14:45", "15:30", "16:15"];
    // Evening slots
    const eveningTimes = ["17:00", "17:45", "18:30"];

    const allTimes = [...morningTimes, ...afternoonTimes, ...eveningTimes];

    allTimes.forEach((time) => {
      // Randomly mark some slots as booked for realism
      const isBooked = Math.random() < 0.2;
      slots.push({
        id: `${dateStr}-${time}`,
        date: dateStr,
        time,
        period:
          morningTimes.includes(time)
            ? "Morning"
            : afternoonTimes.includes(time)
              ? "Afternoon"
              : "Evening",
        isBooked,
      });
    });
  }
  return slots;
};

export const appointmentSlots = generateSlots();

// Helper: get available slots for a specific date
export const getAvailableSlots = (date) =>
  appointmentSlots.filter((s) => s.date === date && !s.isBooked);

// Helper: get available dates (dates that have at least one open slot)
export const getAvailableDates = () => {
  const dates = new Set();
  appointmentSlots
    .filter((s) => !s.isBooked)
    .forEach((s) => dates.add(s.date));
  return [...dates].sort();
};

// ── Dummy Existing Appointments (for Dashboard demo) ─────────
export const dummyAppointments = [
  {
    id: 1001,
    name: "Arjun Mehta",
    childName: "Arjun",
    childAge: "4",
    email: "priya.mehta@email.com",
    phone: "+91 98765 43210",
    service: "Speech Therapy",
    date: (() => {
      const d = new Date();
      d.setDate(d.getDate() + 3);
      return d.toISOString().split("T")[0];
    })(),
    time: "10:30",
    status: "confirmed",
    dateAdded: new Date().toISOString(),
    notes: "Follow-up session — focus on articulation exercises",
  },
  {
    id: 1002,
    name: "Sneha Verma",
    childName: "Aadhya",
    childAge: "3",
    email: "sneha.verma@email.com",
    phone: "+91 91234 56789",
    service: "Occupational Therapy",
    date: (() => {
      const d = new Date();
      d.setDate(d.getDate() + 5);
      return d.toISOString().split("T")[0];
    })(),
    time: "14:00",
    status: "confirmed",
    dateAdded: new Date().toISOString(),
    notes: "Sensory integration focus — bring comfort toy",
  },
  {
    id: 1003,
    name: "Kavitha Reddy",
    childName: "Nikhil",
    childAge: "7",
    email: "kavitha.r@email.com",
    phone: "+91 87654 32100",
    service: "Special Education",
    date: (() => {
      const d = new Date();
      d.setDate(d.getDate() + 7);
      return d.toISOString().split("T")[0];
    })(),
    time: "11:15",
    status: "confirmed",
    dateAdded: new Date().toISOString(),
    notes: "Handwriting improvement program — session 4 of 8",
  },
];

// ── Nav Links ────────────────────────────────────────────────
export const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Programs", path: "/programs" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];
