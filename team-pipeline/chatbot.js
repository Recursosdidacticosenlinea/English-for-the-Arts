/* Chatbot for the unit "Team Pipeline". Edit the texts freely; the logic is in assets/unit.js.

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
  name: "Kai",
  avatar: "🧩",
  gender: "m",
  role: "Production manager at a small animation and game studio. Kai is welcoming you to the team.",

  intro: "Hi {name}, welcome to the studio! I'm Kai, the production manager. Before you start, let's talk about the pipeline and the team rules. I have 8 questions. Answer in English!",
  outro: "Great, {name}! You're ready to join the team. Look at your summary below and download our conversation.",

  reactions: ["Exactly!", "Good point.", "That's right.", "Perfect.", "Great rule!", "Good advice.", "I agree.", "Very professional!", "Nice!"],
  tryAgain: ["Good try!", "Almost there!", "OK, but…", "Nice start!"],
  moveOn: ["No problem, let's continue.", "OK, let's keep going!", "That's fine, next question."],

  questions: [
    {
      q: "Which stage of the production pipeline do you want to work in?",
      criteria: [
        { label: "a pipeline stage", words: ["concept art", "concept", "storyboard", "script", "modeling|modelling", "texturing", "rigging", "animation|animating", "lighting", "rendering|render", "compositing", "editing", "sound design|sound", "level design", "programming|coding", "testing", "pre-production|preproduction", "post-production|postproduction", "design", "layout"],
          hint: "Name a stage: *concept art, modeling, rigging, animation, lighting, rendering…*" },
        { label: "a reason", words: ["because", "since", "as"], hint: "Say why: “…because I love drawing characters.”" }
      ]
    },
    {
      q: "What does a person in that stage have to do?",
      criteria: [
        { label: "*has to / have to / must*", pattern: "\\b(have|has) to\\b|\\bmust\\b", hint: "Use *have to* or *must*: “An animator has to make the characters move.”" },
        { label: "a detailed answer (6+ words)", minWords: 6, hint: "Try to develop your idea a bit more: tell me two tasks." }
      ]
    },
    {
      q: "What's one important rule for our team? Use must.",
      criteria: [
        { label: "*must* + verb", pattern: "\\bmust (?!not)[a-z]+", hint: "Use *must* + verb: “Everyone must upload their files by Friday.”" }
      ]
    },
    {
      q: "And something we mustn't do in the studio?",
      criteria: [
        { label: "*mustn't* + verb", pattern: "\\bmust not\\b", hint: "Use *mustn't*: “We mustn't change the file names.”" }
      ]
    },
    {
      q: "Do junior artists have to work on weekends?",
      criteria: [
        { label: "*don't have to / have to*", pattern: "\\b(do not|does not|not) (have|has) to\\b|\\b(have|has) to\\b", hint: "Answer with *have to* or *don't have to*: “No, they don't have to work on weekends.”" }
      ]
    },
    {
      q: "Is there anything you don't have to do in your first week?",
      criteria: [
        { label: "*don't have to*", pattern: "\\b(do not|does not|not) (have|has) to\\b", hint: "Use *don't have to*: “I don't have to present my work in the first week.”" }
      ]
    },
    {
      q: "A new artist is stressed about a deadline. What advice can you give him?",
      criteria: [
        { label: "*should / shouldn't*", pattern: "\\bshould\\b", hint: "Use *should* or *shouldn't*: “He should talk to the lead. He shouldn't work all night.”" },
        { label: "a detailed answer (6+ words)", minWords: 6, hint: "Try to develop your idea a bit more: give two pieces of advice." }
      ]
    },
    {
      q: "Last question: you need to send a message to the team. Your files will be late. What do you say?",
      criteria: [
        { label: "a polite message (*Hi team, Sorry, Thanks…*)", pattern: "\\b(hi|hello|dear) (team|everyone|all)\\b|\\b(sorry|apologize|apologies|thanks|thank you|please)\\b", hint: "Be polite: *Hi team, … Sorry for the delay. Thanks!*" },
        { label: "a new time or a reason", pattern: "\\b(because|by|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|tonight|will|next week)\\b", hint: "Explain why or when: “I'll upload them by Thursday because…”" }
      ]
    }
  ],

  vocab: ["concept art", "storyboard", "modeling|modelling", "texturing", "rigging", "animation", "lighting", "rendering|render", "compositing",
    "deadline", "feedback", "upload", "file", "lead", "pipeline"],

  structures: [
    { label: "*Must* for rules", pattern: "\\bmust (?!not)[a-z]+" },
    { label: "*Have to / has to* for obligations", pattern: "\\b(?<!not )(have|has) to\\b" },
    { label: "*Don't have to* (not necessary)", pattern: "\\b(do not|does not|not) (have|has) to\\b" },
    { label: "*Mustn't* (prohibited)", pattern: "\\bmust not\\b" },
    { label: "*Should / shouldn't* for advice", pattern: "\\bshould\\b" }
  ]
};
