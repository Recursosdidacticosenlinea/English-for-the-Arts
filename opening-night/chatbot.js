/* Chatbot for the unit "Opening Night". Edit the texts freely; the logic is in assets/unit.js.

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
  name: "Claire",
  avatar: "🥂",
  gender: "f",
  role: "Curator of Galería Centro. Claire wants to plan your first exhibition with you.",

  intro: "Hello {name}! I'm Claire, the curator of Galería Centro. Imagine this: you're going to have your first exhibition here! Let's plan it together. I have 8 questions. Answer in English!",
  outro: "Perfect, {name}! It's going to be a wonderful opening. Look at your summary below and download our conversation.",

  reactions: ["Wonderful!", "That's a great plan.", "I love it!", "Perfect.", "Excellent idea!", "People will love that.", "Great!", "How exciting!", "Very good."],
  tryAgain: ["Good try!", "Almost there!", "Nice start!", "OK, but…"],
  moveOn: ["No problem, let's continue.", "OK, let's keep going!", "That's fine, next question."],

  questions: [
    {
      q: "So, what are you going to show in your exhibition?",
      criteria: [
        { label: "*going to*", structure: "goingTo", hint: "Use *going to*: “I'm going to show ten paintings.”" },
        { label: "a type of artwork", words: ["painting", "sculpture", "photo|photograph|photography", "drawing", "installation", "video", "film", "illustration", "print", "mural", "artwork", "piece", "collage", "comic", "animation", "game", "portrait", "ceramic", "textile", "poster"],
          hint: "Say what kind of work: *paintings, photos, sculptures, an installation…*" }
      ]
    },
    {
      q: "When is the opening going to be? Tell me the day and the time.",
      criteria: [
        { label: "a day or a date", pattern: "\\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|tomorrow|weekend)\\b|\\b\\d{1,2}(st|nd|rd|th)\\b", hint: "Say the day: “It's going to be on Friday, March 15th.”" },
        { label: "a time", pattern: "\\bat (\\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon)|\\b\\d{1,2} ?(a\\.?m|p\\.?m)\\b|o'clock|in the (evening|afternoon|morning)", hint: "Add the time: “…at 7 p.m.”" }
      ]
    },
    {
      q: "Who are you going to invite?",
      criteria: [
        { label: "*going to*", structure: "goingTo", hint: "Use *going to*: “I'm going to invite my family and my teachers.”" }
      ]
    },
    {
      q: "Oh no! There aren't any labels for the artworks, and the opening is tomorrow!",
      criteria: [
        { label: "an offer with *I'll…*", pattern: "\\bi will\\b", hint: "Offer to help with *I'll…*: “Don't worry, I'll print them tonight.”" }
      ]
    },
    {
      q: "Are you going to sell your work?",
      criteria: [
        { label: "a short answer (*Yes, I am. / No, I'm not.*)", pattern: "\\b(yes|no)\\b[ ,]*i am( not)?\\b|\\b(yes|no)\\b[ ,]*(we|they) are( not)?\\b", hint: "Start with *Yes, I am.* or *No, I'm not.*" }
      ]
    },
    {
      q: "How many people do you think will come?",
      criteria: [
        { label: "a prediction with *will*", pattern: "\\bwill\\b", hint: "Make a prediction: “I think fifty people will come.”" }
      ]
    },
    {
      q: "Would you like to come to the gallery's party next Friday?",
      criteria: [
        { label: "accept or refuse politely", pattern: "\\b(i would love to|sure|of course|yes|sorry|thanks|thank you|i would like to)\\b", hint: "Accept: “I'd love to!” or refuse: “I'm sorry, I can't. I'm going to…”" },
        { label: "a detailed answer (4+ words)", minWords: 4, hint: "Try to develop your idea a bit more: “Yes, I'd love to come. What time?”" }
      ]
    },
    {
      q: "Last question: what's going to be the most special thing about your opening night?",
      criteria: [
        { label: "*going to* or *will*", pattern: "\\bgoing to\\b|\\bwill\\b", hint: "Use *going to* or *will*: “There will be live music.” “My friend is going to dance.”" },
        { label: "a detailed answer (6+ words)", minWords: 6, hint: "Try to develop your idea a bit more: what will the guests see or hear?" }
      ]
    }
  ],

  vocab: ["gallery", "exhibition", "opening", "curator", "artwork", "sculpture", "installation", "label", "frame", "catalog|catalogue",
    "invitation|invite", "guest", "hang", "set up", "sell"],

  structures: [
    { label: "*Be going to* for plans", structure: "goingTo" },
    { label: "*Will* for offers and predictions", pattern: "\\bwill\\b" },
    { label: "Offers with *I'll…*", pattern: "\\bi will\\b" },
    { label: "Answering an invitation (*I'd love to! / I'm sorry, I can't.*)", pattern: "\\b(i would love to|i am sorry|sorry i can not|i would like to)\\b" },
    { label: "Short answers (*Yes, I am. / No, I'm not.*)", pattern: "\\b(yes|no)\\b[ ,]*i am( not)?\\b" }
  ]
};
