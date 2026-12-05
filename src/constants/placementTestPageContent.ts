// Fixed fictional teaching example, never learner evidence or a live AI response.
export const PLACEMENT_REPORT_EXAMPLE = {
  learner: 'Alex',
  context: 'Adult professional · English for project meetings',
  suggestedLevel: 'B1',
  skills: [
    { label: 'Grammar', score: 60, source: 'Answer key' },
    { label: 'Vocabulary', score: 75, source: 'Answer key' },
    { label: 'Reading', score: 80, source: 'Answer key' },
    { label: 'Listening', score: 70, source: 'Answer key' },
    { label: 'Writing', score: 60, source: 'AI assessment' },
    { label: 'Speaking', score: 55, source: 'AI assessment' },
  ],
  analysis: 'Alex understands familiar workplace messages better than they can produce a clear spoken update. The suggested B1 starting point needs teacher confirmation, particularly for spontaneous speaking.',
  observations: [
    'Reading is a useful strength to build on with short project briefs.',
    'Spoken updates need clearer sequencing and more accurate time references.',
    'The learner reports a preference for feedback after finishing a thought. This is a stated preference, not a proficiency score.',
  ],
  lessons: [
    { title: 'Give a clear project update', goal: 'Explain what is complete, what is in progress and what happens next.', rationale: 'Connects the speaking gap with the learner’s meeting goal.' },
    { title: 'Clarify a missed deadline', goal: 'Explain a delay, ask a follow-up question and agree on the next step.', rationale: 'Practises time references in a practical conversation.' },
    { title: 'Turn a project brief into a spoken summary', goal: 'Read a short brief and share the key points in your own words.', rationale: 'Uses the reading strength to support spoken production.' },
  ],
  phases: [
    { weeks: 'Weeks 1–3', title: 'Clear everyday updates', goal: 'Organise a short update with useful sequencing phrases.' },
    { weeks: 'Weeks 4–6', title: 'Questions and clarification', goal: 'Check understanding and respond to follow-up questions.' },
    { weeks: 'Weeks 7–9', title: 'Discuss changes and delays', goal: 'Explain problems and propose a practical next step.' },
    { weeks: 'Weeks 10–12', title: 'Independent meeting contributions', goal: 'Combine updates, clarification and next steps in a meeting role-play.' },
  ],
} as const;

// Human-readable coverage outside the iframe, not a second question bank.
export const PLACEMENT_TEST_SECTION_OVERVIEW = [
  { id: 'about_you', title: 'About You', description: 'Current confidence, reasons for learning English and situations where the learner wants to use it.' },
  { id: 'experience', title: 'Your English Experience', description: 'Previous learning experiences, study habits and barriers to using English.' },
  { id: 'scenarios', title: 'Real-Life Scenarios', description: 'Responses to practical situations, with language tasks and questions about learning behaviour.' },
  { id: 'grammar', title: 'Grammar Check', description: 'Selected-answer and gap-fill tasks, with adaptive follow-up questions based on earlier answers.' },
  { id: 'vocabulary', title: 'Vocabulary & Expressions', description: 'Word choice, expressions and gap-fill tasks across everyday and professional contexts.' },
  { id: 'receptive', title: 'Reading & Listening', description: 'Comprehension questions about short texts and audio recordings that the learner can replay.' },
  { id: 'communication', title: 'Communication Style', description: 'Written and recorded spoken responses, alongside questions about communication preferences.' },
  { id: 'goals', title: 'Your Goals & Preferences', description: 'Learning priorities, feedback preferences and practical goals for future lessons.' },
] as const;

export const PLACEMENT_TEST_COMPARISON = [
  { aspect: 'Task format', conventional: 'Selected answers to a fixed set of questions.', edooqoo: 'Adaptive questions, audio listening, written responses and recorded speaking.' },
  { aspect: 'Skill evidence', conventional: 'Evidence from the skills sampled by the selected-answer questions.', edooqoo: 'Separate grammar, vocabulary, reading, listening, writing and speaking results where attempted.' },
  { aspect: 'Learner context', conventional: 'Goals and preferences need a separate intake conversation.', edooqoo: 'Goals, confidence and feedback preferences alongside skill results, not mixed into the proficiency score.' },
  { aspect: 'Interpretation', conventional: 'An answer-key score, sometimes mapped to a level.', edooqoo: 'Answer-key scores plus AI assessment for writing and speaking, with a suggested level for teacher review.' },
  { aspect: 'Lesson planning', conventional: 'The tutor turns the result into a teaching plan.', edooqoo: 'The tutor can generate three lesson proposals and a 3–5-phase learning path from the completed analysis.' },
  { aspect: 'Teacher judgement', conventional: 'A conversation is still needed to confirm the right starting point.', edooqoo: 'The teacher reviews the evidence and chooses the level, priorities and materials.' },
] as const;

// Named tests serve other purposes; facts come from each provider's official page (see `source`).
// Re-check the sources before changing `PLACEMENT_TEST_ALTERNATIVES_CHECKED`.
export const PLACEMENT_TEST_ALTERNATIVES_CHECKED = 'December 2026';

