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
    question: "Communication that uses spoken or written words is called:",
    options: [
      "Verbal communication",
      "Non-verbal communication",
      "Visual communication",
      "Silent communication"
    ],
    answer: 0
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
    question: "Anything that interferes with a message being understood, such as noise or unclear language, is called a:",
    options: [
      "Channel",
      "Feedback",
      "Context",
      "Barrier"
    ],
    answer: 3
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
    question: "A formal letter begins with \"Dear Mr Otieno,\". Which closing is correct?",
    options: [
      "Yours faithfully",
      "Yours sincerely",
      "Cheers",
      "See you soon"
    ],
    answer: 1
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
    question: "Assertive communication means:",
    options: [
      "Stating your needs and opinions clearly while respecting others",
      "Forcing others to accept your opinion",
      "Staying silent to avoid conflict",
      "Ignoring what other people think"
    ],
    answer: 0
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
    question: "Which message is the clearest and most professional?",
    options: [
      "Send it asap, whatever.",
      "Please send me the report by 4 pm on Friday.",
      "You should already know what I want.",
      "Report. Now."
    ],
    answer: 1
  },
  {
    id: 12,
    question: "A person with crossed arms who avoids eye contact during a conversation is most likely showing:",
    options: [
      "Strong interest",
      "Excitement",
      "Defensiveness or discomfort",
      "Complete agreement"
    ],
    answer: 2
  },
  {
    id: 13,
    question: "What is a memo mainly used for?",
    options: [
      "Advertising products to the public",
      "Writing a personal letter to a friend",
      "Creating a legal contract",
      "Short written communication within an organisation"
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
