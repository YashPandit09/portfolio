// System diagrams for each project, keyed by slug. Every node and arrow is taken
// from the project's own approach/outcome text in data/projects.ts — keep them in sync.
//
// Coordinates are node centres on a 320 × 180 canvas. The layouts use a 3 × 3 grid:
// columns at x = 56, 160, 264 and rows at y = 34, 90, 146. Keep labels to ~15
// characters so neighbouring nodes keep room for their arrows.
//
// kind: 'ml'     — machine-learning / AI component (drawn in the accent colour)
//       'source' — external data or people (dashed outline)
//       'store'  — database
//       'plain'  — everything else (the default)

export type NodeKind = 'ml' | 'source' | 'store' | 'plain';

export interface DiagramNode {
  id: string;
  label: string;
  x: number;
  y: number;
  kind?: NodeKind;
  /** Draw as a small stack, for "many of these". */
  stacked?: boolean;
}

export interface Diagram {
  nodes: DiagramNode[];
  /** [from, to] node ids. */
  edges: [string, string][];
}

const C1 = 56, C2 = 160, C3 = 264;
const R1 = 34, R2 = 90, R3 = 146;

export const diagrams: Record<string, Diagram> = {
  'ai-product-intelligence': {
    nodes: [
      { id: 'product', label: 'Product URL', x: C1, y: R1, kind: 'source' },
      { id: 'idea', label: 'Concept', x: C1, y: R2, kind: 'source' },
      { id: 'sites', label: 'Competitors', x: C1, y: R3, kind: 'source', stacked: true },
      { id: 'scrape', label: 'Scraper', x: C2, y: R3 },
      { id: 'compare', label: 'Llama / Gemini', x: C2, y: R2, kind: 'ml' },
      { id: 'verify', label: 'Price checks', x: C3, y: R2 },
      { id: 'dashboard', label: 'Dashboard', x: C3, y: R1 },
    ],
    edges: [
      ['product', 'compare'], ['idea', 'compare'], ['sites', 'scrape'],
      ['scrape', 'compare'], ['compare', 'verify'], ['verify', 'dashboard'],
    ],
  },

  'dhandrishti': {
    nodes: [
      { id: 'history', label: 'Yield history', x: C1, y: R1, kind: 'source' },
      { id: 'model', label: 'Yield models', x: C2, y: R1, kind: 'ml', stacked: true },
      { id: 'forecast', label: 'Forecast range', x: C3, y: R1 },
      { id: 'test', label: 'Backtests', x: C2, y: R2 },
      { id: 'feed', label: 'Weather / mandi', x: C2, y: R3, kind: 'source' },
      { id: 'api', label: 'FastAPI', x: C3, y: R2 },
      { id: 'app', label: 'Dashboard', x: C3, y: R3 },
    ],
    edges: [
      ['history', 'model'], ['model', 'forecast'], ['model', 'test'],
      ['forecast', 'api'], ['test', 'api'], ['feed', 'api'], ['api', 'app'],
    ],
  },

  'agentic-ai-misinformation': {
    nodes: [
      { id: 'news', label: 'Financial news', x: C1, y: R1, kind: 'source' },
      { id: 'scraper', label: 'Scraper agent', x: C2, y: R1, kind: 'ml' },
      { id: 'nlp', label: 'NLP classifier', x: C3, y: R1, kind: 'ml' },
      { id: 'market', label: 'Market data', x: C2, y: R2, kind: 'source' },
      { id: 'verify', label: 'Verifier agent', x: C3, y: R2, kind: 'ml' },
      { id: 'gemini', label: 'Gemini agent', x: C3, y: R3, kind: 'ml' },
      { id: 'db', label: 'Supabase', x: C2, y: R3, kind: 'store' },
      { id: 'ui', label: 'React UI', x: C1, y: R3 },
    ],
    edges: [
      ['news', 'scraper'], ['scraper', 'nlp'], ['nlp', 'verify'], ['market', 'verify'],
      ['verify', 'gemini'], ['gemini', 'db'], ['db', 'ui'],
    ],
  },

  'kulswamini-ecommerce': {
    nodes: [
      { id: 'customers', label: 'Customers', x: C3, y: R1, kind: 'source' },
      { id: 'admin', label: 'Admin panel', x: C1, y: R2 },
      { id: 'catalog', label: 'MySQL catalog', x: C2, y: R2, kind: 'store' },
      { id: 'store', label: 'Storefront', x: C3, y: R2 },
      { id: 'inquiries', label: 'Inquiries', x: C3, y: R3 },
      { id: 'client', label: 'Client team', x: C1, y: R3, kind: 'source' },
    ],
    edges: [
      ['admin', 'catalog'], ['catalog', 'store'], ['customers', 'store'],
      ['store', 'inquiries'], ['inquiries', 'client'], ['client', 'admin'],
    ],
  },

  'gridium-protocol': {
    nodes: [
      { id: 'zk', label: 'zk-SNARK proofs', x: C2, y: R1 },
      { id: 'peers', label: 'Energy peers', x: C1, y: R2, kind: 'source', stacked: true },
      { id: 'contracts', label: 'Smart contracts', x: C2, y: R2 },
      { id: 'ddpg', label: 'DDPG agent', x: C2, y: R3, kind: 'ml' },
      { id: 'ws', label: 'WebSockets', x: C3, y: R2 },
      { id: 'dash', label: '3D dashboard', x: C3, y: R3 },
    ],
    edges: [['peers', 'contracts'], ['zk', 'contracts'], ['ddpg', 'contracts'], ['contracts', 'ws'], ['ws', 'dash']],
  },

  'krushi-mitra-ai': {
    nodes: [
      { id: 'history', label: 'Crop history', x: C1, y: R1, kind: 'source' },
      { id: 'sentinel', label: 'Sentinel-2', x: C1, y: R2, kind: 'source' },
      { id: 'leaves', label: 'Leaf images', x: C1, y: R3, kind: 'source' },
      { id: 'rf', label: 'Random Forest', x: C2, y: R1, kind: 'ml' },
      { id: 'ndvi', label: 'NDVI mapper', x: C2, y: R2, kind: 'ml' },
      { id: 'cnn', label: 'CNN classifier', x: C2, y: R3, kind: 'ml' },
      { id: 'db', label: 'MongoDB', x: C3, y: R1, kind: 'store' },
      { id: 'api', label: 'Flask API', x: C3, y: R2 },
      { id: 'ui', label: 'React dashboard', x: C3, y: R3 },
    ],
    edges: [
      ['history', 'rf'], ['sentinel', 'ndvi'], ['leaves', 'cnn'],
      ['rf', 'api'], ['ndvi', 'api'], ['cnn', 'api'], ['api', 'db'], ['api', 'ui'],
    ],
  },
};
