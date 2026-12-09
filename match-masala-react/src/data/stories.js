// Success stories: the 4 cards and their full detail text (copied from index.html).
// `sections` with a `flags` list render as the green-flag chips; others render as paragraphs.
const stories = [
  {
    id: "story1", number: "01", image: "story1.jpeg", extra: false,
    ariaLabel: "Read story of Aanya and Aarav",
    tag: "THE TRAVEL DUO ✈️",
    title: "“We matched over mountains. Mom approved over chai.”",
    cardMeta: "Aanya & Aarav • Matched 2025",
    cardFooterLeft: "💘 Their story",
    detailMetaName: "Aanya & Aarav", detailMetaText: "Matched 2025",
    sections: [
      { heading: "HOW THEY MET", paragraphs: [
        "Aanya and Aarav came to Match Masala looking for something more meaningful than a simple checklist. Their original story is built around a shared love for mountains, which became the unexpected starting point of their connection.",
        "Aanya noticed that Aarav's profile mentioned trekking and coffee. Aarav noticed that Aanya had travel listed among the things she genuinely enjoyed. It wasn't a dramatic “love-at-first-sight” moment. It was simply enough curiosity for both of them to stop scrolling.",
      ]},
      { heading: "THE FIRST CONVERSATION", paragraphs: [
        "Their first conversation naturally moved toward travel. Instead of exchanging formal biodata questions, they talked about mountains, places they wanted to visit and the kind of coffee that somehow tastes better after a long day outside.",
        "What stood out was how easy the conversation felt. Neither person had to force the conversation to keep it going.",
      ]},
      { heading: "THE MOMENT IT CLICKED", paragraphs: [
        "The connection started feeling different when their conversations moved beyond hobbies. They discovered that enjoying the same things mattered less than understanding why those things mattered to each other.",
        "Somewhere between mountain conversations and everyday chai chats, the match stopped feeling like a profile and started feeling like a person.",
      ]},
      { heading: "THEIR BIGGEST DIFFERENCE", paragraphs: [
        "Their biggest difference was the pace at which they approached things. Aanya was more comfortable following the moment, while Aarav preferred knowing what came next.",
        "Instead of treating the difference as a problem, they learned to meet somewhere in the middle.",
      ]},
      { heading: "THE GREEN FLAGS 💚", flags: [
        "💚 Honest conversations",
        "💚 Respect for boundaries",
        "💚 Supporting each other's interests",
        "💚 Family involvement at the right time",
      ]},
      { heading: "WHERE THEY ARE NOW", paragraphs: [
        "Their Match Masala story is remembered for the way a shared interest in travel became a much deeper connection. The original story describes them as having matched in 2025, with Aanya's family approval becoming part of the story too.",
      ]},
    ],
    quote: "Sometimes the right person starts with one shared interest — and then becomes someone you want to share everything with.",
  },
  {
    id: "story2", number: "02", image: "story2.jpeg", extra: false,
    ariaLabel: "Read story of Mehak and Kabir",
    tag: "THE MUSIC MATCH 🎧",
    title: "“Our first date was basically a playlist exchange.”",
    cardMeta: "Mehak & Kabir • Matched 2025",
    cardFooterLeft: "💚 Their story",
    detailMetaName: "Mehak & Kabir", detailMetaText: "Matched 2025",
    sections: [
      { heading: "HOW THEY MET", paragraphs: [
        "Mehak and Kabir found each other through Match Masala and connected over something much more personal than a standard profile checklist: music.",
        "Their story began with curiosity about each other's taste in music. Instead of trying to impress one another with a perfectly polished introduction, they found an easy topic that gave both of them something real to talk about.",
      ]},
      { heading: "THE FIRST CONVERSATION", paragraphs: [
        "Music became their conversation starter. One recommendation led to another, and soon they were comparing favourite songs, artists and the kind of tracks they played depending on their mood.",
        "The playlist exchange became their version of a first date: low pressure, personal and surprisingly revealing.",
      ]},
      { heading: "THE MOMENT IT CLICKED", paragraphs: [
        "They realised the connection was becoming something more when the conversation stopped being only about songs. Music had opened the door, but they began talking about everyday life, ambitions, humour and the things they actually valued in a relationship.",
      ]},
      { heading: "THEIR BIGGEST DIFFERENCE", paragraphs: [
        "Their biggest difference was that they didn't always communicate in exactly the same way. One could express feelings through conversation while the other sometimes found it easier to communicate indirectly.",
        "Over time, they learned that understanding each other's style was more important than expecting identical personalities.",
      ]},
      { heading: "THE GREEN FLAGS 💚", flags: [
        "💚 Listening without judging",
        "💚 Giving each other space",
        "💚 Sharing interests instead of forcing them",
        "💚 Being clear about intentions",
      ]},
      { heading: "WHERE THEY ARE NOW", paragraphs: [
        "Mehak and Kabir's original Match Masala story places their match in 2025. Their memorable first-date idea remains simple: before exchanging anything complicated, they exchanged playlists.",
      ]},
    ],
    quote: "The playlist wasn't the match. It just helped us hear each other a little better.",
  },
  {
    id: "story3", number: "03", image: "story3.jpeg", extra: true,
    ariaLabel: "Read story of Ishaan and Meera",
    tag: "THE LONG-DISTANCE MATCH 💌",
    title: "“Different cities. Same terrible sense of humour.”",
    cardMeta: "Ishaan & Meera • Delhi ↔ Chandigarh",
    cardFooterLeft: "✨ Their story",
    detailMetaName: "Ishaan & Meera", detailMetaText: "Delhi ↔ Chandigarh",
    sections: [
      { heading: "HOW THEY MET", paragraphs: [
        "Ishaan and Meera almost didn't match because they lived in different cities. Both had initially preferred meeting someone nearby, but their Match Masala profiles kept showing an unusual overlap in values, communication style and humour.",
        "Meera eventually decided that distance was worth one conversation. Ishaan had the same thought.",
      ]},
      { heading: "THE FIRST CONVERSATION", paragraphs: [
        "Meera messaged first with a simple question about one of Ishaan's profile prompts. What followed was an unexpectedly long conversation about bad jokes, family expectations, work-life balance and the small things that make ordinary days better.",
        "Neither conversation felt like an interview. They could joke one minute and have a serious conversation the next.",
      ]},
      { heading: "THE MOMENT IT CLICKED", paragraphs: [
        "The turning point came when they realised that the distance wasn't making communication harder. Instead, both of them were making an effort to stay consistent.",
        "They didn't need to talk all day. They simply knew that when they did talk, they were genuinely present.",
      ]},
      { heading: "THEIR BIGGEST DIFFERENCE", paragraphs: [
        "Their biggest challenge was the distance itself. Different cities meant different schedules, routines and expectations.",
        "They handled it by communicating clearly instead of assuming the other person would automatically understand. They also avoided making promises they couldn't realistically keep.",
      ]},
      { heading: "THE GREEN FLAGS 💚", flags: [
        "💚 Consistent communication",
        "💚 Respect for busy schedules",
        "💚 Similar relationship values",
        "💚 No pressure to rush things",
      ]},
      { heading: "WHERE THEY ARE NOW", paragraphs: [
        "What began as a hesitant long-distance match gradually became a serious connection. They are taking the relationship one step at a time while continuing to learn what their shared future could look like.",
      ]},
    ],
    quote: "Distance was the reason we hesitated. Consistency was the reason we stayed.",
  },
  {
    id: "story4", number: "04", image: "story4.jpeg", extra: true,
    ariaLabel: "Read story of Tara and Vihaan",
    tag: "THE UNEXPECTED MATCH ✨",
    title: "“We were completely different. Somehow, that worked.”",
    cardMeta: "Tara & Vihaan • Mumbai • Matched 2026",
    cardFooterLeft: "🌱 Their story",
    detailMetaName: "Tara & Vihaan", detailMetaText: "Mumbai • Matched 2026",
    sections: [
      { heading: "HOW THEY MET", paragraphs: [
        "Tara and Vihaan initially looked like the kind of people who would probably never choose each other. Tara was introverted, structured and happiest when she knew the plan. Vihaan was outgoing, spontaneous and perfectly comfortable changing the plan five minutes before leaving.",
        "Match Masala showed them as a surprisingly strong personality match, so they decided to give the profile a chance instead of judging compatibility from first impressions.",
      ]},
      { heading: "THE FIRST CONVERSATION", paragraphs: [
        "Vihaan messaged first. Tara expected a typical introduction, but instead he asked what kind of weekend she would design if she had absolutely nothing scheduled.",
        "Tara's answer was simple: coffee, a book and no unnecessary plans. Vihaan replied that he would probably turn that into a road trip. They laughed about how badly their ideal weekends matched.",
      ]},
      { heading: "THE MOMENT IT CLICKED", paragraphs: [
        "The connection became interesting when they realised that their differences were not actually competing with each other.",
        "Tara helped Vihaan slow down and appreciate quieter moments. Vihaan encouraged Tara to occasionally leave room for spontaneity. Neither had to become the other person.",
      ]},
      { heading: "THEIR BIGGEST DIFFERENCE", paragraphs: [
        "Their biggest difference was personality. One needed structure; the other loved flexibility.",
        "They learned to compromise without treating compromise as losing. Plans became flexible, and spontaneous ideas got a little more notice.",
      ]},
      { heading: "THE GREEN FLAGS 💚", flags: [
        "💚 Respecting personality differences",
        "💚 Making room for each other's comfort zones",
        "💚 Encouraging personal growth",
        "💚 Laughing through disagreements",
      ]},
      { heading: "WHERE THEY ARE NOW", paragraphs: [
        "Tara and Vihaan are still getting to know each other, but the match has already taught them something important: compatibility doesn't always mean being identical.",
        "Sometimes the better match is the person who brings something different to your life without asking you to change who you are.",
      ]},
    ],
    quote: "We didn't match because we were the same. We matched because we made each other a little better.",
  },
];

export default stories;
