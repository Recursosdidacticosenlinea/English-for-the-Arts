/* Chatbot for the unit "Storyboard". Edit the texts freely; the logic is in assets/unit.js.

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
  name: "Cami",
  avatar: "🎬",
  gender: "f",
  role: "Assistant director. Cami will help you plan the first scene of your own short film.",

  intro: "Hi {name}! I'm Cami, the assistant director. Today we're planning the first scene of your short film. I have 8 questions for you. Answer in English, and give me details!",
  outro: "That's a wrap, {name}! Your first scene sounds great. Look at your summary below and download our conversation.",

  /* The chatbot says one of these when an answer is complete (never the same one twice in a row). */
  reactions: [
    "Nice choice!", "I can see it already!", "That sounds great.", "Cool, I love that idea.", "Perfect, I'm writing it down.",
    "Great, that's very clear.", "Wow, that's a strong image!", "Good one!", "That will look amazing on screen.", "Excellent!"
  ],
  /* Said before a tip, when the answer needs something more. */
  tryAgain: ["Good try!", "Almost there!", "Nice start!", "I like it, but…"],
  /* Said after the third try, before the next question. */
  moveOn: ["No problem, let's continue. You can practice that later.", "OK, let's keep going!", "That's fine, let's move on to the next question."],

  questions: [
    {
      q: "What's the first shot of your film: a wide shot, a medium shot or a close-up? Tell me why.",
      criteria: [
        { label: "a type of shot", words: ["wide shot", "medium shot", "close-up|closeup|close up", "extreme close-up", "over-the-shoulder", "point of view|pov", "high angle", "low angle", "tracking shot", "long shot"],
          hint: "Name a type of shot, for example: “It's a wide shot…”" },
        { label: "a reason with *because*", words: ["because"], hint: "Tell me why. Use *because*: “…because I want to show the city.”" }
      ]
    },
    {
      q: "Where are we? Describe the location of the scene.",
      criteria: [
        { label: "*there is / there are* or *it's a…*", pattern: "\\bthere (is|are)\\b|\\b(it is|we are|this is) (a|an|in|at|on|the)\\b",
          hint: "Describe the place with *There is… / There are…* or *It's a…*: “It's a market. There are a lot of people.”" },
        { label: "a detailed answer (6+ words)", minWords: 6, hint: "Try to develop your idea a bit more. Say two things about the place." }
      ]
    },
    {
      q: "Now tell me about your main character. What is he or she doing in this shot?",
      criteria: [
        { label: "present continuous", structure: "presentContinuous",
          hint: "Use the present continuous (*is / are* + verb*-ing*): “She's walking to the camera.”" },
        { label: "a detailed answer (5+ words)", minWords: 5, hint: "Try to develop your idea a bit more. What is the character doing, and where?" }
      ]
    },
    {
      q: "What's happening in the background?",
      criteria: [
        { label: "*in the background / foreground*", words: ["background", "foreground"], hint: "Start with *In the background,…*" },
        { label: "present continuous", structure: "presentContinuous", hint: "Say what people or things are doing: “…two kids are playing football.”" }
      ]
    },
    {
      q: "Then we cut to a new shot. What type of shot is it, and what do we see?",
      criteria: [
        { label: "a sequencer (*then, after that, next*)", words: ["then", "after that", "next"], hint: "Start with a sequencer: “Then, …” or “After that, …”" },
        { label: "a type of shot", words: ["wide shot", "medium shot", "close-up|closeup|close up", "extreme close-up", "over-the-shoulder", "point of view|pov", "high angle", "low angle", "tracking shot", "long shot"],
          hint: "Name the type of shot: “Then we cut to a close-up of her face.”" }
      ]
    },
    {
      q: "Does the camera move in your scene? Tell me about one camera movement.",
      criteria: [
        { label: "a camera movement", words: ["pan|panning", "tilt", "zoom in|zoom", "zoom out", "tracking shot|tracking", "follow"],
          hint: "Use one of these words: *pan, tilt, zoom in, zoom out, tracking shot*. “The camera pans to the right.”" },
        { label: "a detailed answer (5+ words)", minWords: 5, hint: "Try to develop your idea a bit more. Where does the camera move, and why?" }
      ]
    },
    {
      q: "Is your main character looking at the camera?",
      criteria: [
        { label: "a short answer (*Yes, she is. / No, he isn't.*)", structure: "shortAnswer",
          hint: "Start with a short answer: “Yes, she is.” or “No, he isn't.” Then you can add more." }
      ]
    },
    {
      q: "And how does the scene end? Start your answer with “Finally”.",
      criteria: [
        { label: "*finally*", words: ["finally"], hint: "Start with *Finally*: “Finally, the camera zooms out…”" },
        { label: "present continuous", structure: "presentContinuous", hint: "Describe the action with *is / are* + verb*-ing*: “…they're walking away.”" }
      ]
    }
  ],

  /* Unit vocabulary for the final summary: which words the student used and which ones to practice. */
  vocab: ["wide shot", "medium shot", "close-up|closeup|close up", "point of view|pov", "high angle", "low angle", "over-the-shoulder",
    "pan|panning", "tilt", "zoom", "tracking shot", "cut", "frame", "foreground", "background", "off-screen|off screen"],

  /* Grammar for the final summary. */
  structures: [
    { label: "Present continuous (*is walking, are dancing*)", structure: "presentContinuous" },
    { label: "Sequencers (*first, then, after that, finally*)", words: ["first", "then", "after that", "finally"], min: 2 },
    { label: "Describing a frame (*in the background, on the left…*)", pattern: "\\bin the (background|foreground|middle|center|centre)\\b|\\bon the (left|right)\\b" },
    { label: "There is / there are", structure: "thereIsAre" },
    { label: "Short answers (*Yes, she is. / No, he isn't.*)", structure: "shortAnswer" }
  ]
};
