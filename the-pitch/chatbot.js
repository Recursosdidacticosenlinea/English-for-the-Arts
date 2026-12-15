/* Chatbot for the unit "The Pitch". Edit the texts freely; the logic is in assets/unit.js.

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
  name: "Sam",
  avatar: "🎬",
  gender: "m",
  role: "Producer at a film fund. Sam listens to film pitches and asks hard questions.",

  intro: "Welcome, {name}. I'm Sam, from the Puebla Film Fund. You have a few minutes to pitch your film project. I'll ask you 8 questions. Answer in English and convince me!",
  outro: "Thank you, {name}. That was a convincing pitch! Look at your summary below and download our conversation.",

  reactions: ["Interesting project!", "I like that.", "That sounds convincing.", "Good answer.", "Very clear.", "That's a strong idea.", "OK, I'm listening.", "Great plan.", "Impressive!"],
  tryAgain: ["Good try!", "Almost there!", "OK, but…", "Nice start!"],
  moveOn: ["No problem, let's continue.", "OK, let's move on.", "That's fine, next question."],

  questions: [
    {
      q: "Let's start. Tell me about your film in one sentence: the genre and the story.",
      criteria: [
        { label: "a genre or format", words: ["documentary", "drama", "comedy", "horror", "thriller", "animation|animated", "short film|short", "feature", "science fiction|sci-fi|sci fi", "romance|romantic", "musical", "fantasy", "action", "mystery", "experimental", "road movie", "biopic", "western"],
          hint: "Say the genre: *a short drama, a documentary, an animated film…*" },
        { label: "a logline (*It's a … about …*)", pattern: "\\b(is|it is) (a|an) .*\\babout\\b", hint: "Use the logline formula: “It's a short documentary about…”" }
      ]
    },
    {
      q: "Who is the audience for your film?",
      criteria: [
        { label: "an audience", words: ["audience", "young people", "teenagers", "children", "kids", "families", "students", "adults", "women", "men", "people", "viewers", "festival", "everyone", "fans"],
          hint: "Say who it's for: “It's for young people who…”" },
        { label: "a detailed answer (6+ words)", minWords: 6, hint: "Try to develop your idea a bit more: why will they want to see it?" }
      ]
    },
    {
      q: "Why is this film important? Why should we invest in it?",
      criteria: [
        { label: "persuasive language", pattern: "\\b(important|unique|powerful|original|necessary|never seen|imagine|what if|we believe|it will|this film will|people need|matters|relevant|different)\\b", hint: "Persuade me: *This film is unique because… / Imagine… / We believe…*" },
        { label: "a reason", words: ["because", "since", "as", "so"], hint: "Give a reason: “…because nobody has told this story before.”" }
      ]
    },
    {
      q: "What will you do if you get the money from our fund?",
      criteria: [
        { label: "first conditional (*If we get…, we'll…*)", structure: "firstConditional", hint: "Use *If* + present, *will* + verb: “If we get the funding, we'll hire a sound engineer.”" }
      ]
    },
    {
      q: "And what will happen if you don't get it?",
      criteria: [
        { label: "first conditional or *unless*", pattern: "\\b(if|unless)\\b.*\\bwill\\b|\\bwill\\b.*\\b(if|unless)\\b", hint: "Use *If we don't…, we'll…* or *We won't… unless…*" },
        { label: "no *will* after *if* (*If we don't get*, not *If we won't get*)", avoid: "\\b(if|unless|as soon as) (i|you|he|she|it|we|they|the [a-z]+) will\\b", hint: "After *if* use the present: “If we don't get it…” (not “If we won't get”)." }
      ]
    },
    {
      q: "When will you start shooting?",
      criteria: [
        { label: "*as soon as* or *when*", words: ["as soon as", "when"], hint: "Use *as soon as* or *when*: “We'll start as soon as we find the location.”" },
        { label: "*will*", pattern: "\\bwill\\b", hint: "Use *will* for the future: “We'll start in March.”" }
      ]
    },
    {
      q: "Can you finish the film in six months?",
      criteria: [
        { label: "*unless* or *if*", words: ["unless", "if"], hint: "Add a condition: “Yes, unless the actors aren't available.” “Yes, if we have a good team.”" },
        { label: "a detailed answer (6+ words)", minWords: 6, hint: "Try to develop your idea a bit more: what do you need to finish on time?" }
      ]
    },
    {
      q: "Final question: why should we choose your project and not another one?",
      criteria: [
        { label: "persuasive language", pattern: "\\b(unique|original|best|powerful|important|different|never seen|we believe|our team|experience|passion|will)\\b", hint: "Sell your project: *Our team is… / This story is unique… / It will…*" },
        { label: "a detailed answer (10+ words)", minWords: 10, hint: "Try to develop your idea a bit more: give two strong reasons." }
      ]
    }
  ],

  vocab: ["budget", "funding", "logline", "audience", "location", "cast", "crew", "shooting|shoot", "post-production|post production", "festival",
    "screening", "documentary", "drama", "investor", "distribution"],

  structures: [
    { label: "First conditional (*If we get…, we'll…*)", structure: "firstConditional" },
    { label: "*Unless*", words: ["unless"] },
    { label: "*As soon as / when* + present", words: ["as soon as", "when"] },
    { label: "*Will* for future plans", pattern: "\\bwill\\b" },
    { label: "Logline (*It's a … about …*)", pattern: "\\b(is|it is) (a|an) .*\\babout\\b" }
  ]
};
