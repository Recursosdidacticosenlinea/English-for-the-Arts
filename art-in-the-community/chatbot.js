/* Chatbot for the unit "Art in the Community". Edit the texts freely; the logic is in assets/unit.js.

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
  name: "Elena",
  avatar: "🤝",
  gender: "f",
  role: "Cultural manager at the city's Culture Office. Elena wants to know about a community art project.",

  intro: "Hello {name}! I'm Elena, from the city's Culture Office. We're preparing a report about community art projects. Tell me about one project, real or imaginary. I have 8 questions. Answer in English!",
  outro: "Thank you, {name}! Your project will be in our report. Look at your summary below and download our conversation.",

  reactions: ["Wonderful!", "What a great project.", "That's very interesting.", "The community must love it!", "Excellent.", "Good to know.", "Impressive!", "Very good.", "I love that idea."],
  tryAgain: ["Good try!", "Almost there!", "Nice start!", "OK, but…"],
  moveOn: ["No problem, let's continue.", "OK, let's keep going!", "That's fine, next question."],

  questions: [
    {
      q: "What's the project? Is it a mural, a festival, a workshop…? Where is it?",
      criteria: [
        { label: "a type of project", words: ["mural", "festival", "workshop", "exhibition", "concert", "theater|theatre", "performance", "sculpture", "installation", "screening", "fair", "parade", "library", "class", "community center|cultural center", "garden", "project"],
          hint: "Say what it is: “It's a mural in my neighborhood.”" },
        { label: "a place", pattern: "\\b(in|at|on|near) (the |a |my |our )?[a-z]+", hint: "Say where: “…in the main square.” “…at a primary school.”" }
      ]
    },
    {
      q: "When was it made, and who was it organized by?",
      criteria: [
        { label: "past passive (*was made, was organized*)", structure: "passivePast", hint: "Use the past passive: “It was painted in 2023.” “It was organized by…”" },
        { label: "*by* + agent", structure: "byAgent", hint: "Say who did it with *by*: “…by a group of students.”" }
      ]
    },
    {
      q: "How was the project paid for?",
      criteria: [
        { label: "passive (*was paid for, was funded*)", structure: "passive", hint: "Use the passive: “It was funded by the city.” “It was paid for with donations.”" }
      ]
    },
    {
      q: "What materials or resources were used?",
      criteria: [
        { label: "passive (*were used, was donated*)", structure: "passive", hint: "Use the passive: “Acrylic paint and brushes were used.”" },
        { label: "a material or resource", words: ["paint", "brush", "wall", "canvas", "wood", "metal", "clay", "paper", "recycled", "cameras", "computer", "projector", "speakers", "chairs", "volunteers", "money", "donations", "space", "materials", "tools", "fabric"],
          hint: "Name the materials: *paint, recycled materials, a projector…*" }
      ]
    },
    {
      q: "Who takes part in the project now? Is it visited by many people?",
      criteria: [
        { label: "present passive (*is visited, are given*)", structure: "passivePresent", hint: "Use the present passive: “It's visited by families every weekend.”" }
      ]
    },
    {
      q: "Describe the process. What was done first, and what was done next?",
      criteria: [
        { label: "sequencers (*first, then, after that…*)", words: ["first", "then", "next", "after that", "finally", "later", "afterwards"], min: 2, hint: "Use two sequencers: *First, … Then, … After that, …*" },
        { label: "passive", structure: "passive", hint: "Use the passive: “First, the wall was cleaned. Then a design was chosen.”" }
      ]
    },
    {
      q: "Is it important to say who did each step? When is “by” necessary?",
      criteria: [
        { label: "an opinion with a reason", pattern: "\\b(i think|in my opinion|because|when|if|it is (not )?important|necessary)\\b", hint: "Give your opinion: “*By* is necessary when the person is important or famous.”" },
        { label: "a detailed answer (8+ words)", minWords: 8, hint: "Try to develop your idea a bit more: give an example." }
      ]
    },
    {
      q: "Last question: how has the project helped the community?",
      criteria: [
        { label: "an effect on the community", words: ["community", "people", "neighbors|neighbours", "children", "young people", "families", "residents", "neighborhood|neighbourhood", "town", "city", "safer", "proud", "together"],
          hint: "Say who it helped: “It has brought the neighbors together.”" },
        { label: "a detailed answer (10+ words)", minWords: 10, hint: "Try to develop your idea a bit more: what has changed?" }
      ]
    }
  ],

  vocab: ["community", "cultural manager|manager", "volunteer", "funding|funded", "sponsor", "budget", "workshop", "mural", "festival", "audience",
    "neighborhood|neighbourhood", "local", "donate|donation", "permit", "participants"],

  structures: [
    { label: "Present passive (*is visited, are given*)", structure: "passivePresent" },
    { label: "Past passive (*was painted, were used*)", structure: "passivePast" },
    { label: "*By* + agent", structure: "byAgent" },
    { label: "Sequencers for a process", words: ["first", "then", "next", "after that", "finally"], min: 2 },
    { label: "Present perfect for results (*has brought, has helped*)", structure: "presentPerfect" }
  ]
};
