export type ProjectStatus = 'Live' | 'Built' | 'Delivered' | 'On hold';

export interface Project {
  slug: string;
  title: string;
  cardTitle?: string;
  /** The area the project addresses. */
  domain: string;
  tagline: string;
  description: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  githubUrl: string | null;
  demoUrl: string | null;
  image: string | null;
  status: ProjectStatus;

  // Optional case-study facts. Each one is shown only when it is filled in.
  /** What you personally built, e.g. 'Built the disease classifier and the Flask API'. */
  role?: string;
  /** Who worked on it, e.g. 'Solo' or 'Team of 3'. Also shown beside the tagline in project lists. */
  team?: string;
  /** When it was built, e.g. 'Jan – Apr 2025'. */
  timeline?: string;
  /** One hard problem and how you solved it. Gets its own section between Approach and Outcome. */
  challenge?: string;
}

/** Two-digit display number from a project's position in the list: "01", "02", … */
export const projectNumber = (index: number) => String(index + 1).padStart(2, '0');

// The first three projects appear in Selected work.
// Display numbers follow this order, so reordering needs no renumbering.
export const projects: Project[] = [
  {
    slug: 'ai-product-intelligence',
    title: 'Product Intelligence & Competitor Analysis',
    cardTitle: 'Adler’s Den Dashboard',
    domain: 'Market research',
    tagline: 'One dashboard for product research at Adler’s Den.',
    description:
      'A dashboard for comparing the prices and ingredients of Adler’s Den chocolates with competing products.',
    problem:
      'The team at Adler’s Den spent two to three days comparing each product with competitors. Prices were scattered across websites, and product listings described the same ingredients in different ways.',
    approach:
      'I built a dashboard that accepts a product URL or a description of a new concept. A three-stage scraper collects competitor listings. Llama and Gemini extract the details, and a separate set of rules checks prices before the dashboard displays the comparison.',
    outcome:
      'The team can now compare prices and ingredients in under 30 seconds. One timed run took 18.4 seconds from the initial request to the finished benchmark.',
    role: 'AI Enablement Intern',
    timeline: 'April – July 2026',
    stack: ['React', 'Node.js', 'Groq', 'Gemini API', 'Vercel'],
    githubUrl: null,
    demoUrl: 'https://part-a-v2.vercel.app/',
    image: '/projects/benchmark.svg',
    status: 'Live',
  },
  {
    slug: 'dhandrishti',
    title: 'DhanDrishti',
    domain: 'Agriculture',
    tagline: 'Kharif rice yield forecasts for Odisha’s 30 districts.',
    description:
      'Rice yield forecasts for all 30 districts of Odisha, with a range for each prediction and a history of past errors.',
    problem:
      'A single yield estimate hides how uncertain it is. I wanted to show how forecasts vary across Odisha’s districts and how well the models would have performed in earlier seasons.',
    approach:
      'I trained Huber, Ridge and LightGBM models on 810 district-season records from 1998 to 2024. For each backtest, I trained on earlier years and predicted a later season. The dashboard supports Odia and uses a FastAPI service for forecasts, error analysis, weather and market data.',
    challenge:
      'To show the uncertainty in each forecast, I used a separate set of past prediction errors to calibrate a range around the model’s estimate. I then checked how often actual yields landed inside that range.',
    outcome:
      'The prediction ranges covered 88–90% of observed yields in backtesting, compared with a target of 80%. I packaged the app with Docker for deployment on Render and added Playwright tests for the main user flows.',
    stack: ['React', 'TypeScript', 'FastAPI', 'LightGBM', 'Python', 'Docker', 'Render'],
    githubUrl: 'https://github.com/YashPandit09/DhanDrishti',
    demoUrl: null,
    image: '/projects/dhandrishti.svg',
    status: 'Built',
  },
  {
    slug: 'agentic-ai-misinformation',
    title: 'Agentic AI Misinformation Detection',
    cardTitle: 'Misinformation Detection',
    domain: 'Financial news',
    tagline: 'Financial Misinformation Detection System',
    description:
      'A team of AI agents checks financial news against live market data and explains each verdict.',
    problem:
      'Financial misinformation spreads rapidly through news and social media, causing retail investors to make poor decisions. Manual fact-checking cannot keep pace with the volume of financial content published daily.',
    approach:
      'Engineered a multi-agent pipeline: (1) a scraping agent that collects financial news, (2) a TensorFlow NLP classifier that flags potentially misleading claims, (3) a verification agent that cross-references claims against live market data via APIs, and (4) a Gemini-powered synthesis agent that generates human-readable verdicts.',
    outcome:
      'The system processes hundreds of articles per hour and generates structured credibility reports. Deployed as a FastAPI service with a PostgreSQL (Supabase) backend and React frontend.',
    stack: ['Python', 'FastAPI', 'TensorFlow', 'Gemini API', 'PostgreSQL', 'Supabase', 'AWS'],
    githubUrl: 'https://github.com/Shaunakrane914/Misinformation',
    demoUrl: 'https://agenticai914.netlify.app/',
    image: '/projects/markets.svg',
    status: 'Live',
  },
  {
    slug: 'kulswamini-ecommerce',
    title: 'Kulswamini Grinding Works',
    domain: 'Manufacturing',
    tagline: 'E-Commerce Website for Real Client',
    description:
      'A searchable product catalog and inquiry system that a manufacturing team can manage in-house.',
    problem:
      'Kulswamini Grinding Works, a local manufacturing business, had zero online presence. Potential customers could not discover products, compare specifications, or place inquiries digitally.',
    approach:
      'Designed and developed a fully responsive e-commerce platform with product catalog, category filtering, and inquiry system. Used React for the frontend with a MySQL-backed product database.',
    outcome:
      'Delivered a production website that increased the client\'s online visibility. The responsive design ensures accessibility across all devices, and the admin panel allows the client to manage products independently.',
    stack: ['React.js', 'HTML', 'CSS', 'MySQL', 'JavaScript'],
    githubUrl: 'https://github.com/YashPandit09/KGW',
    demoUrl: null,
    image: '/projects/machining.svg',
    status: 'Delivered',
  },
  {
    slug: 'gridium-protocol',
    title: 'Gridium Protocol',
    domain: 'Energy grids',
    tagline: 'Decentralized AI-Powered Energy Microgrid',
    description:
      'A peer-to-peer energy market simulation with private trades and reinforcement learning for pricing.',
    problem:
      'Centralized energy grids suffer from inefficiency, lack of transparency, and inability to integrate distributed renewable sources. Consumers have no control over pricing or peer-to-peer energy exchange.',
    approach:
      'Designed a blockchain-based microgrid protocol: Solidity smart contracts with zk-SNARK proofs for privacy-preserving transactions, a PyTorch DDPG agent for real-time price optimization, and a React/Three.js dashboard for 3D grid visualization via WebSockets.',
    outcome:
      'Successfully simulated peer-to-peer energy trading with dynamic pricing. The RL agent converges to optimal pricing strategies within 500 episodes, and zk-proofs ensure transaction privacy without sacrificing auditability.',
    stack: ['Solidity', 'zk-SNARK', 'PyTorch', 'DDPG RL', 'React', 'Three.js', 'WebSockets'],
    githubUrl: 'https://github.com/YashPandit09/Live-Ai',
    demoUrl: null,
    image: '/projects/grid.svg',
    status: 'Built',
  },
  {
    slug: 'krushi-mitra-ai',
    title: 'Krushi-Mitra AI',
    domain: 'Agriculture',
    tagline: 'Smart Farming Web App',
    description:
      'A farming dashboard that predicts crop yields, maps plant health and identifies diseases from leaf photos.',
    problem:
      'Indian farmers lack affordable access to precision agriculture tools. Crop diseases often go undetected until it\'s too late, yield forecasting remains guesswork, and satellite-based monitoring is locked behind expensive enterprise software.',
    approach:
      'Built a three-module web platform: (1) a Random Forest yield predictor trained on historical crop data, (2) an NDVI vegetation health mapper consuming Sentinel-2 satellite imagery, and (3) a TensorFlow CNN plant disease classifier supporting 38 disease classes across 14 crop species.',
    outcome:
      'Deployed on AWS EC2 with Docker containerization. The disease detection module achieves 95%+ accuracy on the PlantVillage dataset. The platform provides actionable insights to farmers through an intuitive React dashboard.',
    stack: ['React.js', 'Flask', 'Python', 'TensorFlow', 'AWS EC2', 'Docker', 'MongoDB Atlas'],
    githubUrl: 'https://github.com/Shaunakrane914/Yield-Ai',
    demoUrl: null,
    image: '/projects/crops.svg',
    status: 'On hold',
  },
];
