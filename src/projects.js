import padKraPao from './assets/projects/hiddenfeast-pad-kra-pao.webp'
import hiddenMohinga from './assets/projects/hiddenfeast-mohinga.webp'
import charSiu from './assets/projects/hiddenfeast-char-siu.webp'
import mandalayMohinga from './assets/projects/mandalay-mohinga.webp'
import kyatSiHtamin from './assets/projects/mandalay-kyat-si-htamin.webp'
import laphetThoke from './assets/projects/mandalay-laphet-thoke.webp'
import lipBalm from './assets/projects/beauty-lip-balm.webp'
import concealer from './assets/projects/beauty-concealer.webp'
import perfume from './assets/projects/beauty-perfume.webp'
import hiddenfeastScreen from './assets/interfaces/hiddenfeast-home.jpg'
import mandalayScreen from './assets/interfaces/mandalay-home.jpg'
import beautyScreen from './assets/interfaces/beauty-products.jpg'
import happinessTree from './assets/projects/happiness-tree.jpg'
import happinessJournal from './assets/projects/happiness-journal.jpg'
import happinessCalendar from './assets/projects/happiness-calendar.jpg'
import happinessScreen from './assets/interfaces/happiness-home.jpg'

export const projects = [
  {
    id: 'hiddenfeast',
    name: 'HiddenFeast',
    type: 'web',
    repository: 'https://github.com/Emerald1302/hiddenfeast',
    repositoryLabel: 'GitHub',
    category: 'Full-stack web app',
    cardDescription: 'Find recipes from ingredients you already have. Explore 150 Thai, Myanmar and Chinese dishes.',
    description: 'A full-stack recipe finder using ingredient-based recommendations and dietary filters.',
    contribution: 'Built searchable recipe cards, cuisine and dietary filters, and pantry recommendations with estimated ingredient costs.',
    interface: {
      src: hiddenfeastScreen,
      alt: 'HiddenFeast homepage with pantry recommendations and estimated cooking costs',
      caption: 'Homepage of the deployed HiddenFeast recipe finder.',
    },
    stack: ['React', 'Tailwind CSS', 'Python', 'FastAPI', 'Vercel'],
    highlight: '150 recipes',
    status: 'Completed',
    link: 'https://hiddenfeast.vercel.app/',
    linkLabel: 'Live demo',
    images: [
      { src: padKraPao, alt: 'Thai Pad Kra Pao' },
      { src: hiddenMohinga, alt: 'Myanmar Mohinga' },
      { src: charSiu, alt: 'Chinese Char Siu' },
    ],
  },
  {
    id: 'happiness-tracker',
    name: 'Happiness Tracker',
    type: 'web',
    repository: 'https://github.com/Emerald1302/my-happiness-tracker',
    repositoryLabel: 'GitHub',
    category: 'Interactive frontend web app',
    cardDescription: 'Turn daily mood check-ins and reflections into a growing garden of happiness trees.',
    description: 'An interactive mood journal with illustrated tree growth, monthly progress and a calendar of personal reflections.',
    contribution: 'Built responsive mood tracking, animated tree stages, persistent monthly records and offline Excel export. Verified 31 automated tests.',
    interface: {
      src: happinessScreen,
      alt: 'Happiness Tracker dashboard with a growing tree, mood options and reflection form',
      caption: 'The deployed Happiness Tracker interface with fictional demonstration entries.',
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    highlight: '31 automated tests',
    status: 'Completed',
    link: 'https://my-happiness-tracker-ten.vercel.app/',
    linkLabel: 'Live demo',
    images: [
      { src: happinessTree, alt: 'Original illustrated happiness tree in the tracker' },
      { src: happinessJournal, alt: 'Mood check-in and daily journal interface' },
      { src: happinessCalendar, alt: 'Monthly calendar showing sample mood check-ins' },
    ],
  },
  {
    id: 'taste-of-mandalay',
    name: 'Taste of Mandalay',
    type: 'web',
    repository: 'https://github.com/Emerald1302/Taste-of-Mandalay',
    repositoryLabel: 'GitHub',
    category: 'Responsive website',
    cardDescription: 'Mandalay cuisine, local restaurants and cultural heritage.',
    description: 'A responsive showcase of Mandalay cuisine, local restaurants and cultural heritage.',
    contribution: 'Developing reusable JavaScript dish cards and responsive layouts across five pages of local cuisine and culture.',
    interface: {
      src: mandalayScreen,
      alt: 'Taste of Mandalay homepage featuring its cuisine and navigation',
      caption: 'Homepage of the deployed Taste of Mandalay website.',
    },
    stack: ['HTML', 'CSS', 'JavaScript'],
    highlight: '12 traditional dishes',
    status: 'In progress',
    link: 'https://taste-of-mandalay.vercel.app/',
    linkLabel: 'Live demo',
    images: [
      { src: mandalayMohinga, alt: 'Mohinga' },
      { src: kyatSiHtamin, alt: 'Kyat Si Htamin (chicken oil rice)' },
      { src: laphetThoke, alt: 'Laphet Thoke (tea leaf salad)' },
    ],
  },
  {
    id: 'beauty-shopping-app',
    name: 'Beauty Shopping App',
    type: 'mobile',
    repository: 'https://github.com/Emerald1302/beauty_backend',
    repositoryLabel: 'Backend',
    category: 'Mobile shopping',
    cardDescription: 'Flutter shopping app with a cart, account screens and REST API.',
    description: 'A Flutter mobile application linked to an Express API and MySQL database.',
    contribution: 'Built product browsing, shopping cart totals, login and registration screens, and connected product operations to a REST API.',
    interface: {
      src: beautyScreen,
      alt: 'Beauty Shopping App product browsing screen with prices and add-to-cart controls',
      caption: 'Original Flutter shopping interface, captured locally using real catalog data.',
      portrait: true,
    },
    stack: ['Flutter', 'Dart', 'Node.js', 'Express.js', 'MySQL'],
    highlight: 'Mobile shopping',
    status: 'REST API',
    link: 'https://github.com/Emerald1302/beauty',
    linkLabel: 'GitHub',
    images: [
      { src: lipBalm, alt: 'CHANEL Rouge Lip Balm' },
      { src: concealer, alt: 'Yves Saint Laurent Concealer' },
      { src: perfume, alt: 'YSL Intense perfume' },
    ],
  },
]
