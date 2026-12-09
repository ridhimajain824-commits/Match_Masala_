// ADAPTERS: turn a saved account (from the signup form) into the same shape as the built-in
// profiles, so new people appear in the Trending, Explore and profile pages without any new layout.

// Stable, URL-safe id for a user profile, e.g. "user-6a6f..." (hex of the email).
export function userIdFromEmail(email) {
  const hex = Array.from(new TextEncoder().encode(email))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
  return `user-${hex}`;
}

// Labels used for the chips, so the emoji-prefixed tags look like the built-in ones
function vibeTags(profile) {
  const placeIcon = profile.place === "Beaches" ? "🌊" : "🏔️";
  return [
    profile.vibe,
    profile.drink ? `☕ ${profile.drink}` : null,
    profile.place ? `${placeIcon} ${profile.place}` : null,
  ].filter(Boolean);
}

// Card in the "Trending Rishtas" grid (same shape as data/trendingProfiles.js)
export function toTrendingCard(account, position) {
  const p = account.profile;
  return {
    id: account.id,
    number: String(position + 1).padStart(2, "0"),
    name: p.name,
    age: p.age,
    image: p.photo,
    imageClass: "profile-user",
    location: `📍 ${p.city} • 🎓 ${p.education}`,
    bio: `“${p.bio || "New here and ready to be found."}”`,
    tags: vibeTags(p),
    match: "New",
  };
}

// Card on the Explore page (same shape as data/exploreProfiles.js)
export function toExploreCard(account) {
  const p = account.profile;
  const tags = vibeTags(p);
  return {
    id: account.id,
    name: p.name,
    age: p.age,
    city: p.city,
    image: p.photo,
    imageClass: "profile-user",
    badge: p.vibe || "🌱 New Here",
    personality: p.bio || "New here and ready to be found.",
    tags,
    lookingFor: p.looking_for,
    match: "New",
    category: "green serious new", // "New" so it appears under the "New Here" filter
    searchText: [p.name, p.city, p.vibe, p.drink, p.place, p.looking_for, p.education]
      .filter(Boolean)
      .join(" ")
      .toLowerCase(),
  };
}

// Full profile for the profile page (same shape as data/profiles.js).
// Fields the signup form does not collect say "Not added yet" instead of making something up.
// `compatibility` and `greenFlags` are left out, so those sections are hidden on the page.
export function toDetailProfile(account) {
  const p = account.profile;
  return {
    name: p.name,
    age: p.age,
    city: p.city,
    profession: p.education,
    image: p.photo,
    match: "New",
    vibeBadge: p.vibe || "🌱 New Here",
    personality: p.bio || "New on Match Masala.",
    about: p.bio || "This profile was created on Match Masala. More details will appear here as the person adds them.",
    lookingFor: p.looking_for || "Not added yet",
    values: p.vibe || "Not added yet",
    communication: "Not added yet",
    lifestyle: "Not added yet",
    future: p.looking_for || "Not added yet",
    vibes: vibeTags(p),
    greenFlags: [],
    fun: [
      ["☕", "Drink", p.drink || "Not added yet"],
      ["🏔️", "Mountains or beaches", p.place || "Not added yet"],
      ["🎓", "Education", p.education || "Not added yet"],
    ],
  };
}
