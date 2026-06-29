import type {
  ServiceItem,
  PortfolioItem,
  WhyChooseUsItem,
  Testimonial,
  NavLink,
} from "@/types";

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Why Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const services: ServiceItem[] = [
  {
    icon: "Palette",
    title: "UI/UX Design",
    description:
      "We craft intuitive, visually stunning interfaces that delight users and drive engagement. From wireframes to polished prototypes.",
  },
  {
    icon: "Code2",
    title: "Web Development",
    description:
      "High-performance websites and web apps built with modern technologies — Next.js, TypeScript, and scalable architecture.",
  },
  {
    icon: "TrendingUp",
    title: "Brand Strategy",
    description:
      "We build cohesive brand identities that communicate your values, differentiate you from competitors, and resonate with your audience.",
  },
  {
    icon: "Megaphone",
    title: "Digital Marketing",
    description:
      "Data-driven campaigns across SEO, paid ads, and social channels to grow your audience and convert visitors into customers.",
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Luminary Finance",
    category: "Web Development",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    link: "#",
  },
  {
    id: 2,
    title: "Bloom Health App",
    category: "UI/UX Design",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    link: "#",
  },
  {
    id: 3,
    title: "Orbit SaaS Platform",
    category: "Brand Strategy",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    link: "#",
  },
  {
    id: 4,
    title: "Verdant Ecommerce",
    category: "Web Development",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    link: "#",
  },
  {
    id: 5,
    title: "Pulse Social Dashboard",
    category: "Digital Marketing",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
    link: "#",
  },
  {
    id: 6,
    title: "Nexus Mobile App",
    category: "UI/UX Design",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    link: "#",
  },
];

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    icon: "Lightbulb",
    title: "Creative Team",
    description:
      "A passionate team of designers and developers who bring fresh ideas and bold thinking to every project.",
  },
  {
    icon: "Zap",
    title: "Fast Delivery",
    description:
      "We move quickly without cutting corners. Projects delivered on time with our streamlined, agile workflow.",
  },
  {
    icon: "Cpu",
    title: "Modern Technologies",
    description:
      "We use the latest tools — Next.js, TypeScript, Framer Motion — to build fast, scalable, future-ready products.",
  },
  {
    icon: "Smartphone",
    title: "Responsive Design",
    description:
      "Every product we build looks and works beautifully across all screen sizes, from mobile to widescreen.",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Chen",
    company: "Luminary Finance",
    role: "CEO & Co-founder",
    rating: 5,
    review:
      "NovaFusion completely transformed our digital presence. The team delivered a website that exceeded every expectation — fast, beautiful, and our conversion rate jumped 40% in the first month.",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah&backgroundColor=b6e3f4",
  },
  {
    id: 2,
    name: "Marcus Rivera",
    company: "Orbit SaaS",
    role: "Head of Product",
    rating: 5,
    review:
      "The UX overhaul they did for our platform was a game-changer. User onboarding time dropped by half, and our support tickets fell dramatically. They just get it.",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Marcus&backgroundColor=c0aede",
  },
  {
    id: 3,
    name: "Priya Nair",
    company: "Bloom Health",
    role: "Marketing Director",
    rating: 5,
    review:
      "Working with NovaFusion was seamless from day one. They understood our brand immediately and delivered a cohesive identity that our customers genuinely love.",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Priya&backgroundColor=d1f4cc",
  },
];
