// Full profile details shown on the profile page (?id=aanya etc.)
// Copied word-for-word from the original profile.html "profiles" object.
const profiles = {
  aanya: {
    name: "Aanya",
    age: "23",
    city: "Chandigarh",
    profession: "Designer",
    image: "aanya.jpeg",
    match: "94%",
    vibeBadge: "✈️ Travel Lover",
    personality:
      "A creative, warm personality who enjoys good music, great food and conversations that don't feel forced.",
    about:
      "Aanya is a designer from Chandigarh who believes the best conversations usually start with something simple — a playlist, a chai order or a completely random travel story. She enjoys exploring new places, discovering good food and keeping life interesting without making everything complicated.",
    lookingFor:
      "Someone kind, emotionally mature and genuinely interested in building a meaningful relationship.",
    values: "Honesty, kindness and emotional maturity.",
    communication: "Open conversations with a little humour.",
    lifestyle: "Social, creative and travel-friendly.",
    future: "Looking for something meaningful and long-term.",
    vibes: ["✈️ Travel Lover", "🎧 Music Person", "🍜 Foodie", "☕ Chai Conversations", "💚 Emotionally Mature"],
    greenFlags: [
      "💚 Communicates openly",
      "💚 Respects boundaries",
      "💚 Supports partner's goals",
      "💚 Values genuine conversations",
      "💚 Keeps things light without avoiding serious talks",
    ],
    fun: [
      ["☕", "Chai order", "Masala chai"],
      ["✈️", "Weekend", "Short trips"],
      ["🎧", "Current obsession", "New playlists"],
      ["🍜", "Ideal date", "Food + long conversation"],
      ["💕", "Love language", "Quality time"],
    ],
    compatibility: [
      ["Communication", 92],
      ["Lifestyle", 90],
      ["Values", 96],
      ["Relationship Intent", 94],
    ],
  },

  aarav: {
    name: "Aarav",
    age: "25",
    city: "Delhi",
    profession: "Software Dev",
    image: "aarav.jpeg",
    match: "91%",
    vibeBadge: "🏔️ Adventure Person",
    personality:
      "A calm city professional who would rather spend a weekend in the mountains than inside another shopping mall.",
    about:
      "Aarav is a software developer from Delhi with a serious love for mountains and coffee. He enjoys trekking, gaming and conversations that can move from completely random topics to surprisingly deep discussions.",
    lookingFor:
      "Someone grounded, curious and emotionally mature who is ready to build something real.",
    values: "Consistency, honesty and mutual respect.",
    communication: "Calm, direct and thoughtful.",
    lifestyle: "Career-focused but always ready for an adventure.",
    future: "Interested in a meaningful long-term relationship.",
    vibes: ["🏔️ Trekking", "☕ Coffee Person", "🎮 Gaming", "🌱 Ambitious", "💚 Emotionally Mature"],
    greenFlags: [
      "💚 Consistent communication",
      "💚 Respects personal space",
      "💚 Supports career goals",
      "💚 Makes time for people he values",
      "💚 Doesn't play mind games",
    ],
    fun: [
      ["☕", "Coffee order", "Strong cold coffee"],
      ["🏔️", "Weekend", "Mountain escape"],
      ["🎮", "Free time", "Gaming"],
      ["🌄", "Ideal date", "Coffee + a long walk"],
      ["💕", "Love language", "Quality time"],
    ],
    compatibility: [
      ["Communication", 88],
      ["Lifestyle", 92],
      ["Values", 94],
      ["Relationship Intent", 93],
    ],
  },

  mehak: {
    name: "Mehak",
    age: "24",
    city: "Amritsar",
    profession: "Architect",
    image: "mehak.jpeg",
    match: "88%",
    vibeBadge: "📚 Quiet Intellectual",
    personality:
      "An introvert-friendly personality who appreciates humour, comfortable silence and conversations with substance.",
    about:
      "Mehak is an architect from Amritsar who enjoys books, chai and films. She is comfortable with quiet moments and believes a good relationship should not require constant conversation to feel connected.",
    lookingFor:
      "Someone who understands both her humour and her quieter side and wants a calm, genuine relationship.",
    values: "Respect, emotional maturity and authenticity.",
    communication: "Thoughtful and honest, with time to process.",
    lifestyle: "Creative, relaxed and slightly introverted.",
    future: "Looking for a stable and meaningful relationship.",
    vibes: ["📚 Book Lover", "☕ Chai Person", "🎬 Film Lover", "🌱 Introvert", "💚 Deep Conversations"],
    greenFlags: [
      "💚 Listens carefully",
      "💚 Respects boundaries",
      "💚 Values emotional honesty",
      "💚 Doesn't force conversations",
      "💚 Appreciates individuality",
    ],
    fun: [
      ["☕", "Chai order", "Adrak chai"],
      ["📚", "Weekend", "Book + quiet café"],
      ["🎬", "Ideal evening", "Good film"],
      ["💬", "Favourite conversation", "Late-night deep talks"],
      ["💕", "Love language", "Acts of care"],
    ],
    compatibility: [
      ["Communication", 94],
      ["Lifestyle", 87],
      ["Values", 96],
      ["Relationship Intent", 91],
    ],
  },

  kabir: {
    name: "Kabir",
    age: "26",
    city: "Mumbai",
    profession: "Entrepreneur",
    image: "kabir.jpeg",
    match: "96%",
    vibeBadge: "💼 Career Driven",
    personality:
      "Ambitious, expressive and emotionally available — with just enough drama to keep things interesting.",
    about:
      "Kabir is an entrepreneur from Mumbai who takes his career seriously but doesn't believe life should be all work. He enjoys fitness, good food and conversations where both people can be honest about what they want.",
    lookingFor:
      "Someone confident, kind and serious about building a partnership rather than simply checking boxes.",
    values: "Ambition, loyalty and emotional honesty.",
    communication: "Direct, expressive and open.",
    lifestyle: "Busy, social and goal-oriented.",
    future: "Looking for a serious long-term relationship.",
    vibes: ["💼 Ambitious", "🏋️ Fitness", "🍕 Foodie", "😂 Playful", "💚 Emotionally Available"],
    greenFlags: [
      "💚 Communicates clearly",
      "💚 Emotionally available",
      "💚 Has personal goals",
      "💚 Supports independence",
      "💚 Takes commitment seriously",
    ],
    fun: [
      ["🍕", "Food order", "Order everything"],
      ["🏋️", "Weekend", "Gym + brunch"],
      ["💼", "Current obsession", "Building things"],
      ["🌆", "Ideal date", "Dinner + city walk"],
      ["💕", "Love language", "Words + quality time"],
    ],
    compatibility: [
      ["Communication", 95],
      ["Lifestyle", 91],
      ["Values", 97],
      ["Relationship Intent", 98],
    ],
  },

  kiara: {
    name: "Kiara",
    age: "24",
    city: "Jaipur",
    profession: "UX Researcher",
    image: "kiara.jpeg",
    match: "93%",
    vibeBadge: "🌱 Fresh Connection",
    personality:
      "Curious, thoughtful and happiest somewhere between a good book, a cup of chai and a spontaneous plan.",
    about:
      "Kiara is a UX researcher from Jaipur who enjoys understanding people almost as much as she enjoys books and chai. She likes spontaneous weekend plans, thoughtful conversations and people who are comfortable being themselves.",
    lookingFor:
      "Someone kind, curious and emotionally mature who is interested in a genuine relationship.",
    values: "Curiosity, kindness and emotional maturity.",
    communication: "Thoughtful, curious and honest.",
    lifestyle: "Balanced, creative and occasionally spontaneous.",
    future: "Open to a serious relationship with the right person.",
    vibes: ["☕ Chai Person", "📚 Books", "✈️ Travel", "🧠 Curious Mind", "💚 Emotionally Mature"],
    greenFlags: [
      "💚 Curious about people",
      "💚 Communicates honestly",
      "💚 Respects differences",
      "💚 Values personal growth",
      "💚 Comfortable with vulnerability",
    ],
    fun: [
      ["☕", "Chai order", "Elaichi chai"],
      ["📚", "Weekend", "Book + café"],
      ["✈️", "Next trip", "Somewhere new"],
      ["💕", "Ideal date", "Walk + conversation"],
      ["✨", "Love language", "Thoughtful gestures"],
    ],
    compatibility: [
      ["Communication", 93],
      ["Lifestyle", 89],
      ["Values", 95],
      ["Relationship Intent", 91],
    ],
  },
};

export default profiles;
