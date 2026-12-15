/* Chatbot for the unit "Art Through Time". Edit the texts freely; the logic is in assets/unit.js.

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
  name: "Rosa",
  avatar: "🏛️",
  gender: "f",
  role: "Guide at an art museum. Rosa loves the stories of artists from the past.",

  intro: "Hello {name}! I'm Rosa, a guide at the art museum. Today I want to hear the story of your favorite artist, and a little bit of your story too. I have 8 questions. Answer in English, in the past!",
  outro: "What a story, {name}! Thank you for the visit. Look at your summary below and download our conversation.",

  reactions: ["How interesting!", "I didn't know that!", "Wonderful.", "What a story!", "Great!", "That's fascinating.", "Nice!", "Very good!", "Oh, I love that."],
  tryAgain: ["Good try!", "Almost there!", "Nice start!", "Interesting, but…"],
  moveOn: ["No problem, let's continue.", "OK, let's keep going!", "That's fine, let's go to the next question."],

  questions: [
    {
      q: "Who is your favorite artist from the past? It can be a painter, a filmmaker, a photographer or a designer.",
      criteria: [
        { label: "*My favorite artist is… / He was… / She was…*", pattern: "\\bmy favou?rite\\b|\\b(he|she|it) (is|was)\\b|\\bi like\\b", hint: "Use a full sentence: “My favorite artist is Frida Kahlo.”" }
      ]
    },
    {
      q: "Where and when was he or she born?",
      criteria: [
        { label: "*was born*", structure: "wasBorn", hint: "Use *was born*: “She was born in Coyoacán.”" },
        { label: "a year or a place with *in*", pattern: "\\bin (1[0-9]|20)\\d\\d\\b|\\bin the (1[0-9]|20)\\d0s\\b|\\bin [a-z]+", hint: "Add the year or the place: “…in 1907.” “…in Mexico City.”" }
      ]
    },
    {
      q: "What did he or she make? Tell me about one famous work.",
      criteria: [
        { label: "past simple", structure: "pastSimple", hint: "Use the past simple: “He painted big murals.” “She made…”" },
        { label: "a detailed answer (6+ words)", minWords: 6, hint: "Try to develop your idea a bit more: what does the work show?" }
      ]
    },
    {
      q: "Did he or she study art at a school or a university?",
      criteria: [
        { label: "a short answer (*Yes, she did. / No, he didn't.*)", pattern: "\\b(yes|no)\\b[ ,]*(he|she|they) did( not)?\\b", hint: "Start with a short answer: “Yes, she did.” or “No, he didn't.”" }
      ]
    },
    {
      q: "When did you first see his or her work?",
      criteria: [
        { label: "a time expression (*two years ago, in 2020, when I was…*)", pattern: "\\b(ago|yesterday|last (year|month|week|summer|semester)|in (19|20)\\d\\d|when i was)\\b", hint: "Say when: *two years ago, in 2022, when I was a child…*" },
        { label: "past simple", structure: "pastSimple", hint: "Use the past: “I saw it in a museum two years ago.”" }
      ]
    },
    {
      q: "Now tell me about you. When did you start drawing, painting or making videos?",
      criteria: [
        { label: "past simple", structure: "pastSimple", hint: "Use the past: “I started when I was ten.”" },
        { label: "a time expression", pattern: "\\b(ago|last (year|month|week|summer|semester)|in (19|20)\\d\\d|when i was|at (the )?age)\\b", hint: "Say when: *when I was twelve, five years ago, in 2019…*" }
      ]
    },
    {
      q: "What did you do last weekend? Did you make any art?",
      criteria: [
        { label: "two verbs in the past", structure: "pastSimple", min: 2, hint: "Tell me two things you did: “I went to the park and I took some photos.”" }
      ]
    },
    {
      q: "Last question: who was an important person in your life as an artist? Why?",
      criteria: [
        { label: "*was / were*", pattern: "\\b(was|were)\\b", hint: "Use *was*: “My art teacher was very important.”" },
        { label: "a reason with *because*", words: ["because"], hint: "Say why: “…because she gave me my first paint box.”" }
      ]
    }
  ],

  vocab: ["be born|was born|were born", "grow up|grew up", "study|studied", "move|moved", "get married|got married", "paint", "exhibit", "become famous|became famous",
    "mural", "self-portrait|self portrait", "engraving", "movement", "masterpiece", "century"],

  structures: [
    { label: "Past simple, regular verbs (*painted, studied*)", pattern: "\\b(?!(need|seed|speed|feed|bed|red|shed|hundred|indeed|bored|tired|interested|excited|scared)\\b)[a-z]{2,}ed\\b" },
    { label: "Past simple, irregular verbs (*made, went, became*)", words: ["went", "made", "had", "saw", "wrote", "became", "met", "sold", "took", "gave", "came", "got", "began", "did", "found", "left", "told", "said", "bought", "built", "drew", "grew", "knew", "taught", "won", "spent", "felt"] },
    { label: "*Was born*", structure: "wasBorn" },
    { label: "Short answers (*Yes, she did. / No, he didn't.*)", pattern: "\\b(yes|no)\\b[ ,]*(he|she|they) did( not)?\\b" },
    { label: "Time expressions (*in 1907, ago, when I was…*)", pattern: "\\bin (1[0-9]|20)\\d\\d\\b|\\b(ago|later|when i was|when (he|she) was)\\b" }
  ]
};
