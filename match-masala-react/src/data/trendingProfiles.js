// Cards in the "Trending Rishtas" section on the home page (copied from index.html)
const trendingProfiles = [
  {
    id: "aanya", number: "01", name: "Aanya", age: "23", image: "aanya.jpeg", imageClass: "profile-1",
    location: "📍 Chandigarh • 🎨 Designer",
    bio: "“Will judge you by your playlist and your chai order.”",
    tags: ["✈️ Travel", "🎧 Music", "🍜 Food"], match: "94%",
  },
  {
    id: "aarav", number: "02", name: "Aarav", age: "25", image: "aarav.jpeg", imageClass: "profile-2",
    location: "📍 Delhi • 💻 Software Dev",
    bio: "“Mountain person trapped in a city with great coffee.”",
    tags: ["🏔️ Trekking", "☕ Coffee", "🎮 Gaming"], match: "91%",
  },
  {
    id: "mehak", number: "03", name: "Mehak", age: "24", image: "mehak.jpeg", imageClass: "profile-3",
    location: "📍 Amritsar • 📚 Architect",
    bio: "“Looking for someone who gets my humour and my silence.”",
    tags: ["📚 Books", "☕ Chai", "🎬 Films"], match: "88%",
  },
  {
    id: "kabir", number: "04", name: "Kabir", age: "26", image: "kabir.jpeg", imageClass: "profile-4",
    location: "📍 Mumbai • 📈 Entrepreneur",
    bio: "“Career driven, emotionally available, occasionally dramatic.”",
    tags: ["💼 Business", "🏋️ Fitness", "🍕 Food"], match: "96%",
  },
  {
    id: "kiara", number: "05", name: "Kiara", age: "24", image: "kiara.jpeg", imageClass: "profile-ai",
    isAi: true, // this card has the extra "ai-profile-card" class in the original
    location: "📍 Jaipur • 🧠 UX Researcher",
    bio: "“Chai, books and spontaneous weekend plans. Looking for someone kind, curious and emotionally mature.”",
    tags: ["☕ Chai", "📚 Books", "✈️ Travel"], match: "93%",
  },
];

export default trendingProfiles;
