/* Chatbot for the unit "My Studio". Edit the texts freely; the logic is in assets/unit.js.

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
  name: "Mía",
  avatar: "🖌️",
  gender: "f",
  role: "Studio assistant at the School of Fine Arts. Mía wants to know about the place where you make art.",

  intro: "Hi {name}! I'm Mía, the studio assistant. I want to know about your creative space: the place where you draw, paint or study. I have 7 questions. Answer in English!",
  outro: "Thank you, {name}! Your creative space sounds great. Look at your summary below and download our conversation.",

  reactions: ["Nice!", "That sounds cozy.", "Cool!", "I can imagine it.", "Great!", "Perfect.", "Interesting!", "Lovely.", "Good answer!"],
  tryAgain: ["Good try!", "Almost there!", "Nice start!", "OK, but…"],
  moveOn: ["No problem, let's continue.", "OK, let's keep going!", "That's fine, next question."],

  questions: [
    {
      q: "Where do you usually make art or study: in your bedroom, at school or in a studio?",
      criteria: [
        { label: "a place", words: ["bedroom", "studio", "school", "classroom", "house", "home", "kitchen", "living room", "room", "library", "garage", "garden", "office", "workshop", "cafe", "park"],
          hint: "Say the place: “In my bedroom.” or “I usually work in the studio at school.”" },
        { label: "a detailed answer (4+ words)", minWords: 4, hint: "Try to develop your idea a bit more: “I usually draw in my bedroom.”" }
      ]
    },
    {
      q: "What is there in your space? Tell me two or three things.",
      criteria: [
        { label: "*there is / there are*", structure: "thereIsAre", hint: "Use *There's… / There are…*: “There's a desk and there are some shelves.”" },
        { label: "a detailed answer (6+ words)", minWords: 6, hint: "Tell me two or three things: “There's a desk, a lamp and a big window.”" }
      ]
    },
    {
      q: "Is there a window in your space?",
      criteria: [
        { label: "a short answer (*Yes, there is. / No, there isn't.*)", pattern: "\\b(yes|no)\\b[ ,]*there (is|are)( not)?\\b", hint: "Answer with *Yes, there is.* or *No, there isn't.*" }
      ]
    },
    {
      q: "Where is your desk or your table? Use next to, under, between, in front of…",
      criteria: [
        { label: "a preposition of place", words: ["next to", "under", "between", "behind", "in front of", "near", "opposite", "above", "on the left", "on the right", "in the corner", "in the middle"],
          hint: "Use a preposition: *next to, under, between, behind, in front of*. “It's next to the window.”" },
        { label: "*it's / it is*", pattern: "\\b(it|my desk|my table|the desk|the table) is\\b", hint: "Start with *It's…*: “It's between the bed and the door.”" }
      ]
    },
    {
      q: "Are there any art materials in your space? Which ones?",
      criteria: [
        { label: "an art material", words: ["easel", "canvas", "brush", "paint", "palette", "pencil", "eraser", "sketchbook", "clay", "scissors", "glue", "jar", "apron", "paper", "marker", "pen", "tablet", "camera", "computer", "laptop", "crayon", "ink", "notebook", "watercolor|watercolour", "charcoal"],
          hint: "Name some materials: *pencils, brushes, paint, a sketchbook, a tablet…*" },
        { label: "*some / any*", words: ["some", "any"], hint: "Use *some*: “Yes, there are some pencils and some paint.”" }
      ]
    },
    {
      q: "What isn't there in your space? Tell me one thing you need.",
      criteria: [
        { label: "*there isn't / there aren't*", pattern: "\\bthere (is|are) (not|no)\\b", hint: "Use *There isn't… / There aren't any…*: “There isn't an easel.”" }
      ]
    },
    {
      q: "And where are your pencils or brushes right now?",
      criteria: [
        { label: "*they're / they are / it's*", pattern: "\\b(they|it|my [a-z]+|the [a-z]+) (are|is)\\b", hint: "Start with *They're…*: “They're in a jar.”" },
        { label: "a preposition of place", words: ["in", "on", "under", "next to", "between", "behind", "in front of", "near", "above", "inside"], hint: "Say where: “They're *in* my backpack.” “They're *on* the desk.”" }
      ]
    }
  ],

  vocab: ["easel", "canvas", "brush", "paint", "palette", "pencil", "eraser", "sketchbook", "clay", "scissors", "glue", "jar", "shelf|shelves",
    "sink", "apron"],

  structures: [
    { label: "*There is / there are*", structure: "thereIsAre" },
    { label: "*There isn't / there aren't*", pattern: "\\bthere (is|are) (not|no)\\b" },
    { label: "*Some / any*", words: ["some", "any"] },
    { label: "Prepositions of place (*next to, under, between…*)", words: ["next to", "under", "between", "behind", "in front of", "near", "opposite", "above"] },
    { label: "Short answers (*Yes, there is. / No, there isn't.*)", pattern: "\\b(yes|no)\\b[ ,]*there (is|are)( not)?\\b" }
  ]
};
