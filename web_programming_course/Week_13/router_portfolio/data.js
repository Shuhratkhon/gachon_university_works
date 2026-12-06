// all the portfolio content in one place, so the pages only show it

export const me = {
  name: 'Shuhratkhon Izatullaev',
  title: 'Student at Gachon University',
  photo: 'https://github.com/Shuhratkhon.png',
  email: 'shuhratxonizatullayev@gmail.com',
  github: 'https://github.com/Shuhratkhon',
  about: [
    'I am a student at Gachon University in Korea. I like building things that people can actually use: websites, small apps and machine learning projects.',
    'Right now I am learning React in my web programming class, and I use Python for data and machine learning.',
  ],
};

export const projects = [
  {
    id: 'speakoff',
    name: 'SpeakOff',
    short: 'AI English speaking coach',
    long: 'Lets you practice speaking English and scores your answers with CEFR, IELTS and TOEFL style feedback.',
    tech: ['Python', 'AI'],
    year: 2026,
    link: 'https://speakoffapp.com',
  },
  {
    id: 'pharmvault',
    name: 'PharmVault',
    short: 'Pharmacy management database',
    long: 'A database-driven system that helps pharmacies keep track of their medicines, stock and batches.',
    tech: ['Python', 'SQL', 'HTML'],
    year: 2026,
    link: 'https://pharmvault-u5k0.onrender.com',
  },
  {
    id: 'game-reviews',
    name: 'Game Reviews Analysis',
    short: 'Topic and sentiment analysis of reviews',
    long: 'Crawls Supercell game reviews from Google Play, groups them into topics and predicts if a review is positive or negative.',
    tech: ['Python', 'Machine Learning'],
    year: 2026,
    link: 'https://github.com/Shuhratkhon/game_reviews_project',
  },
  {
    id: 'solar-system',
    name: 'Solar System',
    short: 'Interactive 3D solar system',
    long: 'A visual 3D model of the solar system that you can explore in the browser.',
    tech: ['JavaScript', '3D'],
    year: 2025,
    link: 'https://shuhratkhon.github.io/solar_system_project/',
  },
];

export const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'SQL', 'Git'];
