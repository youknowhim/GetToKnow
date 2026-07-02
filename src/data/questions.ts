export type QuestionType = 'choice' | 'text';

export interface Option {
  id: string;
  label: string;
  reaction: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  subtitle?: string;
  options?: Option[];
  placeholder?: string;
  backgroundTheme: string;
}

// "Other" option appended to every choice question
const OTHER_OPTION: Option = {
  id: 'other',
  label: '✏️ Other...',
  reaction: 'A truly unique perspective. I love that.',
};

export const QUESTIONS: Question[] = [
  {
    id: 'food',
    type: 'choice',
    title: 'Favorite food?',
    backgroundTheme: 'food',
    options: [
      { id: 'biryani',  label: '🍛 Biryani',  reaction: 'Elite taste. No debate 👑'                      },
      { id: 'pizza',    label: '🍕 Pizza',    reaction: 'Comfort food champion 🍕'                        },
      { id: 'sushi',    label: '🍣 Sushi',    reaction: 'Fancy taste detected ✨'                         },
      { id: 'pasta',    label: '🍝 Pasta',    reaction: 'Italian romance on a plate 🌹'                  },
      { id: 'burger',   label: '🍔 Burger',   reaction: 'Classic. Never going out of style 🔥'           },
      OTHER_OPTION,
    ],
  },

  {
    id: 'tea-coffee',
    type: 'choice',
    title: 'Tea or Coffee?',
    backgroundTheme: 'cafe',
    options: [
      { id: 'coffee',   label: '☕ Coffee',   reaction: 'Powered by caffeine ☕'                          },
      { id: 'tea',      label: '🍵 Tea',      reaction: 'A peaceful soul with excellent taste 🍃'          },
      { id: 'neither',  label: '💧 Neither',  reaction: 'Living life on hard mode. Respect.'              },
      OTHER_OPTION,
    ],
  },

  {
    id: 'morning-night',
    type: 'choice',
    title: 'Morning bird or Night owl?',
    backgroundTheme: 'sunrise',
    options: [
      { id: 'morning',  label: '🌅 Morning Bird', reaction: 'Catching those early golden hours ✨'        },
      { id: 'night',    label: '🌙 Night Owl',     reaction: 'Night owls are always the most interesting 🦉' },
    ],
  },

  {
    id: 'escape',
    type: 'choice',
    title: 'Beach or Mountains?',
    backgroundTheme: 'nature',
    options: [
      { id: 'beach',     label: '🌊 Beach',     reaction: 'Ocean waves and endless horizon 🌊'            },
      { id: 'mountains', label: '🏔️ Mountains', reaction: 'The silence up there hits different 🏔️'        },
    ],
  },

  {
    id: 'weather',
    type: 'choice',
    title: 'Rain or Winter?',
    backgroundTheme: 'rain',
    options: [
      { id: 'rain',   label: '🌧️ Rain',   reaction: 'Pluviophile detected. Rare and beautiful 🌧️'        },
      { id: 'winter', label: '❄️ Winter', reaction: 'Cozy blankets and hot cocoa energy ❄️'               },
    ],
  },

  {
    id: 'relationship',
    type: 'choice',
    title: 'Relationship status?',
    backgroundTheme: 'romance',
    options: [
      { id: 'single',      label: '🦋 Single',              reaction: 'Free spirit. The right story is being written 🦋'    },
      { id: 'heartbroken', label: '💔 Recently broke up',   reaction: 'Healing is its own kind of strength 💙'              },
      { id: 'never',       label: '🌱 Never dated',         reaction: 'Waiting for the right story to begin 🌱'             },
      OTHER_OPTION,
    ],
  },

  {
    id: 'spirituality',
    type: 'choice',
    title: 'Spiritual or Atheist?',
    subtitle: 'Where does your soul lean?',
    backgroundTheme: 'spiritual',
    options: [
      { id: 'spiritual',  label: '🕯️ Spiritual',        reaction: 'A soul that believes in something deeper ✨'           },
      { id: 'religious',  label: '🙏 Religious',         reaction: 'Faith is a beautiful thing 🌟'                         },
      { id: 'atheist',    label: '🔬 Atheist',           reaction: 'Grounded in logic and reason. Respect.'                },
      { id: 'agnostic',   label: '🌌 Still figuring out', reaction: 'The universe is still revealing itself to you 🌌'    },
      OTHER_OPTION,
    ],
  },

  {
    id: 'personality',
    type: 'choice',
    title: 'Introvert or Extrovert?',
    backgroundTheme: 'abstract',
    options: [
      { id: 'introvert',  label: '🌿 Introvert',   reaction: 'Still waters run deep 🌿'                                   },
      { id: 'extrovert',  label: '🌟 Extrovert',   reaction: 'The room feels different when you enter it 🌟'              },
      { id: 'ambivert',   label: '⚖️ Ambivert',    reaction: 'Perfectly balanced. The rarest kind 🌗'                     },
    ],
  },

  {
    id: 'music-genre',
    type: 'choice',
    title: 'Favorite music genre?',
    backgroundTheme: 'vinyl',
    options: [
      { id: 'lofi',       label: '🎧 Lofi',        reaction: 'The soundtrack of soft thoughts and rainy days 🎧'          },
      { id: 'bollywood',  label: '🎭 Bollywood',   reaction: 'Dramatic, emotional, cinematic — love it 🎭'                },
      { id: 'indie',      label: '🎸 Indie',        reaction: 'Appreciating hidden gems others walk past 🪴'              },
      { id: 'pop',        label: '🎵 Pop',          reaction: 'Upbeat and unapologetically fun 🎉'                        },
      { id: 'classical',  label: '🎻 Classical',   reaction: 'Sophistication defined 🎻'                                  },
      OTHER_OPTION,
    ],
  },

  {
    id: 'travel',
    type: 'choice',
    title: 'Dream travel destination?',
    backgroundTheme: 'travel',
    options: [
      { id: 'japan',    label: '🌸 Japan',      reaction: 'Cherry blossoms, matcha, and ancient peace 🌸'                 },
      { id: 'italy',    label: '🍝 Italy',       reaction: 'Art, food, and soul in every corner 🌹'                       },
      { id: 'norway',   label: '🌌 Norway',      reaction: 'Chasing the northern lights ✨'                               },
      { id: 'maldives', label: '🏝️ Maldives',   reaction: 'Crystal water and absolute serenity 🏝️'                       },
      { id: 'paris',    label: '🗼 Paris',        reaction: 'The city that makes you feel everything 🗼'                  },
      OTHER_OPTION,
    ],
  },

  {
    id: 'car',
    type: 'choice',
    title: 'Favorite car?',
    backgroundTheme: 'cars',
    options: [
      { id: 'porsche',   label: '🏎️ Porsche',    reaction: 'Dreaming with taste. 🏎️'                                     },
      { id: 'mercedes',  label: '⭐ Mercedes',   reaction: 'Pure luxury. No explanation needed ✨'                         },
      { id: 'bmw',       label: '🔵 BMW',         reaction: 'The ultimate driving machine 🔵'                             },
      { id: 'supra',     label: '🔥 Supra',       reaction: 'A true enthusiast. Legendary 🔥'                              },
      { id: 'mustang',   label: '🐎 Mustang',     reaction: 'Raw muscle and open highways 🐎'                             },
      OTHER_OPTION,
    ],
  },

  {
    id: 'movies',
    type: 'choice',
    title: 'Favorite movie genre?',
    backgroundTheme: 'cinema',
    options: [
      { id: 'romance',  label: '💕 Romance / Rom-Com', reaction: 'A hopeless romantic. I love it 💕'              },
      { id: 'thriller', label: '🔪 Thriller / Horror', reaction: 'Living for the adrenaline rush 🔪'              },
      { id: 'scifi',    label: '🚀 Sci-Fi / Fantasy',  reaction: 'An imagination that knows no bounds 🚀'         },
      { id: 'comedy',   label: '😂 Comedy',            reaction: 'Someone who loves to laugh. The best kind 😂'   },
      { id: 'drama',    label: '🎭 Drama',             reaction: 'Appreciating the deep, complex stories 🎭'      },
      OTHER_OPTION,
    ],
  },

  {
    id: 'goal',
    type: 'choice',
    title: 'Biggest life goal?',
    backgroundTheme: 'cosmic',
    options: [
      { id: 'peace',   label: '🧘 Inner Peace',  reaction: 'The rarest and most valuable pursuit 🧘'                     },
      { id: 'travel',  label: '🌍 Travel',        reaction: 'A life rich in experiences and stories 🌍'                  },
      { id: 'career',  label: '💼 Career',        reaction: 'Ambition looks good on you 💼'                              },
      { id: 'family',  label: '❤️ Family',        reaction: 'Rooted in love. Timeless ❤️'                                },
      { id: 'impact',  label: '✨ Impact',         reaction: 'Leaving the world a little better ✨'                       },
      OTHER_OPTION,
    ],
  },

  {
    id: 'smile',
    type: 'text',
    title: 'One thing that instantly makes you smile',
    subtitle: 'No wrong answers here 🌸',
    placeholder: 'What comes to mind first?',
    backgroundTheme: 'sunrise',
  },

  {
    id: 'misunderstood',
    type: 'text',
    title: 'One thing people often misunderstand about you',
    subtitle: 'Be honest. This is a safe space.',
    placeholder: "I think people assume I'm...",
    backgroundTheme: 'ocean',
  },

  {
    id: 'rating',
    type: 'choice',
    title: 'How was this experience?',
    subtitle: 'Rate this little journey',
    backgroundTheme: 'landing',
    options: [
      { id: '5', label: '⭐⭐⭐⭐⭐', reaction: 'Glad you loved it! ✨' },
      { id: '4', label: '⭐⭐⭐⭐', reaction: 'Awesome! 💫' },
      { id: '3', label: '⭐⭐⭐', reaction: 'Not bad! 👍' },
      { id: '2', label: '⭐⭐', reaction: 'Will do better next time. 😅' },
      { id: '1', label: '⭐', reaction: 'Ouch, tough crowd. 💔' }
    ]
  },

  {
    id: 'feedback',
    type: 'text',
    title: 'Any final feedback?',
    subtitle: 'Tell Pallav what you thought...',
    placeholder: 'Write your thoughts here...',
    backgroundTheme: 'landing',
  }
];
