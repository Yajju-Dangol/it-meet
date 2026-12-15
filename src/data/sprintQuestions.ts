export type SprintQuestion = {
  id: number
  question: string
  answer: number
  min: number
  max: number
  unit: string
  funFact: string
}

/**
 * 12 verified everyday tech & digital trivia questions.
 * Each range is tuned so both tech and non-tech players can make a fair guess.
 */
export const SPRINT_QUESTIONS: SprintQuestion[] = [
  {
    id: 1,
    question: 'How many bits are in 1 single byte?',
    answer: 8,
    min: 1,
    max: 32,
    unit: 'bits',
    funFact: 'One byte holds 8 bits, which is enough to store a single character like the letter A.',
  },
  {
    id: 2,
    question: 'What is the maximum battery percentage a phone charges to?',
    answer: 100,
    min: 50,
    max: 150,
    unit: '%',
    funFact: 'Phones stop at 100% to protect the battery, even when some apps show a little extra.',
  },
  {
    id: 3,
    question: 'In which year was the very first iPhone released?',
    answer: 2007,
    min: 1995,
    max: 2018,
    unit: 'year',
    funFact: 'The first iPhone launched in 2007, and it did not have an App Store yet.',
  },
  {
    id: 4,
    question: 'What was the original character limit of a Twitter (X) post?',
    answer: 140,
    min: 50,
    max: 300,
    unit: 'characters',
    funFact: 'Twitter picked 140 characters so that every post could fit inside one SMS message.',
  },
  {
    id: 5,
    question: "Which HTTP error code means 'Page Not Found'?",
    answer: 404,
    min: 100,
    max: 599,
    unit: 'HTTP code',
    funFact: '404 is one of the most famous numbers on the web: the server could not find the page you asked for.',
  },
  {
    id: 6,
    question: 'In which year was YouTube officially founded?',
    answer: 2005,
    min: 1995,
    max: 2015,
    unit: 'year',
    funFact: "YouTube was founded in 2005, and the first video, 'Me at the zoo', went up in April 2005.",
  },
  {
    id: 7,
    question: 'How many gigabytes (GB) are in 1 terabyte (TB)?',
    answer: 1000,
    min: 100,
    max: 2000,
    unit: 'GB',
    funFact: 'Drive makers count 1 TB as 1,000 GB, while some operating systems show it as about 931 GiB.',
  },
  {
    id: 8,
    question: 'How many keys are on a full-size desktop QWERTY keyboard?',
    answer: 104,
    min: 60,
    max: 140,
    unit: 'keys',
    funFact: 'A full-size keyboard has 104 keys, including the number pad and the function row.',
  },
  {
    id: 9,
    question: 'In which year was Facebook launched?',
    answer: 2004,
    min: 1995,
    max: 2015,
    unit: 'year',
    funFact: "Facebook launched in 2004 from a Harvard dorm room and was first called 'TheFacebook'.",
  },
  {
    id: 10,
    question: 'What is the pixel width of a Full HD 1080p screen (____ × 1080)?',
    answer: 1920,
    min: 720,
    max: 3840,
    unit: 'pixels',
    funFact: 'Full HD is 1920 × 1080 pixels, which is about 2.07 million pixels in every frame.',
  },
  {
    id: 11,
    question: 'How many seconds are in 1 minute of video?',
    answer: 60,
    min: 10,
    max: 120,
    unit: 'seconds',
    funFact: 'One minute of standard video holds 60 seconds, which is 1,440 frames at 24 frames per second.',
  },
  {
    id: 12,
    question: 'In which year did OpenAI publicly launch ChatGPT?',
    answer: 2022,
    min: 2015,
    max: 2025,
    unit: 'year',
    funFact: 'ChatGPT launched publicly in November 2022 and passed 100 million users in about two months.',
  },
]
