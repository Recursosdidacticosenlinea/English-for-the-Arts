/* Chatbot for the unit "Personal Possessions". Edit the texts freely; the logic is in assets/unit.js.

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
  name: "Max",
  avatar: "🎒",
  gender: "m",
  role: "A classmate at the School of Arts. Max is looking for lost things in the classroom.",

  intro: "Hi {name}! I'm Max, your classmate. The class is over and there are lots of things on the tables! Help me find who they belong to. I have 6 questions. Answer in English!",
  outro: "Thanks, {name}! Now everything has an owner. Look at your summary below and download our conversation.",

  reactions: ["Great!", "Thanks!", "Perfect.", "Oh, OK!", "Nice!", "Cool!", "Good answer!"],
  tryAgain: ["Good try!", "Almost there!", "Nice start!", "OK, but…"],
  moveOn: ["No problem, let's continue.", "OK, let's keep going!", "That's fine, next question."],

  questions: [
    {
      q: "What's in your backpack today? Tell me two or three things.",
      criteria: [
        { label: "two personal possessions", words: ["phone", "keys", "wallet", "pen", "pencil", "notebook", "sketchbook", "laptop", "tablet", "headphones", "charger", "water bottle|bottle", "glasses", "umbrella", "book", "camera", "brush", "money", "card", "jacket", "lunch"], min: 2,
          hint: "Name two things: “My phone, my keys and a sketchbook.”" }
      ]
    },
    {
      q: "Look at the table next to you. What's that?",
      criteria: [
        { label: "*this / that / these / those*", pattern: "\\b(this|that|these|those|it)\\b", hint: "Use *That's… / Those are…*: “That's a pencil case.”" }
      ]
    },
    {
      q: "Whose is this blue notebook? Is it yours?",
      criteria: [
        { label: "*mine, yours, his, hers…*", words: ["mine", "yours", "his", "hers", "ours", "theirs"], hint: "Use *mine, yours, his, hers*: “No, it isn't mine. It's hers.”" }
      ]
    },
    {
      q: "And these headphones? Whose are they?",
      criteria: [
        { label: "possessive *'s* or *his / her*", structure: "possessive", hint: "Use a name + *'s*: “They're Ana's headphones.” or “They're her headphones.”" }
      ]
    },
    {
      q: "Is this your pen?",
      criteria: [
        { label: "a short answer (*Yes, it is. / No, it isn't.*)", structure: "shortAnswer", hint: "Answer with *Yes, it is.* or *No, it isn't.*" }
      ]
    },
    {
      q: "Last question: what's your favorite possession? Why?",
      criteria: [
        { label: "*My favorite… / my*", structure: "possessive", hint: "Use *my*: “My favorite possession is my camera.”" },
        { label: "a reason with *because*", words: ["because"], hint: "Say why: “…because it was a present from my mom.”" }
      ]
    }
  ],

  vocab: ["phone", "keys", "wallet", "notebook", "sketchbook", "laptop", "headphones", "charger", "water bottle|bottle", "glasses", "umbrella", "backpack"],

  structures: [
    { label: "*This / that / these / those*", pattern: "\\b(this|that|these|those)\\b" },
    { label: "Possessive adjectives and *'s*", structure: "possessive" },
    { label: "Possessive pronouns (*mine, yours, hers…*)", words: ["mine", "yours", "hers", "ours", "theirs"] },
    { label: "Short answers (*Yes, it is. / No, it isn't.*)", structure: "shortAnswer" }
  ]
};
