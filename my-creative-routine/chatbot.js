/* Chatbot for the unit "My Creative Routine". Edit the texts freely; the logic is in assets/unit.js.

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
  name: "Nico",
  avatar: "☕",
  gender: "m",
  role: "An art student at the School of Arts. Nico wants to compare routines with you.",

  intro: "Hi {name}! I'm Nico, an art student like you. I paint at night and I sleep late! What about you? I have 8 questions about your routine. Answer in English!",
  outro: "Thanks, {name}! Our routines are very different. Look at your summary below and download our conversation.",

  reactions: ["Really? Cool!", "Wow, that's early!", "Nice!", "Me too!", "Interesting!", "That's a good routine.", "Great!", "Ha, I like that.", "OK, I see."],
  tryAgain: ["Good try!", "Almost there!", "Nice start!", "OK, but…"],
  moveOn: ["No problem, let's continue.", "OK, let's keep going!", "That's fine, next question."],

  questions: [
    {
      q: "What time do you usually get up on weekdays?",
      criteria: [
        { label: "*at* + time", pattern: "\\bat (\\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|half|a quarter|noon|midnight)", hint: "Say the time with *at*: “I get up at seven.” “At half past six.”" },
        { label: "*I get up / I usually get up*", pattern: "\\bi (always |usually |often |sometimes |never |normally )?get up\\b", hint: "Use a full sentence: “I usually get up at six.”" }
      ]
    },
    {
      q: "What do you do in the morning, before class?",
      criteria: [
        { label: "present simple with *I*", pattern: "\\bi (always |usually |often |sometimes |never |normally )?(go|have|take|draw|paint|study|work|read|eat|drink|watch|edit|get|walk|do|make|practice|play|listen|check|run|shower|take|ride|drive|cook|prepare)\\b",
          hint: "Use *I* + verb: “I have breakfast and I take the bus.”" },
        { label: "a detailed answer (6+ words)", minWords: 6, hint: "Try to develop your idea a bit more: tell me two things you do." }
      ]
    },
    {
      q: "How often do you draw, paint or take photos?",
      criteria: [
        { label: "an adverb of frequency", words: ["always", "usually", "often", "sometimes", "never", "normally", "rarely", "every day", "once a week", "twice a week"],
          hint: "Say how often: *always, usually, often, sometimes, never*. “I usually draw every day.”" }
      ]
    },
    {
      q: "What do you do on weekends?",
      criteria: [
        { label: "*on Saturdays / on weekends*", pattern: "\\bon (saturday|sunday)s?\\b|\\bon (the )?weekends?\\b|\\bat the weekend\\b", hint: "Start with *On Saturdays… / On weekends…*" },
        { label: "a detailed answer (6+ words)", minWords: 6, hint: "Try to develop your idea a bit more: “On Saturdays I visit my grandmother.”" }
      ]
    },
    {
      q: "Tell me about a friend or a family member. What does he or she do every day?",
      criteria: [
        { label: "present simple with *he / she* (-s)", pattern: "\\b(he|she|my [a-z]+) (always |usually |often |sometimes |never |normally )?(?!(is|was|this|his|always|usually|sometimes)\\b)[a-z]+(s|es)\\b",
          hint: "With *he / she*, add *-s*: “My sister works in a museum. She gets up at five.”" }
      ]
    },
    {
      q: "Does he or she like art?",
      criteria: [
        { label: "a short answer (*Yes, she does. / No, he doesn't.*)", pattern: "\\b(yes|no)\\b[ ,]*(he|she|they) (does|do)( not)?\\b", hint: "Answer with *Yes, she does.* or *No, he doesn't.*" }
      ]
    },
    {
      q: "What time do you go to bed?",
      criteria: [
        { label: "*at* + time", pattern: "\\bat (\\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|half|a quarter|midnight)", hint: "Say the time with *at*: “I go to bed at eleven.”" }
      ]
    },
    {
      q: "Last question: do you ever visit museums or galleries? How often?",
      criteria: [
        { label: "an adverb of frequency", words: ["always", "usually", "often", "sometimes", "never", "normally", "rarely", "every month", "once a month", "every weekend", "once a year"],
          hint: "Say how often: “I sometimes visit museums.” “I never go to galleries.”" }
      ]
    }
  ],

  vocab: ["get up", "have breakfast", "take the bus", "go to class", "draw", "paint", "edit", "practice|practise", "watch a film|watch films|watch movies",
    "museum", "have lunch", "homework", "work", "go to bed", "weekend"],

  structures: [
    { label: "Present simple with *I*", pattern: "\\bi (always |usually |often |sometimes |never )?(go|have|take|draw|paint|study|work|read|eat|watch|edit|get|walk|do|make|visit|play)\\b" },
    { label: "Present simple with *he / she* (*works, goes*)", pattern: "\\b(he|she|my [a-z]+) (always |usually |often |sometimes |never )?(?!(is|was|this|his|always|usually|sometimes)\\b)[a-z]+(s|es)\\b" },
    { label: "Adverbs of frequency", words: ["always", "usually", "often", "sometimes", "never"], min: 2 },
    { label: "*At / on / in* with time", pattern: "\\bat (\\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|half|a quarter)|\\bon (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\\b|\\bin the (morning|afternoon|evening)\\b" },
    { label: "Short answers (*Yes, she does. / No, he doesn't.*)", pattern: "\\b(yes|no)\\b[ ,]*(he|she|they|i) (does|do)( not)?\\b" }
  ]
};
