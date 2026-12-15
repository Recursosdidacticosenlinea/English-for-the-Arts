/* Chatbot for the unit "Level Up". Edit the texts freely; the logic is in assets/unit.js.

   How each answer is checked (criteria):
     words: [...]       the student uses at least `min` of these words (default 1). Plurals, -ed and -ing also count.
                        Write variants with |, for example "close-up|closeup".
     structure: "..."   a grammar pattern: presentContinuous, pastSimple, wasBorn, comparative, superlative, asAs,
                        goingTo, will, presentPerfect, firstConditional, passive, passivePresent, passivePast, byAgent, shortAnswer, possessive,
                        thereIsAre, can
     pattern: "..."     your own pattern (advanced)
     minWords: 6        the answer has at least this many words
   label = what the summary calls it; hint = the tip the chatbot gives when the answer doesn't have it.
   {name} is replaced by the student's name. */
window.CHATBOT = {
  name: "Zoe",
  avatar: "🕹️",
  gender: "f",
  role: "Video game reviewer for a student magazine. Zoe loves comparing games, apps and digital tools.",

  intro: "Hey {name}! I'm Zoe, a game reviewer for the student magazine. Let's compare games, apps and tools! I have 8 questions. Answer in English, and compare things!",
  outro: "GG, {name}! Great comparisons. Look at your summary below and download our conversation.",

  reactions: ["Good point!", "I agree!", "Interesting comparison.", "Totally!", "Nice!", "That makes sense.", "Cool!", "Great answer!", "Fair enough."],
  tryAgain: ["Good try!", "Almost there!", "Nice start!", "OK, but…"],
  moveOn: ["No problem, let's continue.", "OK, next level!", "That's fine, let's keep going."],

  questions: [
    {
      q: "Do you prefer drawing on paper or on a tablet? Why?",
      criteria: [
        { label: "a comparative (*easier, more practical, better…*)", structure: "comparative", hint: "Compare them: “A tablet is more practical than paper.” “Paper is better for me.”" },
        { label: "a reason with *because*", words: ["because"], hint: "Say why: “…because it's cheaper.”" }
      ]
    },
    {
      q: "Think of two video games you know. Which one is more fun? Compare them.",
      criteria: [
        { label: "a comparative", structure: "comparative", hint: "Use a comparative: “Minecraft is more relaxing than Fortnite.”" },
        { label: "*than*", words: ["than"], hint: "Use *than* to compare two things: “…is faster than…”" }
      ]
    },
    {
      q: "For you, what's the best video game or animated film of all time?",
      criteria: [
        { label: "a superlative (*the best, the most…*)", structure: "superlative", hint: "Use a superlative: “The best game is Zelda.” “It's the most beautiful film.”" }
      ]
    },
    {
      q: "Is your phone faster than your computer?",
      criteria: [
        { label: "a short answer (*Yes, it is. / No, it isn't.*)", structure: "shortAnswer", hint: "Start with *Yes, it is.* or *No, it isn't.*" },
        { label: "a comparative", pattern: "\\b(more|less) [a-z]+\\b|\\b(better|worse|faster|slower|bigger|smaller|cheaper|newer|older|lighter|heavier|easier|harder|larger|stronger)\\b", hint: "Add a comparison: “My computer is slower, but it's bigger.”" }
      ]
    },
    {
      q: "Which drawing app or program is the easiest for you?",
      criteria: [
        { label: "a superlative", structure: "superlative", hint: "Use *the easiest*: “Procreate is the easiest for me.”" }
      ]
    },
    {
      q: "Is pixel art as difficult as 3D, do you think? Use “as … as”.",
      criteria: [
        { label: "*(not) as … as*", structure: "asAs", hint: "Use *as … as*: “Pixel art isn't as difficult as 3D.”" }
      ]
    },
    {
      q: "What's the most expensive thing you use for your art or your studies?",
      criteria: [
        { label: "a superlative", structure: "superlative", hint: "Use *the most expensive*: “The most expensive thing is my laptop.”" },
        { label: "a detailed answer (5+ words)", minWords: 5, hint: "Try to develop your idea a bit more: what is it, and why do you need it?" }
      ]
    },
    {
      q: "Last question: compare yourself now and one year ago. Are you a better artist now? Why?",
      criteria: [
        { label: "a comparative", structure: "comparative", hint: "Compare: “Now I'm better at drawing hands.” “My drawings are more detailed.”" },
        { label: "a reason with *because*", words: ["because"], hint: "Say why: “…because I practice every day.”" }
      ]
    }
  ],

  vocab: ["software", "game engine", "3D model|3d", "render", "texture", "frame rate", "graphics tablet|tablet", "pixel art", "realistic",
    "free|open source", "expensive", "powerful", "user-friendly|user friendly", "heavy|light", "update"],

  structures: [
    { label: "Comparatives (*faster than, more realistic than*)", structure: "comparative" },
    { label: "Superlatives (*the best, the most popular*)", structure: "superlative" },
    { label: "*(Not) as … as*", structure: "asAs" },
    { label: "Reasons with *because*", words: ["because"] },
    { label: "Short answers (*Yes, it is. / No, it isn't.*)", structure: "shortAnswer" }
  ]
};
