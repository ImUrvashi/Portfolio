// All the words and numbers on the site. Edit here; the pages read from this file.
// Text in [square brackets] is a placeholder still to be written.

export const GREETINGS = ['hello,', 'नमस्ते,', 'hola,'];

export const SKILLS = [
  'PYTHON', 'C++', 'SQL', 'PYTORCH', 'SCIKIT-LEARN', 'MACHINE LEARNING', 'DEEP LEARNING', 'LLMS',
  'TRANSFORMERS', 'RAG', 'NLP', 'BI-ENCODERS', 'TF-IDF', 'SPEECH-TO-TEXT', 'SPEAKER DIARIZATION',
  'ENTITY RESOLUTION', 'LEARNING TO RANK', 'OBJECT DETECTION · YOLOV4', 'AUTOGRAD & BACKPROP',
  'XGBOOST', 'LIGHTGBM', 'CATBOOST', 'IMBALANCED LEARNING', 'EXPLAINABLE AI · SHAP',
  'PCA · t-SNE · UMAP', 'FEATURE ENGINEERING', 'AI4BHARAT MODELS', 'GNANI PRISMA · TIMBRE',
  'STREAMLIT', 'DASH', 'RENDER',
];

// Hover spots on the intro illustration (positions in % of the picture)
export const SPOTS = [
  { label: 'Laptop', tag: 'laptop', addr: '0x01', x: 37, y: 40, w: 18, h: 18, px: 2, py: 10, photo: 'Kavach demo still', caption: 'building kavach, a scam-call shield' },
  { label: 'Headphones', tag: 'headphones', addr: '0x02', x: 65, y: 25, w: 6, h: 13, px: 62, py: 4, photo: 'BhashaMeet screenshot', caption: 'speech AI in hindi, kannada & english' },
  { label: 'Neural network screen', tag: 'brain.exe', addr: '0x03', x: 35, y: 6, w: 13, h: 15, px: 2, py: 22, photo: 'IISc campus', caption: 'M.Tech in AI at IISc Bangalore' },
  { label: 'Metrics screen', tag: 'metrics', addr: '0x04', x: 50, y: 11, w: 10, h: 12, px: 50, py: 25, photo: 'entity-resolution results', caption: '1.73M business records matched · F0.5 0.972' },
  { label: 'Code bubble', tag: 'code', addr: '0x05', x: 63, y: 8, w: 8, h: 10, px: 62, py: 20, photo: 'github contribution graph', caption: '12 projects on github · ImUrvashi' },
  { label: 'Boba tea', tag: 'boba', addr: '0x06', x: 33, y: 46, w: 5, h: 14, px: 8, py: 38, photo: '[your boba or chai photo]', caption: 'fuel for late-night training runs' },
];

export const EDUCATION = [
  { years: '2025 – 2027', degree: 'M.Tech, Artificial Intelligence', where: 'Indian Institute of Science (IISc), Bengaluru', note: 'thesis in progress', thesis: true },
  { years: '– 2024', degree: 'B.Tech, Information Technology', where: 'University Institute of Technology', note: 'CGPA 8.13', thesis: false },
  { years: '[years]', degree: 'Class XII · Class X (CBSE)', where: 'Bhandari Public School', note: '91.6% · 92.6%', thesis: false },
];

export const WINS = [
  { big: 'Rank 18', what: 'Amazon ML Challenge 2026', colour: 'var(--cyan)', certificate: '#' }, // [certificate link]
  { big: 'Semi-finalist', what: 'Flipkart GRiD [year]', colour: 'var(--amber)', certificate: '#' }, // [certificate link]
];

export const THESIS =
  'With a team at IISc, I’m using LLMs to predict trajectories in aerospace. It’s early days: we’re running baselines and measuring the first errors.';

export type Job = { role: string; org: string; when: string; colour: string; metric: string; metricLabel: string; points: string[] };
export const JOBS: Job[] = [
  { role: 'Teaching Assistant, DS 215', org: 'IISc Bangalore', when: 'Aug 2025 – now', colour: 'var(--acc)', metric: 'DS 215', metricLabel: 'Intro to Data Science', points: ['Support students through IISc’s Introduction to Data Science.', '[What you run: tutorials, assignments, office hours.]'] },
  { role: 'AI Engineering Intern', org: 'Honeywell', when: 'May – Jul 2025', colour: 'var(--cyan)', metric: '[result]', metricLabel: '[what it measured]', points: ['[What you built.]', '[A result, or what changed because of it.]'] },
  { role: 'Product Development Manager', org: 'Braktt Technologies', when: 'Apr – Dec 2024', colour: 'var(--amber)', metric: '9 months', metricLabel: 'deciding what to build', points: ['Ran product roadmaps tied to business goals.', 'Used data and customer feedback to refine features and UX.'] },
  { role: 'Brand Manager (intern)', org: 'Digiqure', when: 'May – Jun 2022', colour: 'var(--amber)', metric: 'Seed round', metricLabel: 'won on Shark Tank India, S2', points: ['Built the pitch decks that won seed funding on Shark Tank India, Season 2.', 'Product: the Saksham Card, affordable healthcare.'] },
  { role: 'Team Lead', org: 'Asper', when: '2+ years', colour: 'var(--violet)', metric: '50–100', metricLabel: 'people led, 3 departments', points: ['Led 50–100 people across 3 departments.', 'Workshops for 500+ students; 5 clients landed.', 'Delivery 12% faster, client retention up 20%.'] },
];

