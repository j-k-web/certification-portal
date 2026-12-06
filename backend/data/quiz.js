// Communication Skills assessment: 15 multiple-choice questions.
// `answer` is the index of the correct option (0 = A, 1 = B, 2 = C, 3 = D).
// This file is the mark scheme. It stays on the server: the answers are
// never sent to the browser (see /api/quiz in server.js).

const PASS_MARK = 10; // out of 15

const QUESTIONS = [
  {
    id: 1,
    question: "Which of these is the sender's main responsibility in communication?",
    options: [
      "Making the message as long as possible",
      "Speaking louder than the receiver",
      "Expressing the message clearly so the receiver can understand it",
      "Avoiding any feedback from the receiver"
    ],
    answer: 2
  },
  {
    id: 2,
    question: "Which is the most respectful way to refer to a person who uses a wheelchair?",
    options: [
      "\"The wheelchair-bound person\"",
      "\"A person who uses a wheelchair\"",
      "\"A sufferer confined to a wheelchair\"",
      "\"The disabled one\""
    ],
    answer: 1
  },
  {
    id: 3,
    question: "Which of these is an example of non-verbal communication?",
    options: [
      "A written report",
      "A telephone call",
      "An email message",
      "Eye contact and facial expressions"
    ],
    answer: 3
  },
  {
    id: 4,
    question: "Active listening means:",
    options: [
      "Planning your reply while the other person is still speaking",
      "Giving the speaker your full attention and checking that you have understood",
      "Interrupting quickly to correct any mistakes",
      "Looking at your phone while nodding"
    ],
    answer: 1
  },
  {
    id: 5,
    question: "A deaf person is using a sign language interpreter to talk to you. What should you do?",
    options: [
      "Speak only to the interpreter",
      "Speak very loudly and slowly to the interpreter",
      "Look at and speak directly to the deaf person, not the interpreter",
      "Avoid eye contact so you do not distract them"
    ],
    answer: 2
  },
  {
    id: 6,
    question: "In the communication process, feedback is:",
    options: [
      "The receiver's response to the message",
      "The opening greeting from the sender",
      "The medium used to send the message",
      "The message itself"
    ],
    answer: 0
  },
  {
    id: 7,
    question: "You meet a person with a visual impairment who seems to need directions. What should you do first?",
    options: [
      "Ask whether they would like help and how you can assist",
      "Grab their arm and lead them along",
      "Take their white cane so you can guide them",
      "Walk away because they can manage alone"
    ],
    answer: 0
  },
  {
    id: 8,
    question: "What is the best way to give sensitive or disappointing news to an employee?",
    options: [
      "Post it on the notice board",
      "Send it to a group chat",
      "Speak to them privately and respectfully",
      "Ask a colleague to tell them"
    ],
    answer: 2
  },
  {
    id: 9,
    question: "Which of these makes written information accessible to a person with a visual impairment?",
    options: [
      "Using a small, decorative font to save space",
      "Giving only a handwritten note",
      "Relying on pictures and charts only",
      "Providing Braille, large print or an audio or screen-reader version"
    ],
    answer: 3
  },
  {
    id: 10,
    question: "In the \"7 Cs of communication\", being concise means:",
    options: [
      "Using as many words as possible to sound impressive",
      "Using technical jargon whenever you can",
      "Repeating the point several times",
      "Saying what is needed in as few words as possible"
    ],
    answer: 3
  },
  {
    id: 11,
    question: "You will talk for several minutes with a person who uses a wheelchair. What is the best approach?",
    options: [
      "Stand over them and speak down to them",
      "Sit down or position yourself at their eye level",
      "Lean or rest on their wheelchair while you talk",
      "Speak to the person pushing the chair instead"
    ],
    answer: 1
  },
  {
    id: 12,
    question: "A person with a speech impairment is taking time to express themselves. What should you do?",
    options: [
      "Finish their sentences to save time",
      "Pretend to understand even when you do not",
      "Be patient, give them time, and politely ask them to repeat or confirm if you are unsure",
      "Speak for them"
    ],
    answer: 2
  },
  {
    id: 13,
    question: "How should you communicate with a person who has an intellectual disability?",
    options: [
      "Use long, technical sentences to show respect",
      "Speak to them as you would to a young child",
      "Talk to their caregiver instead of to them",
      "Use clear, simple language and short sentences, and check that they understood"
    ],
    answer: 3
  },
  {
    id: 14,
    question: "Empathy in communication means:",
    options: [
      "Feeling sorry for the other person",
      "Understanding and acknowledging the other person's feelings and point of view",
      "Always agreeing with whatever is said",
      "Ignoring emotions and focusing only on facts"
    ],
    answer: 1
  },
  {
    id: 15,
    question: "When speaking to people from a different cultural background, it is best to:",
    options: [
      "Use clear, simple language and stay aware of cultural differences",
      "Use a lot of slang so you sound friendly",
      "Speak faster to save time",
      "Assume that your gestures mean the same thing to everyone"
    ],
    answer: 0
  }
];

// Questions as sent to the browser: no answers included.
function publicQuestions() {
  return QUESTIONS.map(({ id, question, options }) => ({ id, question, options }));
}

// Marks a submission. `answers` is an object like { "1": 2, "2": 0, ... }
// (question id -> chosen option index). Missing or invalid answers score 0.
function markQuiz(answers) {
  const given = answers && typeof answers === 'object' ? answers : {};
  let score = 0;
  for (const q of QUESTIONS) {
    if (Number(given[q.id]) === q.answer && given[q.id] !== null && given[q.id] !== '') score++;
  }
  return { score, total: QUESTIONS.length, passed: score >= PASS_MARK };
}

module.exports = { QUESTIONS, PASS_MARK, publicQuestions, markQuiz };
