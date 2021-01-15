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
  // {
  //   name: 'Scott Hurff',
  //   description: `Scott is our product designer. He is the author of the O'Reilly published book "Designing Products People Love". He was on the founding team of Tappy, which was one of Tinder's first acquisitions, and Casa, a bitcoin self custody provider. He's the one making ChurnKey software an absolute delight to use.`,
  //   twitter: 'scotthurff',
  //   linkedin: 'scotthurff',
  //   role: 'Product Design',
  //   img: '/people/scott-hurff.png',
  // },
  {
    name: 'Nick Fogle',
    description: `Nick is a lawyer turned software engineer who works all across the stack. He's an expert in building secure software and has designed software for some big names including Mass Gen, Mayo Clinic, and Harvard. He makes sure all of your customer data is protected under lock and key.`,
    twitter: 'nickfogle',
    linkedin: 'nickfogle',
    role: 'Engineering',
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