export type Project = {
  slug: string; name: string; kind: string; year: string; line: string; stat: string; statLabel: string;
  colour: string; poster?: string; video?: string; videoLight?: string; live?: string; repo?: string; tags: string[];
};
export const PROJECTS: Project[] = [
  { slug: 'kavach', name: 'Kavach', kind: 'speech AI · real time', year: '2026', line: 'A scam-call shield for Indian families: spots a scam unfolding in Hindi, Hinglish or Kannada and warns before money moves.', stat: '18/18', statLabel: 'demo scams caught', colour: 'var(--acc)', tags: ['Gnani Prisma', 'rules engine', 'Hindi · Kannada'] },
  { slug: 'fraud-detection', name: 'Fraud detection', kind: 'imbalanced ML · dashboard', year: '2025', line: 'Catching the 0.173%: 9 algorithms × 7 imbalance strategies, ranked by PR-AUC and explained with SHAP.', stat: '0.809', statLabel: 'PR-AUC, CatBoost', colour: 'var(--acc)', poster: '/media/fraud-poster.webp', video: '/media/fraud.mp4', live: 'https://credit-card-fraud-detection-6as5.onrender.com/', tags: ['CatBoost', 'SHAP', 'Dash'] },
  { slug: 'bhashameet', name: 'BhashaMeet', kind: 'speech AI · web app', year: '2025', line: 'One meeting, many languages: transcript in Hindi, Kannada and English, speaker diarization and minutes.', stat: '3', statLabel: 'languages', colour: 'var(--cyan)', poster: '/media/bhashameet-poster.webp', video: '/media/bhashameet.mp4', repo: 'https://github.com/ImUrvashi/BhashaMeet', tags: ['AI4Bharat', 'diarization', 'ASR'] },
  { slug: 'intent-aware-search', name: 'Intent-aware search', kind: 'search · ranking', year: '2025', line: 'Type “kicks for the gym”, get sneakers: TF-IDF plus a Random Forest ranker, and every result says why it ranked.', stat: '728', statLabel: 'Amazon products', colour: 'var(--amber)', poster: '/media/search-poster.webp', video: '/media/search.mp4', live: 'https://intent-aware-search-ranking-system.onrender.com', tags: ['TF-IDF', 'Random Forest', 'Streamlit'] },
  { slug: 'learngrad', name: 'LearnGrad', kind: 'autograd · game', year: '2025', line: 'Learn neural networks by playing: forward pass, backprop and training, all on my own scalar autograd engine.', stat: '0', statLabel: 'lines of PyTorch', colour: 'var(--acc)', poster: '/media/learngrad-poster.webp', video: '/media/learngrad.mp4', live: 'https://learngrad.onrender.com', tags: ['autograd', 'XOR MLP', 'game'] },
  { slug: 'startupforge', name: 'StartupForge', kind: 'char-level LM', year: '2025', line: 'Startup names forged by a neural net: bigram → MLP → one industry-conditioned model, with a brand kit.', stat: '5/5', statLabel: 'industries improved', colour: 'var(--violet)', poster: '/media/startupforge-poster.webp', video: '/media/startupforge.mp4', live: 'https://startup-forge-7f5e.onrender.com', tags: ['MLP', 'PyTorch', 'Streamlit'] },
    { slug: 'openvla', name: 'OpenVLA fine-tuning', kind: 'robot learning · VLA fine-tuning', year: '2026', line: 'Type a request and a simulated Franka Panda arm does it. Llama 3 picks the task, and an OpenVLA-7B tuned with QLoRA moves the arm.', stat: '5/5', statLabel: 'tasks completed live', colour: 'var(--amber)', poster: '/media/openvla-poster.webp', video: '/media/openvla.mp4', videoLight: '/media/openvla-light.mp4', repo: 'https://github.com/ImUrvashi/bas-lab-openvla-panda', tags: ['OpenVLA-7B', 'QLoRA', 'Unreal Engine 5'] },
];
export const MORE_ON_GITHUB = 2;

