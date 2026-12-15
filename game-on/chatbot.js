/* Chatbot for the unit "Game On!". Edit the texts freely; the logic is in assets/unit.js.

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
  name: "Pixel",
  avatar: "👾",
  gender: "m",
  role: "A friendly game character. Pixel will help you design the hero of a new video game.",

  intro: "Beep beep! Hi {name}, I'm Pixel, a video game character. Let's design a new hero for your game! I have 7 questions. Answer in English!",
  outro: "Level complete, {name}! Your hero is awesome. Look at your summary below and download our conversation.",

  reactions: ["Cool!", "Awesome!", "Level up!", "Wow, I love it!", "Nice design!", "That's a great idea.", "Epic!", "Perfect.", "Beep! Excellent!"],
  tryAgain: ["Good try!", "Almost there!", "Nice start!", "Beep… almost!"],
  moveOn: ["No problem, let's continue.", "OK, next level!", "That's fine, let's keep going."],

  questions: [
    {
      q: "First, what is your hero: a person, an animal or a robot? What's his or her name?",
      criteria: [
        { label: "a type of character", words: ["person", "man", "woman", "girl", "boy", "animal", "robot", "cat", "dog", "fox", "dragon", "bird", "monster", "alien", "wolf", "bear", "warrior", "wizard", "witch", "princess", "prince", "knight", "ninja", "superhero", "ghost", "rabbit"],
          hint: "Say what it is: “It's a robot.” “She's a young girl.”" },
        { label: "*he's / she's / it's*", pattern: "\\b(he|she|it|my hero|his name|her name|its name) is\\b", hint: "Use *He's… / She's… / It's…*: “Her name is Luna. She's a fox.”" }
      ]
    },
    {
      q: "What does your hero look like? Describe the appearance.",
      criteria: [
        { label: "two words for appearance", words: ["tall", "short", "small", "big", "young", "old", "strong", "thin", "long", "hair", "eyes", "blue", "red", "green", "black", "white", "yellow", "purple", "orange", "brown", "pink", "silver", "gray|grey", "tail", "wings", "ears", "beautiful", "cute", "ugly"], min: 2,
          hint: "Describe the body and colors: *tall, small, long hair, big green eyes…*" },
        { label: "*is* or *has*", pattern: "\\b(is|are|has|have)\\b", hint: "Use *is* and *has*: “She's small. She has blue hair.”" }
      ]
    },
    {
      q: "And the personality? Is your hero brave, shy, funny…?",
      criteria: [
        { label: "a personality adjective", words: ["brave", "shy", "funny", "serious", "kind", "evil", "smart", "clever", "friendly", "lazy", "angry", "happy", "nice", "mysterious", "calm", "crazy", "curious", "honest", "quiet", "loyal", "strong", "intelligent", "cool"],
          hint: "Choose a personality: *brave, shy, funny, kind, clever…* “He's brave but a little shy.”" },
        { label: "*he's / she's / it's*", pattern: "\\b(he|she|it|they|my hero) (is|are)\\b", hint: "Use *He's… / She's…*: “She's very funny.”" }
      ]
    },
    {
      q: "What can your hero do? Tell me two abilities.",
      criteria: [
        { label: "*can* + verb (twice)", structure: "can", min: 2, hint: "Use *can* two times: “She can fly and she can talk to animals.”" }
      ]
    },
    {
      q: "Can your hero swim?",
      criteria: [
        { label: "a short answer (*Yes, she can. / No, he can't.*)", pattern: "\\b(yes|no)\\b[ ,]*(he|she|it|they) can( not)?\\b", hint: "Answer with *Yes, he can.* or *No, she can't.*" }
      ]
    },
    {
      q: "Every hero has a weakness. What can't your hero do?",
      criteria: [
        { label: "*can't* + verb", pattern: "\\bcan not\\b", hint: "Use *can't*: “He can't jump very high.”" }
      ]
    },
    {
      q: "Last question: who is the villain in your game? Describe him or her.",
      criteria: [
        { label: "an adjective for the villain", words: ["evil", "tall", "big", "strong", "dangerous", "angry", "smart", "clever", "scary", "dark", "old", "young", "mysterious", "crazy", "bad", "ugly", "black", "red", "purple", "green"],
          hint: "Describe the villain: “He's tall and evil. He has red eyes.”" },
        { label: "a detailed answer (6+ words)", minWords: 6, hint: "Try to develop your idea a bit more: what does the villain look like, and what can he or she do?" }
      ]
    }
  ],

  vocab: ["run", "jump", "fly", "swim", "climb", "fight", "hide", "hero", "villain", "level", "player", "enemy", "power", "weapon", "map"],

  structures: [
    { label: "*Can* for abilities", structure: "can" },
    { label: "*Can't* for things a character can't do", pattern: "\\bcan not\\b" },
    { label: "*Is* + adjective (*She's brave*)", pattern: "\\b(he|she|it|they) (is|are) (very |really |a little )?[a-z]+\\b" },
    { label: "*Has* + body (*He has long hair*)", pattern: "\\b(has|have) (a |an |long |short |big |small )?[a-z]+" },
    { label: "Short answers (*Yes, he can. / No, she can't.*)", pattern: "\\b(yes|no)\\b[ ,]*(he|she|it|they) can( not)?\\b" }
  ]
};
