import { 
  FaBookOpen, FaCalculator, FaFlask, 
  FaPalette, FaGlobeAmericas, FaRunning 
} from 'react-icons/fa';

export const subjectData: Record<string, any> = {
  literacy: {
    title: "Literacy & Language",
    icon: FaBookOpen,
    color: "text-blue-600",
    bg: "bg-blue-50",
    accent: "bg-blue-600",
    description: "Building the foundation of communication through phonics, reading, and self-expression.",
    outcomes: ["Confidence in Reading", "Articulate Speaking", "Grammar Mastery"],
    modules: [
      { name: "Phonics Mastery", detail: "Developing phonetic awareness and decoding skills using our proprietary sound-to-symbol method." },
      { name: "Storytelling Workshops", detail: "Structuring narratives and character development through collaborative storyboarding." },
      { name: "Public Speaking", detail: "Building confidence in presenting complex ideas to peers in a supportive environment." }
    ]
  },
  math: {
    title: "Math Explorers",
    icon: FaCalculator,
    color: "text-rose-600",
    bg: "bg-rose-50",
    accent: "bg-rose-600",
    description: "Turning abstract numbers into tangible logical skills through play and problem-solving.",
    outcomes: ["Logical Deduction", "Numerical Literacy", "Pattern Recognition"],
    modules: [
      { name: "Spatial Reasoning", detail: "Understanding geometry through 3D building blocks and architectural challenges." },
      { name: "Mental Math", detail: "Quick calculation techniques that treat numbers like a second language." },
      { name: "Logic Puzzles", detail: "Developing critical thinking through game theory and real-world strategy simulations." }
    ]
  },
  stem: {
    title: "STEM Discovery",
    icon: FaFlask,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    accent: "bg-emerald-600",
    description: "Exploring the natural and digital worlds through experimentation and logic.",
    outcomes: ["Scientific Inquiry", "Algorithmic Thinking", "Environmental Literacy"],
    modules: [
      { name: "Young Scientists", detail: "Weekly hands-on chemistry and physics experiments that spark curiosity." },
      { name: "Intro to Robotics", detail: "Understanding basic logic gates and sequencing with interactive hardware." },
      { name: "Nature Study", detail: "Biology explored through our on-campus garden ecosystem." }
    ]
  },
  arts: {
    title: "Creative Arts",
    icon: FaPalette,
    color: "text-amber-600",
    bg: "bg-amber-50",
    accent: "bg-amber-600",
    description: "Expressing ideas through painting, sculpture, and musical performance.",
    outcomes: ["Visual Literacy", "Musical Rhythm", "Creative Self-Confidence"],
    modules: [
      { name: "Fine Arts Studio", detail: "Exploring mediums from charcoal to watercolor while studying famous art movements." },
      { name: "Global Rhythms", detail: "Introduction to percussion and melody from cultures around the world." },
      { name: "Drama & Movement", detail: "Building empathy and presence through improvisational theater and roleplay." }
    ]
  },
  world: {
    title: "World Studies",
    icon: FaGlobeAmericas,
    color: "text-purple-600",
    bg: "bg-purple-50",
    accent: "bg-purple-600",
    description: "Exploring geography and history to become kind, informed global citizens.",
    outcomes: ["Cultural Empathy", "Geographic Literacy", "Historical Context"],
    modules: [
      { name: "Global Explorers", detail: "Mapping continents and learning the traditions of our diverse student body." },
      { name: "Junior Civics", detail: "Understanding community roles, leadership, and how societies work together." },
      { name: "Ancestry & Time", detail: "A look into historical timelines through the lens of individual family stories." }
    ]
  },
  physical: {
    title: "Physical Play",
    icon: FaRunning,
    color: "text-orange-600",
    bg: "bg-orange-50",
    accent: "bg-orange-600",
    description: "Building strong bodies and teamwork through sports and outdoor active play.",
    outcomes: ["Motor Skill Mastery", "Team Coordination", "Resilience"],
    modules: [
      { name: "Agility Circuits", detail: "Developing balance, coordination, and speed through obstacle-based play." },
      { name: "Team Tactics", detail: "Learning the fundamentals of cooperation through soccer, basketball, and tag." },
      { name: "Mindful Movement", detail: "Introduction to yoga and stretching to build body awareness and focus." }
    ]
  }
};