export type LabKind = 'reading' | 'take' | 'experiment' | 'video';
export const LAB_KINDS: { k: LabKind; label: string; colour: string; glow: string }[] = [
  { k: 'reading', label: 'read & understood', colour: 'var(--cyan)', glow: 'color-mix(in srgb, var(--cyan) 22%, transparent)' },
  { k: 'take', label: 'my take', colour: 'var(--amber)', glow: 'color-mix(in srgb, var(--amber) 22%, transparent)' },
  { k: 'experiment', label: 'experiment', colour: 'var(--acc)', glow: 'color-mix(in srgb, var(--acc) 22%, transparent)' },
  { k: 'video', label: 'video', colour: 'var(--violet)', glow: 'color-mix(in srgb, var(--violet) 26%, transparent)' },
];
export type LabEntry = { k: LabKind; title: string; line: string; learnt: string; meta: string; date: string; topic: string; question?: string; body?: string };
export const LAB: LabEntry[] = [
  { k: 'experiment', title: 'My scam detector learned words, not scams', line: 'First rules caught 4 of 9 new scams. Rules shaped like a scam, not its words, took ICFD-31k from 11% to 61%.', learnt: 'Rules that match the shape of a scam travel. Rules that match its words do not.', meta: '6 min read', date: 'Dec 2026', topic: 'Kavach' },
  { k: 'video', title: 'Inside My LLM, ep 1: a bigram that babbles', line: 'Episode one of building a small language model from scratch, one idea per reel.', learnt: 'Counting pairs of letters already gets you surprisingly far.', meta: '0:58 reel', date: 'Nov 2026', topic: 'Inside My LLM' },
  { k: 'reading', title: 'Transformers, from a bigram up', line: 'What each step from bigram to MLP to attention actually buys you.', learnt: 'Attention is just a learned way of choosing which past tokens to average.', meta: '8 min read', date: 'Nov 2026', topic: 'transformers' },
  { k: 'take', title: 'Does compressing a prompt change who the model is?', line: 'Cost, quality and provenance move together, so measure all three.', learnt: 'A cheaper prompt can quietly become a different model’s answer.', meta: '5 min read', date: 'Oct 2026', topic: 'research' },
  { k: 'reading', title: 'PR-AUC, and why accuracy lied to me', line: 'When fraud is rare, accuracy says nothing. Here is what to look at instead.', learnt: 'Pick the metric that fails loudly on the thing you care about.', meta: '4 min read', date: 'Sep 2026', topic: 'evaluation' },
  { k: 'experiment', title: '58 ways to catch fraud', line: '9 models × 7 imbalance tricks, compared fairly on one split.', learnt: 'The model mattered less than how I handled the imbalance.', meta: '7 min read', date: 'Aug 2026', topic: 'fraud detection' },
  { k: 'reading', title: 'Speaker diarization, in plain words', line: 'How a model figures out who spoke when, explained without the maths.', learnt: 'It is clustering voices, then cleaning up the edges.', meta: '5 min read', date: 'Jul 2026', topic: 'speech' },
  { k: 'take', title: '[A new tool or paper you have a view on]', line: '[Your opinion in one line.]', learnt: '[The one thing you would tell a friend.]', meta: '[x] min read', date: '[month]', topic: '[topic]' },
];

export type Artwork = { kind: 'painting' | 'sketch' | 'poem'; art?: string; title: string; medium: string; year: string; about?: string };
export const COLLECTION: Artwork[] = [
  // art: 'hills' | 'bloom' | 'night' are stand-ins drawn in code. Put a photo in web/public/art/ and use its path, e.g. '/art/sunset.jpg'
  { kind: 'painting', art: 'hills', title: '[Painting title]', medium: 'acrylic', year: '[year]', about: '[one line about this painting: where, when, what it was for]' },
  { kind: 'painting', art: 'bloom', title: '[Painting title]', medium: 'watercolour', year: '[year]', about: '[one line about this painting]' },
  { kind: 'painting', art: 'night', title: '[Painting title]', medium: 'acrylic', year: '[year]', about: '[one line about this painting]' },
  { kind: 'sketch', title: '[Sketch title]', medium: 'pencil', year: '[year]' },
  { kind: 'poem', title: '[Poem title]', medium: 'poem', year: '[year]' },
  { kind: 'sketch', title: '[Sketch title]', medium: 'ink', year: '[year]' },
];
export const COLLECTION_EXTRA = 9; // pieces still to be added, counted in the "+ more"

export const POEM = { lines: '[a few lines of a poem\nyou wrote go here,\nquiet next to all\nthe numbers above]', title: '[TITLE]', year: '[YEAR]' };
