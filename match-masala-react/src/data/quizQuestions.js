// The 15 "Vibe Check" questions (copied from quiz.html).
//  name      : the radio group name (q1 ... q15)
//  fun       : true for the playful questions (they use the "fun-question" style)
//  layout    : "two" | "three" | "" -> which answer-grid style to use
//  scored    : true for the 9 "serious" questions that decide the result
//  options   : { value, text, icon? }   (value "fun" for playful questions)
const quizQuestions = [
  { number: "01", category: "💘 RELATIONSHIP", title: "What brings you here today?", name: "q1", fun: false, layout: "", scored: true,
    options: [
      { value: "0", icon: "🌱", text: "Just meeting new people" },
      { value: "1", icon: "💜", text: "Looking for meaningful connections" },
      { value: "2", icon: "💍", text: "Hoping to find my life partner" },
    ] },
  { number: "02", category: "🌙 PERSONALITY", title: "Are you a Night Owl or Morning Person?", name: "q2", fun: true, layout: "two", scored: false,
    options: [
      { value: "fun", text: "Night Owl 🌙" },
      { value: "fun", text: "Morning Person ☀️" },
    ] },
  { number: "03", category: "💚 VALUES", title: "How serious are you about relationships?", name: "q3", fun: false, layout: "", scored: true,
    options: [
      { value: "0", text: "Just seeing where things go" },
      { value: "1", text: "Open to commitment" },
      { value: "2", text: "Ready for marriage" },
    ] },
  { number: "04", category: "🐶 FUN STUFF", title: "Dogs or Cats?", name: "q4", fun: true, layout: "two", scored: false,
    options: [
      { value: "fun", text: "Dogs 🐶" },
      { value: "fun", text: "Cats 🐱" },
    ] },
  { number: "05", category: "⏳ FUTURE", title: "Ideal timeline?", name: "q5", fun: false, layout: "", scored: true,
    options: [
      { value: "0", text: "No expectations" },
      { value: "1", text: "Relationship within a year" },
      { value: "2", text: "Marriage within 1–3 years" },
    ] },
  { number: "06", category: "✈️ LIFESTYLE", title: "Travel or Homebody?", name: "q6", fun: true, layout: "three", scored: false,
    options: [
      { value: "fun", text: "Travel ✈️" },
      { value: "fun", text: "Homebody 🏡" },
      { value: "fun", text: "Balanced ⚖️" },
    ] },
  { number: "07", category: "☕ FIRST DATE", title: "What kind of first date sounds best?", name: "q7", fun: false, layout: "", scored: true,
    options: [
      { value: "0", text: "Coffee & good vibes" },
      { value: "1", text: "Deep conversations" },
      { value: "2", text: "Building something real together" },
    ] },
  { number: "08", category: "💬 PERSONALITY", title: "How do you recharge?", name: "q8", fun: true, layout: "three", scored: false,
    options: [
      { value: "fun", text: "Introvert" },
      { value: "fun", text: "Ambivert" },
      { value: "fun", text: "Extrovert" },
    ] },
  { number: "09", category: "💚 VALUES", title: "What matters most?", name: "q9", fun: false, layout: "", scored: true,
    options: [
      { value: "0", text: "Fun" },
      { value: "1", text: "Compatibility" },
      { value: "2", text: "Shared future" },
    ] },
  { number: "10", category: "💕 LOVE LANGUAGE", title: "What's your Love Language?", name: "q10", fun: true, layout: "", scored: false,
    options: [
      { value: "fun", text: "Quality Time" },
      { value: "fun", text: "Words of Affirmation" },
      { value: "fun", text: "Acts of Service" },
      { value: "fun", text: "Receiving Gifts" },
      { value: "fun", text: "Physical Touch" },
    ] },
  { number: "11", category: "💍 COMMITMENT", title: "How do you feel about exclusivity?", name: "q11", fun: false, layout: "", scored: true,
    options: [
      { value: "0", text: "Let's keep it casual" },
      { value: "1", text: "Exclusive after we connect" },
      { value: "2", text: "I only date seriously" },
    ] },
  { number: "12", category: "💬 COMMUNICATION", title: "Your Conflict Style?", name: "q12", fun: true, layout: "three", scored: false,
    options: [
      { value: "fun", text: "Talk immediately" },
      { value: "fun", text: "Need space" },
      { value: "fun", text: "Write it down first" },
    ] },
  { number: "13", category: "👶 FUTURE", title: "Kids in the future?", name: "q13", fun: false, layout: "", scored: true,
    options: [
      { value: "0", text: "Haven't thought about it" },
      { value: "1", text: "Maybe" },
      { value: "2", text: "Definitely" },
    ] },
  { number: "14", category: "🌍 LIFESTYLE", title: "Would you relocate for love?", name: "q14", fun: false, layout: "", scored: true,
    options: [
      { value: "0", text: "Probably not" },
      { value: "1", text: "Depends on the person" },
      { value: "2", text: "Absolutely" },
    ] },
  { number: "15", category: "💚 GREEN FLAG", title: "Biggest Green Flag?", name: "q15", fun: false, layout: "", scored: true,
    options: [
      { value: "0", text: "Funny" },
      { value: "1", text: "Emotionally mature" },
      { value: "2", text: "Responsible & dependable" },
    ] },
];

// Result shown after the quiz. The average score picks one: above 1.6 = forever, above 0.8 = builder, else explorer.
export const quizResults = {
  forever: { icon: "💍", title: "Forever Ready", description: "You're looking for someone to build a life with." },
  builder: { icon: "💜", title: "Builder", description: "You're looking for a meaningful relationship before marriage." },
  explorer: { icon: "🌱", title: "Explorer", description: "You're here to meet interesting people without rushing." },
};

export default quizQuestions;
