/* Chatbot for the unit "The Critic's Eye". Edit the texts freely; the logic is in assets/unit.js.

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
  name: "Julián",
  avatar: "🧐",
  gender: "m",
  role: "Art critic for a cultural magazine. Julián wants to interview you about your experiences with art.",

  intro: "Good afternoon, {name}. I'm Julián, an art critic for a cultural magazine. I'd like to interview you about your experiences with art and your opinion of one artwork. I have 8 questions. Answer in English, and give reasons!",
  outro: "Thank you, {name}. You have a real critic's eye! Look at your summary below and download our interview.",

  reactions: ["Interesting point.", "I see what you mean.", "That's a fair opinion.", "Fascinating!", "Well said.", "I couldn't agree more.", "Good argument.", "That's a thoughtful answer.", "Excellent."],
  tryAgain: ["Good try!", "Almost there!", "Interesting, but…", "Nice start!"],
  moveOn: ["No problem, let's continue.", "OK, let's move on.", "That's fine, next question."],

  questions: [
    {
      q: "Have you ever been to an art museum or a gallery? Which one?",
      criteria: [
        { label: "present perfect (*I've been… / I've never been…*)", structure: "presentPerfect", hint: "Use the present perfect: “Yes, I've been to the Museo Amparo.” “No, I've never been…”" }
      ]
    },
    {
      q: "When did you last go? What did you see?",
      criteria: [
        { label: "past simple for a finished time", structure: "pastSimple", hint: "Use the past simple with a finished time: “I went last month. I saw an exhibition of photos.”" },
        { label: "a time expression (*last…, ago, in 2023…*)", pattern: "\\b(ago|yesterday|last (year|month|week|summer|semester|weekend)|in (19|20)\\d\\d|when i was)\\b", hint: "Say when: *last month, two years ago, in 2024…*" }
      ]
    },
    {
      q: "How long have you been interested in art?",
      criteria: [
        { label: "*for* or *since*", words: ["for", "since"], hint: "Use *for* + a period or *since* + a moment: “For ten years.” “Since I was a child.”" },
        { label: "present perfect", structure: "presentPerfect", hint: "Use the present perfect: “I've been interested in art since I was twelve.”" }
      ]
    },
    {
      q: "Have you visited an exhibition this semester yet?",
      criteria: [
        { label: "present perfect with *yet / already / never*", pattern: "\\b(yet|already|never|not)\\b", hint: "Use *already*, *yet* or *never*: “Yes, I've already visited two.” “No, I haven't visited one yet.”" },
        { label: "present perfect", structure: "presentPerfect", hint: "Use *have / haven't* + participle: “I haven't been to one yet.”" }
      ]
    },
    {
      q: "Now think of one artwork you like. Describe it with two precise adjectives.",
      criteria: [
        { label: "two adjectives for art", words: ["striking", "subtle", "unsettling", "powerful", "moving", "vibrant", "dark", "delicate", "bold", "colorful|colourful", "abstract", "realistic", "original", "disturbing", "beautiful", "impressive", "intense", "calm", "dramatic", "mysterious", "poetic", "provocative", "simple", "complex", "elegant", "bright", "monotonous", "minimalist", "surreal"], min: 2,
          hint: "Use precise adjectives: *striking, subtle, unsettling, vibrant, delicate, bold…*" },
        { label: "a detailed answer (8+ words)", minWords: 8, hint: "Try to develop your idea a bit more: what does the artwork show?" }
      ]
    },
    {
      q: "What's your opinion of it? Why do you like it?",
      criteria: [
        { label: "opinion language (*In my view, I think, It seems to…*)", pattern: "\\b(in my (view|opinion)|i think|i believe|i feel|it seems|for me|personally|i find)\\b", hint: "Start with *In my view…* or *I think…*" },
        { label: "a reason (*because, since, as*)", words: ["because", "since", "as", "so"], hint: "Support your opinion: “…because the colors create a feeling of tension.”" }
      ]
    },
    {
      q: "Is there anything negative about it? Every critic finds something.",
      criteria: [
        { label: "contrast (*however, but, although*)", words: ["however", "but", "although", "though", "on the other hand", "even though", "while"], hint: "Use a contrast word: “It's powerful. However, it's a bit too dark.”" },
        { label: "a detailed answer (6+ words)", minWords: 6, hint: "Try to develop your idea a bit more: what could be better?" }
      ]
    },
    {
      q: "Final question: would you recommend it to other students? Why?",
      criteria: [
        { label: "a recommendation (*I'd recommend, you should…*)", pattern: "\\b(recommend|should|must see|worth)\\b", hint: "Use *I'd recommend it…* or *You should see it…*" },
        { label: "a reason", words: ["because", "since", "as", "if"], hint: "Say why: “…because it makes you think about…”" }
      ]
    }
  ],

  vocab: ["striking", "subtle", "unsettling", "vibrant", "delicate", "bold", "composition", "texture", "brushstroke", "palette", "contrast", "perspective",
    "technique", "theme", "exhibition"],

  structures: [
    { label: "Present perfect (*I've seen, I've never been*)", structure: "presentPerfect" },
    { label: "Past simple for finished time (*I went last year*)", structure: "pastSimple" },
    { label: "*For / since*", words: ["for", "since"] },
    { label: "Opinion language (*In my view, It seems to…*)", pattern: "\\b(in my (view|opinion)|i think|i believe|it seems|personally|i find)\\b" },
    { label: "Contrast (*however, although*)", words: ["however", "although", "though", "on the other hand"] }
  ]
};
