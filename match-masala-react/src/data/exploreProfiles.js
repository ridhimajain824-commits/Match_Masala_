// Cards on the Explore page (copied from explore.html).
// `category` is used by the filter buttons (green, serious, new, travel).
// `searchText` is used by the search box (name + city + vibes), like data-* attributes in the original.
const exploreProfiles = [
  {
    id: "aanya", name: "Aanya", age: "23", city: "Chandigarh",
    image: "aanya.jpeg", imageClass: "profile-1",
    badge: "✈️ Travel Lover",
    personality: "Will judge you by your playlist and your chai order.",
    tags: ["✈️ Travel", "🎧 Music", "🍜 Food"],
    lookingFor: "Meaningful relationship", match: "94%",
    category: "green serious travel", searchText: "aanya chandigarh travel music food",
  },
  {
    id: "aarav", name: "Aarav", age: "25", city: "Delhi",
    image: "aarav.jpeg", imageClass: "profile-2",
    badge: "🏔️ Adventure",
    personality: "Mountain person trapped in a city with great coffee.",
    tags: ["🏔️ Trekking", "☕ Coffee", "🎮 Gaming"],
    lookingFor: "Something meaningful", match: "91%",
    category: "green serious travel", searchText: "aarav delhi trekking coffee gaming travel",
  },
  {
    id: "mehak", name: "Mehak", age: "24", city: "Amritsar",
    image: "mehak.jpeg", imageClass: "profile-3",
    badge: "📚 Intellectual",
    personality: "Looking for someone who gets my humour and my silence.",
    tags: ["📚 Books", "☕ Chai", "🎬 Films"],
    lookingFor: "Calm, genuine connection", match: "88%",
    category: "green serious new", searchText: "mehak amritsar books chai films",
  },
  {
    id: "kabir", name: "Kabir", age: "26", city: "Mumbai",
    image: "kabir.jpeg", imageClass: "profile-4",
    badge: "💼 Career Driven",
    personality: "Career driven, emotionally available, occasionally dramatic.",
    tags: ["💼 Business", "🏋️ Fitness", "🍕 Food"],
    lookingFor: "Serious relationship", match: "96%",
    category: "green serious", searchText: "kabir mumbai business fitness food",
  },
  {
    id: "kiara", name: "Kiara", age: "24", city: "Jaipur",
    image: "kiara.jpeg", imageClass: "profile-ai",
    badge: "🌱 Fresh Connection",
    personality: "Chai, books and spontaneous weekend plans.",
    tags: ["☕ Chai", "📚 Books", "✈️ Travel"],
    lookingFor: "Kind and emotionally mature", match: "93%",
    category: "green serious new travel", searchText: "kiara jaipur chai books travel",
  },
];

export default exploreProfiles;
