const shuffleArray = (arr) => {
  const array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
};

export const members = [
  {
    name: 'Rob Moore',
    description: `Rob is our resident data visualization and machine learning expert. He joined Nick and Baird at Wavve shortly after finishing up at Oxford and has been building companies ever since. At ChurnKey, he's building visualizations for insights into customers and a state-of-the-art churn prediction model.`,
    twitter: 'robmoo_re',
    linkedin: 'rob-moore',
    role: 'Engineering',
    img: '/people/rob-moore.png',
  },
  {
    name: 'Scott Hurff',
    description: `Scott is a veteran product maker and designer. He was on the founding team of Tinder’s first acquisition, where he created some of the app’s most successful early revenue features. He was also on the founding team of Casa, the world’s first consumer-friendly Bitcoin self-custody provider. O’Reilly published his book, <span class="italic">Designing Products People Love</span>, which Scott Berkun called “a thoughtful and charming guidebook for making great things.”`,
    twitter: 'scotthurff',
    linkedin: 'scotthurff',
    role: 'Product Design',
    img: '/people/scott-hurff.png',
  },
  {
    name: 'Nick Fogle',
    description: `Nick is a lawyer turned SaaS Founder and software engineer who works all across the stack. He pioneered the ChurnKey prototype to help one of his SaaS companies vanquish churn and reach $140k+ in MRR. When founding Casa with Scott, he co-authoried the Wealth Security Protocol and built an industry leading Bitcoin security application. Ping him on Twitter if you ever want to nerd out about personal finance, investments, or Bitcoin.`,
    twitter: 'nickfogle',
    linkedin: 'nickfogle',
    role: 'Operations',
    img: '/people/nick-fogle.png',
  },
  {
    name: 'Baird Hall',
    description: `Baird is a 4x SaaS founder based in Charleston, SC. His background is in sales, marketing, and support. He bootstrapped and grew two SaaS companies to over $1M in ARR. When he isn't working on ChurnKey's sales and marketing, he is on the water with his wife and daughter. If you want to talk NBA basketball with someone at ChurnKey, he is the one. `,
    twitter: 'BairdHall',
    linkedin: 'bairdhall',
    role: 'Sales & Marketing',
    img: '/people/baird-hall.png',
  },
];

export const randomTeam = shuffleArray(members);
export const getRandomTeam = () => {
  return shuffleArray(members);
};
