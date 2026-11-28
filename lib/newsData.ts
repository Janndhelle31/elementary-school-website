import { 
  FaLeaf, FaMicrochip, FaBullhorn, FaStar, FaGraduationCap 
} from 'react-icons/fa';
import { IconType } from 'react-icons';

export interface NewsArticle {
  id: number;
  title: string;
  category: 'Campus Life' | 'Academic' | 'Events' | 'Announcements';
  date: string;
  excerpt: string;
  content: string; // The full story body
  author: string;
  role: string;
  image: string;
  icon: IconType;
  featured?: boolean;
}

export const newsArticles: NewsArticle[] = [
  {
    id: 1,
    title: "The Garden Project: Learning to Grow",
    category: "Campus Life",
    date: "Feb 10, 2026",
    excerpt: "Our Kindergarteners harvested their first batch of organic carrots today, learning about ecosystems and nutrition.",
    content: "The Nexus Garden Project has officially yielded its first harvest. What started as a small patch of soil in the north courtyard has become a living laboratory. \n\nStudents spent the morning learning about root systems and the importance of organic farming. 'It tastes better because we grew it,' said one young gardener. The project aims to supply the school cafeteria with fresh herbs by the end of the spring term.",
    author: "Sarah Jenkins",
    role: "Sustainability Coordinator",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800",
    icon: FaLeaf,
    featured: true
  },
  {
    id: 2,
    title: "Annual STEM Fair: Future Engineers",
    category: "Academic",
    date: "Feb 05, 2026",
    excerpt: "From cardboard robots to solar-powered cars, see the highlights from this year's incredible STEM exhibition.",
    content: "This year's STEM Fair showcased the brilliant minds of our student body. The gymnasium was transformed into a hub of innovation, featuring over 50 projects. \n\nOne highlight was the 'Cardboard City' initiative, where younger students applied structural engineering principles to build resilient models. Meanwhile, the senior lab presented solar-powered vehicle prototypes that achieved record speeds on our test track. Faculty noted a significant increase in interdisciplinary projects this year.",
    author: "Dr. Marcus Chen",
    role: "Head of Science Department",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    icon: FaMicrochip,
  },
  {
    id: 3,
    title: "New Arts Wing Construction Begins",
    category: "Announcements",
    date: "Jan 28, 2026",
    excerpt: "We are expanding! The new Nexus Arts Wing will feature a professional pottery studio and a digital media lab.",
    content: "Groundbreaking has officially begun on the Nexus Arts Wing. This $2M expansion is designed to provide students with industry-standard creative tools. \n\nThe new facility will include a sound-proof recording studio, 15 high-end digital art stations, and an outdoor amphitheater for drama performances. Completion is expected by September 2026.",
    author: "Elena Rodriguez",
    role: "Arts Director",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800",
    icon: FaBullhorn,
  },
  {
    id: 4,
    title: "Alumni Spotlight: Class of 2015",
    category: "Campus Life",
    date: "Jan 20, 2026",
    excerpt: "Meet the graduates who are now making waves in sustainable architecture and international law.",
    content: "Ten years after graduation, the Class of 2015 returned to campus to share their journeys. From designing carbon-neutral skyscrapers in Singapore to practicing human rights law at the UN, our alumni continue to embody the school's mission of global citizenship.",
    author: "James Wilson",
    role: "Alumni Relations",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
    icon: FaGraduationCap,
  },
  {
    id: 5,
    title: "Parent-Teacher Workshop: Emotional Literacy",
    category: "Events",
    date: "Jan 15, 2026",
    excerpt: "Join Dr. Sarah Jenkins for an evening dedicated to understanding and supporting your child's emotional growth.",
    content: "Our latest workshop focused on 'The Language of Feeling.' Over 100 parents joined us to discuss strategies for building resilience and empathy in children. The session provided practical tools for navigating the digital age's unique social pressures.",
    author: "Dr. Sarah Jenkins",
    role: "School Psychologist",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800",
    icon: FaStar,
  }
];

export const getArticleById = (id: string | string[] | undefined) => {
  return newsArticles.find(article => article.id === Number(id));
};

export const notices = [
  { text: "Winter Break starts Dec 20th", type: "Urgent" },
  { text: "Pizza Friday moved to Thursday", type: "Food" },
  { text: "Lost & Found clearing on Friday", type: "Info" },
  { text: "Spring Term Registration open", type: "Reminder" }
];

export const snapshotImages = [
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=60&w=400",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=60&w=400",
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=60&w=400",
  "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=60&w=400"
];