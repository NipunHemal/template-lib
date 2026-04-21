import type { AsaEconSchemaType } from "./schema";

export const defaultData: AsaEconSchemaType = {
  navbar: {
    brand: "ආස Econ",
    links: [
      { label: "Home", href: "/" },
      { label: "All Class", href: "/classes" },
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Dashboard", href: "/dashboard" },
    ],
    loginLabel: "Login",
    enrollLabel: "Enroll Now",
  },

  hero: {
    eyebrow: "ASA ECON — The Premium Econ Academy",
    titleBrand: "ආස Econ",
    titleMain: "ලංකාවේ ගුණාත්මකම Econ පංතිය",
    subtitle:
      "Master A/L Economics with Sri Lanka's leading educator. නවීන ආර්ථික විද්‍යාවේ සංකීර්ණතා ඉතා සරලව.",
    primaryCta: "Start Learning",
    secondaryCta: "Watch how it works",
    image: {
      // Source used local /student-hero.png; library requires online placeholders
      src: "https://picsum.photos/seed/asa-econ-student-hero/900/900",
      alt: "Student learning",
    },
  },

  whyUs: {
    badge: "The Methodology",
    titlePrefix: "Why choose",
    titleBrand: "ආස Econ",
    titleSuffix: "?",
    description:
      "We believe authentic economic insight requires both historical perspective and modern analytical tools. ආර්ථික විද්‍යාව යනු හුදෙක් විෂයයක් පමණක් නොව එය ලෝකය දකින කවුළුවකි.",
    items: [
      {
        icon: "Sparkles",
        title: "Curated Syllabus (විශිෂ්ට ඉගැන්වීම් රටාව)",
        desc: "විෂය නිර්දේශය මුල සිට අගට ඉතා සරලව සහ පැහැදිලිව, ඕනෑම මට්ටමක දරුවෙකුට තේරුම් ගත හැකි පරිදි ආවරණය කිරීම.",
        accent: "#4C3BCF",
        bgAccent: "from-[#4C3BCF]/8 to-transparent",
      },
      {
        icon: "Brain",
        title: "Practical Knowledge (ප්‍රායෝගික දැනුම)",
        desc: "හුදු කටපාඩම් කිරීමෙන් ඔබ්බට ගොස්, න්‍යායාත්මක කරුණු ප්‍රායෝගික ලෝකය හා සම්බන්ධ කරමින් ගැඹුරු අවබෝධයක් ලබා දීම.",
        accent: "#7C5CFC",
        bgAccent: "from-[#7C5CFC]/8 to-transparent",
      },
      {
        icon: "Globe",
        title: "Past Paper Discussion (ප්‍රශ්න පත්‍ර සාකච්ඡාව)",
        desc: "පසුගිය වසරවල ප්‍රශ්න පත්‍ර සහ අනුමාන ප්‍රශ්න පත්‍ර මගින් විභාගයට ඉහළම ලකුණු ලබාගැනීමට මනා පුහුණුවක් ලබා දීම.",
        accent: "#0EA5E9",
        bgAccent: "from-[#0EA5E9]/8 to-transparent",
      },
      {
        icon: "Users",
        title: "Continuous Evaluation (නිරන්තර ඇගයීම)",
        desc: "සෑම පාඩමක් අවසානයේම පරීක්ෂණ පවත්වා දරුවන්ගේ මට්ටම නිරන්තරයෙන් ඇගයීමට ලක් කරමින් නිසි මඟ පෙන්වීම.",
        accent: "#F3D39A",
        bgAccent: "from-[#F3D39A]/20 to-transparent",
      },
    ],
  },

  popularClasses: {
    badge: "Our Curriculum",
    title: "Popular Classes & Modules",
    description:
      "අපගේ සිසුන් වඩාත්ම කැමති සහ ඉහළම ශ්‍රේණිගත කිරීම් සහිත පාඩම් පෙළක් මෙහි දැක්වේ.",
    viewAllLabel: "Browse all modules / සියලුම පාඩම් බලන්න",
    viewAllHref: "/classes",
    cardCtaLabel: "පංතියට එක්වන්න",
    classes: [
      {
        icon: "BarChart2",
        iconColor: "#4C3BCF",
        iconBg: "#EEF0FF",
        title: "Macroeconomic Theory 101",
        teacher: "Dr. Elena Vance",
        duration: "18 hours",
        rating: 4.9,
        reviews: 1243,
        tag: "Beginner",
        tagColor: "bg-emerald-50 text-emerald-700",
      },
      {
        icon: "Globe",
        iconColor: "#0EA5E9",
        iconBg: "#E0F4FF",
        title: "Foundations of Financial Markets",
        teacher: "Prof. James Holloway",
        duration: "22 hours",
        rating: 4.8,
        reviews: 987,
        tag: "Intermediate",
        tagColor: "bg-sky-50 text-sky-700",
      },
      {
        icon: "TrendingUp",
        iconColor: "#7C5CFC",
        iconBg: "#F0EDFF",
        title: "Econometrics for Modern Insights",
        teacher: "Dr. Priya Nair",
        duration: "26 hours",
        rating: 4.9,
        reviews: 762,
        tag: "Advanced",
        tagColor: "bg-violet-50 text-violet-700",
      },
      {
        icon: "DollarSign",
        iconColor: "#F59E0B",
        iconBg: "#FEF3C7",
        title: "Monetary Policy & Central Banking",
        teacher: "Prof. Alan Chen",
        duration: "14 hours",
        rating: 4.7,
        reviews: 634,
        tag: "Intermediate",
        tagColor: "bg-amber-50 text-amber-700",
      },
      {
        icon: "BookOpen",
        iconColor: "#10B981",
        iconBg: "#D1FAE5",
        title: "Development Economics",
        teacher: "Dr. Sasha Williams",
        duration: "20 hours",
        rating: 4.8,
        reviews: 521,
        tag: "Beginner",
        tagColor: "bg-emerald-50 text-emerald-700",
      },
      {
        icon: "PieChart",
        iconColor: "#EF4444",
        iconBg: "#FEE2E2",
        title: "Game Theory & Strategic Thinking",
        teacher: "Prof. Marco Silva",
        duration: "16 hours",
        rating: 4.9,
        reviews: 890,
        tag: "Advanced",
        tagColor: "bg-red-50 text-red-700",
      },
    ],
  },

  whatsAppCta: {
    badge: "Stay Updated",
    titleLine1: "Join the ආස Econ",
    titleLine2: "WhatsApp Channel",
    subtitle:
      "පංතියට අදාළ නිවේදන සහ දිනපතා ආර්ථික විද්‍යා කරුණු ඔබගේ දුරකථනයටම ගෙන්වා ගන්න.",
    ctaLabel: "Join the Channel",
    ctaHref: "https://whatsapp.com/channel/economia-atelier",
  },

  instructor: {
    eyebrow: "About the Instructor",
    title: "Teaching Economics\nthe Right Way.",
    bio: {
      prefix: "අපගේ ප්‍රධාන ගුරුවරයා කැපවීමෙන් යුත් ",
      highlight: "උසස් පෙළ ආර්ථික විද්‍යා විශේෂඥයෙක්",
      suffix:
        " වන අතර ඔහු මේ වන විට සිසුන් දහස් ගණනකට ජාතික ආර්ථික විද්‍යා විෂය නිර්දේශය සාර්ථකව උගන්වා ඇත. සංකීර්ණ න්‍යායන් සරලව ඉගැන්වීම කෙරෙහි ඔහු දක්වන උනන්දුව කැපී පෙනේ.",
    },
    image: {
      // Source used local /student-hero-old.png
      src: "https://picsum.photos/seed/asa-econ-instructor/800/1000",
      alt: "Lead Economics Instructor",
    },
    skills: [
      {
        icon: "GraduationCap",
        title: "Qualified Educator",
        desc: "උසස් පෙළ ආර්ථික විද්‍යා විෂය පිළිබඳ මනා පළපුරුද්දක් සහිත, ජාතික විෂය නිර්දේශය පිළිබඳ පුළුල් දැනුමක් ඇති ගුරුවරයෙකි.",
      },
      {
        icon: "BookOpen",
        title: "Bilingual Classes",
        desc: "සිංහල හා ඉංග්‍රීසි මාධ්‍ය දෙකෙන්ම පංති පැවැත්වෙන අතර, සෑම දරුවෙකුටම විෂය කාරණා මනාව අවබෝධ වන පරිදි ඉගැන්වීම් සිදු කෙරේ.",
      },
      {
        icon: "Clock",
        title: "Flexible Learning",
        desc: "ඔන්ලයින් (Online) මෙන්ම භෞතික (Physical) පංති පහසුකම් ද සහිත බැවින්, දිවයින පුරා සිටින දරුවන්ට උසස් මට්ටමේ අධ්‍යාපනයක් ලබා ගැනීමට අවස්ථාව සලසා ඇත.",
      },
    ],
  },

  privateJournal: {
    titlePrefix: "Subscribe to our",
    titleAccent: "Private Journal",
    subtitle:
      "Econ ලෝකයේ නවතම තොරතුරු සහ විශේෂිත පාඩම් සටහන් සතිපතා ඔබගේ විද්‍යුත් තැපෑලට ලබා ගන්න.",
    inputPlaceholder: "Your Email Address",
    buttonLabel: "Subscribe",
  },

  footer: {
    brand: "ආස Econ",
    copyright:
      "© 2024 ආස Econ. Cultivating economic wisdom through curated learning.",
    exploreTitle: "Explore",
    exploreLinks: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
    resourcesTitle: "Resources",
    resourcesLinks: [
      { label: "FAQ", href: "#" },
      { label: "Careers", href: "#" },
    ],
    connectTitle: "Connect",
  },
};
