/* ============================================================
   THIS IS THE ONLY FILE YOU EDIT.
   Everything in "quotes" is just text you can change.
   Don't delete the quote marks, commas, or curly brackets { }.
   ============================================================ */

const SITE = {
  name: "Your Name",
  tagline: "Fashion films and imagery, from the first idea to the final frame. Concept, direction, shooting and editing for jewellery and apparel brands.",
  email: "you@email.com",
  instagram: "https://instagram.com/yourhandle",
  heroVideo: "videos/hero.mp4",
  roles: ["Concept", "Direction", "Cinematography", "Photography", "Edit"],
  about: [
    "I'm a fashion creative with 3+ years of experience. I started as a video editor, and within two years moved into directing and shooting.",
    "I don't just shoot campaigns, I come up with them. For Joker & Witch (watch jewellery) and its sister brand Teejh (apparel and ethnic jewels), I develop the concept, direct it, shoot it and edit it, including AI-driven campaigns. I'm now growing into creative direction."
  ],
  journey: [
    ["Video editor", "Where my eye for rhythm and story began"],
    ["Director + shooter", "Taking ideas from page to frame"],
    ["Concept creator", "Building campaign ideas for Joker & Witch and Teejh"],
    ["Creative direction", "Where I'm headed next"]
  ]
};

/* HOW TO ADD A PROJECT: copy one whole block from { to }, paste it
   at the TOP of the list (newest first), keep the comma after it,
   and change the words.
   type    = "film", "photo" or "ai"
   concept = the IDEA behind it, in one or two lines (this is your thinker side)
   note    = your role, e.g. "Concept, direction and edit"
   preview = short silent loop for the grid (file in the videos folder)
   full    = YouTube or Vimeo link for the full film (for photos, the image file)
   poster  = still image shown before the video loads                       */
const PROJECTS = [
  { title: "Campaign title one", brand: "Joker & Witch", year: 2026, type: "film",
    concept: "The big idea behind this campaign in a line or two.",
    note: "Concept, direction and edit", preview: "", full: "", poster: "" },
  { title: "Campaign title two", brand: "Teejh", year: 2026, type: "film",
    concept: "What story or feeling did you want people to take away?",
    note: "Concept, direction, DOP", preview: "", full: "", poster: "" },
  { title: "AI campaign one", brand: "Joker & Witch", year: 2026, type: "ai",
    concept: "The idea, and why AI was the right tool for it.",
    note: "Concept and creative direction", preview: "", full: "", poster: "" },
  { title: "Lookbook series", brand: "Teejh", year: 2025, type: "photo",
    concept: "The theme or mood that tied the shoot together.",
    note: "Concept and photography", preview: "", full: "", poster: "" },
  { title: "AI campaign two", brand: "Teejh", year: 2025, type: "ai",
    concept: "The idea, and how you directed the visuals.",
    note: "Concept and creative direction", preview: "", full: "", poster: "" },
  { title: "Watch film", brand: "Joker & Witch", year: 2025, type: "film",
    concept: "The concept behind the film.",
    note: "Concept, direction and edit", preview: "", full: "", poster: "" }
];