export const PLACEMENT_TEST_ALTERNATIVES = [
  {
    id: 'ef-set',
    name: 'EF SET',
    purpose: 'A learner who wants a free English certificate for a CV or LinkedIn profile.',
    format: 'Free online test: 50 minutes for reading and listening, or 90 minutes for reading, listening, writing and speaking.',
    outcome: 'An EF SET score aligned with CEFR levels and a personal certificate for the learner.',
    source: { label: 'efset.org', href: 'https://www.efset.org/' },
  },
  {
    id: 'cambridge-test-your-english',
    name: 'Cambridge Test your English',
    purpose: 'A learner deciding which Cambridge English exam to prepare for.',
    format: 'Free quick level check with a score out of 25.',
    outcome: 'An approximate level and a suggested Cambridge exam. Cambridge describes it as a guide, not an official exam or proof of ability.',
    source: { label: 'cambridgeenglish.org', href: 'https://www.cambridgeenglish.org/test-your-english/' },
  },
  {
    id: 'duolingo-english-test',
    name: 'Duolingo English Test',
    purpose: 'A learner who needs a certified score, for example for a university application.',
    format: 'Paid online test of about one hour: identity check, adaptive scored assessment, then writing and speaking samples.',
    outcome: 'A certified score, usually within two days, that the learner can share with institutions.',
    source: { label: 'englishtest.duolingo.com', href: 'https://englishtest.duolingo.com/' },
  },
  {
    id: 'edooqoo',
    name: 'Edooqoo Placement Test',
    purpose: 'A private tutor preparing the first 1:1 lessons with an adult learner.',
    format: 'Free adaptive test of 63-72 questions (roughly 20–30 minutes): grammar, vocabulary, reading, listening, writing, speaking, plus goals and preferences.',
    outcome: 'A teacher report with a result per skill and a suggested CEFR starting point for review. Not a certificate.',
    source: null,
  },
] as const;

export const PLACEMENT_TEST_FAQS = [
  { id: 'what', question: 'What is an English placement test?', answer: 'An English placement test helps a teacher choose a learner’s starting point before lessons begin. Edooqoo combines language tasks with questions about an adult learner’s goals and preferences so a private tutor can plan relevant 1:1 lessons.' },
  { id: 'account', question: 'Can I send a placement test without creating an account?', answer: 'Yes. Use the form above to create an invitation link with your student’s name and your email. You can copy the link, share it on WhatsApp or send it by email. Your student can complete the invited test without creating an account.' },
  { id: 'skills', question: 'Which English skills does the test assess?', answer: 'The diagnostic includes grammar, vocabulary, reading, listening, writing and speaking tasks. Listening uses audio, and speaking uses recorded responses. Goals, confidence and learning preferences are reported separately from language proficiency. Skipped tasks are not evidence of a measured skill.' },
  { id: 'cefr', question: 'Is this a CEFR English level test or an official certificate?', answer: 'The test samples tasks across A1-C2 and provides a suggested CEFR starting point for lesson planning. It is not an official CEFR qualification, an accredited exam or a substitute for IELTS or Cambridge certification. A teacher should confirm the level using the report and a live conversation.' },
  { id: 'alternatives', question: 'Should my student take EF SET, the Duolingo English Test or this placement test?', answer: 'It depends on who needs the result. EF SET and the Duolingo English Test give the learner a score or certificate to show an employer or a university. Cambridge Test your English suggests which Cambridge exam to prepare for. The Edooqoo Placement Test is for the tutor: it shows results per skill together with the learner’s goals, so you can plan the first lessons. A learner who needs a certificate should still take a certifying test.' },
  { id: 'duration', question: 'How long does the adaptive placement test take?', answer: 'Allow roughly 20–30 minutes, depending on the learner’s pace and time spent on written and spoken responses. The question sequence adapts to answers, so the experience can differ between learners. This is an estimate, not a timed completion guarantee.' },
  { id: 'report', question: 'What does the teacher receive after the student finishes?', answer: 'The invitation routes the result to the teacher’s email. The teacher report includes the diagnostic, skill results, learner profile and AI analysis once processing is complete. From that report, the teacher can generate three lesson proposals and a 3–5-phase learning path. Those plans are requested separately, not automatically included in the email.' },
  { id: 'ai', question: 'How is AI used in the placement report?', answer: 'Closed questions use an answer key. Writing and speaking responses receive AI assessment, and AI also helps summarise the learner profile and propose next lessons. These suggestions support the tutor’s judgement; they do not certify proficiency or guarantee learning outcomes. The question preview and sample report on this page do not run AI assessment.' },
  { id: 'save', question: 'Can I add the learner and report to my teacher account later?', answer: 'Yes. Use the account option in the teacher report to add the learner and retain the linked placement evidence. You can also send a test from a student profile on your account. Preparing a worksheet remains a separate action: review a proposed lesson before generating materials.' },
] as const;