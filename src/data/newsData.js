// src/data/newsData.js
export const newsArticles = [
  {
    id: 1,
    title: "The Garden Project: Learning to Grow",
    category: "Campus Life",
    date: "Feb 10, 2026",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200",
    content: `
      Today marked a significant milestone for our youngest learners at The Nexus School. Under the guidance of our resident horticulturist, the Kindergarten class successfully harvested their very first batch of organic carrots and radishes from the campus garden.
      
      The Garden Project isn't just about growing food; it's a living classroom. Over the past three months, students have been tracking weather patterns, studying the role of earthworms in soil health, and learning the patience required to nurture life from a tiny seed.
      
      "It's about connecting children to the source of their nutrition," says Lead Teacher Maria Gonzales. "When a child grows a vegetable themselves, they are far more likely to try it and appreciate the effort that goes into farming."
    `,
    author: "Elena Rodriguez",
    role: "Campus Coordinator"
  }
];

export const getArticleById = (id) => {
  return newsArticles.find(article => article.id === Number(id));
};