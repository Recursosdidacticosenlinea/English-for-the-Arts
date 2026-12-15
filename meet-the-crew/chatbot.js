/* Chatbot for the unit "Meet the Crew". Edit the texts freely; the logic is in assets/unit.js.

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
  name: "Leo",
  avatar: "🎥",
  gender: "m",
  role: "Producer of a student short film. Leo wants to meet the new people in the crew.",

  intro: "Hi {name}! I'm Leo, the producer of our new short film. Welcome to the crew! I have 7 questions for you. Answer in English, with full sentences.",
  outro: "Great to meet you, {name}! Welcome to the crew. Look at your summary below and download our conversation.",

  reactions: ["Nice to meet you!", "Cool!", "Great!", "That's interesting.", "Wow, perfect for our film!", "Excellent!", "I like that.", "Good to know!", "Awesome."],
  tryAgain: ["Good try!", "Almost there!", "Nice start!", "OK, but…"],
  moveOn: ["No problem, let's continue.", "OK, let's keep going!", "That's fine, next question."],

  questions: [
    {
      q: "First, tell me about you. What's your name, and where are you from?",
      criteria: [
        { label: "*I'm… / My name is…*", pattern: "\\bi am\\b|\\bmy name is\\b", hint: "Start with *I'm…* or *My name is…*: “I'm Ana.”" },
        { label: "*from* + a place", words: ["from"], hint: "Say where you're from: “I'm from Puebla.”" }
      ]
    },
    {
      q: "Nice to meet you! What's your role in our film crew?",
      criteria: [
        { label: "a film crew role", words: ["director", "producer", "screenwriter", "camera operator", "editor", "sound engineer", "actor", "actress", "make-up artist|makeup artist|make up artist", "light technician", "art director", "composer", "cameraman|camera man", "photographer"],
          hint: "Choose a role: *director, editor, camera operator, sound engineer…* “I'm the editor.”" },
        { label: "*I'm the / I'm a…*", pattern: "\\bi am (the|a|an)\\b", hint: "Use *I'm the…*: “I'm the camera operator.”" }
      ]
    },
    {
      q: "How old are you?",
      criteria: [
        { label: "*I'm* + age", pattern: "\\bi am (\\d+|[a-z]+teen|twenty|thirty|forty|fifty)\\b|\\byears old\\b", hint: "Answer with *I'm* + a number: “I'm 20.” or “I'm 20 years old.”" }
      ]
    },
    {
      q: "Who is your favorite director or actor? Where is he or she from?",
      criteria: [
        { label: "*he's / she's / they're*", pattern: "\\b(he|she|they) (is|are)\\b", hint: "Use *He's… / She's…*: “She's from Mexico.”" },
        { label: "*from* + a place", words: ["from"], hint: "Say where he or she is from: “He's from Japan.”" }
      ]
    },
    {
      q: "Now introduce a friend from our crew. Start with “This is…”, and say his or her role.",
      criteria: [
        { label: "*This is…*", pattern: "\\bthis is\\b", hint: "Start with *This is…*: “This is my friend Leo.”" },
        { label: "*his / her / their* or a role", words: ["his", "her", "their", "director", "producer", "screenwriter", "camera operator", "editor", "sound engineer", "actor", "actress", "make-up artist|makeup artist", "light technician", "art director", "composer"],
          hint: "Add the role or a detail: “He's our editor. His laptop is new.”" }
      ]
    },
    {
      q: "Is your friend a student at the School of Arts too?",
      criteria: [
        { label: "a short answer (*Yes, he is. / No, she isn't.*)", structure: "shortAnswer", hint: "Answer with a short answer: “Yes, he is.” or “No, she isn't.”" }
      ]
    },
    {
      q: "Last question: what's your favorite film? Is it a comedy, a drama or an animation?",
      criteria: [
        { label: "*My favorite film is… / It's a…*", pattern: "\\bmy favou?rite\\b|\\bit is (a|an)\\b", hint: "Use *My favorite film is…* or *It's a…*: “My favorite film is Coco. It's an animation.”" },
        { label: "a film genre", words: ["comedy", "drama", "horror", "documentary", "animation|animated", "thriller", "action", "romance|romantic", "science fiction|sci-fi|sci fi", "musical", "fantasy", "cartoon", "western", "mystery"],
          hint: "Say the genre: *comedy, drama, animation, horror, documentary…*" }
      ]
    }
  ],

  vocab: ["director", "producer", "screenwriter", "camera operator", "editor", "sound engineer", "actor|actress", "make-up artist|makeup artist",
    "light technician", "art director", "composer", "script", "set", "microphone"],

  structures: [
    { label: "*I'm / I am*", pattern: "\\bi am\\b" },
    { label: "*He's / She's / They're*", pattern: "\\b(he|she|they) (is|are)\\b" },
    { label: "Possessive adjectives (*my, his, her, our, their*)", structure: "possessive" },
    { label: "Introducing someone (*This is…*)", pattern: "\\bthis is\\b" },
    { label: "Short answers (*Yes, he is. / No, she isn't.*)", structure: "shortAnswer" }
  ]
};
