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
export type Spot = {
  label: string; tag: string; addr: string;
  x: number; y: number; w: number; h: number; px: number; py: number;
  caption: string;
  pw?: number;                // polaroid width in px (default 232)
  img?: string; imgLight?: string; alt?: string;
  ratio?: string;             // the photo's shape, e.g. '4 / 5'
  grid?: string;              // github contribution levels, one digit a day, oldest first
};

// Public github contributions, the 20 weeks from 9 Aug to 26 Dec 2026 (level 0 to 4 per day)
const GITHUB_GRID = '00010000000000000001010000011000000000000000000000010100101143200010000000000000000100100100220030000002342210000000030000200000000004100410';

export const SPOTS: Spot[] = [
  { label: 'Laptop', tag: 'laptop', addr: '0x01', x: 37, y: 40, w: 18, h: 18, px: 2, py: 8, img: '/hero/pol/openvla-sim.webp', ratio: '16 / 10', alt: 'The OpenVLA Franka arm simulation on a lab monitor', caption: 'OpenVLA arm in simulation, on the lab machine' },
  { label: 'Code monitor', tag: 'train.ipynb', addr: '0x02', x: 20, y: 13, w: 14, h: 27, px: 40, py: 8, pw: 300, img: '/hero/pol/slm-train-dark.webp', imgLight: '/hero/pol/slm-train-light.webp', ratio: '544 / 196', alt: 'Notebook output: Training 100.0% (20000/20000). Done, 20000 iters in 18m 15s, best val loss 3.1507', caption: 'my small LM, trained from scratch: 100%' },
  { label: 'Neural network screen', tag: 'brain.exe', addr: '0x03', x: 35, y: 6, w: 13, h: 15, px: 52, py: 3, pw: 196, img: '/hero/pol/iisc.webp', ratio: '4 / 5', alt: 'The IISc main building and clock tower', caption: 'M.Tech in AI at IISc Bangalore' },
  { label: 'Code bubble', tag: 'code', addr: '0x04', x: 63, y: 8, w: 8, h: 10, px: 30, py: 22, grid: GITHUB_GRID, caption: 'github, the last 20 weeks' },
  { label: 'Boba tea', tag: 'boba', addr: '0x05', x: 33, y: 46, w: 5, h: 14, px: 42, py: 4, pw: 196, img: '/hero/pol/drink.webp', ratio: '4 / 5', alt: 'Urvashi sipping an iced drink', caption: 'one sip per epoch' },
  { label: 'Stack of books', tag: 'books', addr: '0x06', x: 20, y: 51, w: 12, h: 9, px: 36, py: 4, pw: 196, img: '/hero/pol/desk.webp', ratio: '4 / 5', alt: 'Urvashi at a desk with her notebook', caption: 'notebook open, back at it' },
  { label: 'Head', tag: 'head', addr: '0x07', x: 57, y: 22, w: 14, h: 18, px: 14, py: 4, img: '/hero/pol/sushi.webp', ratio: '4 / 3', alt: 'Purple rice sushi rolls topped with avocado', caption: 'fueling my brain' },
  { label: 'Backpack', tag: 'bag', addr: '0x08', x: 76, y: 66, w: 18, h: 25, px: 40, py: 12, pw: 196, img: '/hero/pol/honeywell.webp', ratio: '4 / 5', alt: 'Urvashi at the Honeywell office', caption: 'AI engineering intern at Honeywell, 2026' },
];

export const EDUCATION = [
  { years: '2025 – 2027', degree: 'M.Tech, Artificial Intelligence', where: 'Indian Institute of Science (IISc), Bengaluru', note: 'thesis in progress', thesis: true },
  { years: '2020 – 2024', degree: 'B.Tech, Information Technology', where: 'University Institute of Technology', note: 'CGPA 8.13', thesis: false },
  { years: '2018 · 2020', degree: 'Class X · Class XII (CBSE)', where: 'Bhandari Public School', note: '91.6% · 92.6%', thesis: false },
];

export const WINS = [
  { big: 'Rank 18', what: 'Amazon ML Challenge 2026', colour: 'var(--cyan)', certificate: 'https://drive.google.com/file/d/1I75Mlm2R2AxBZupcEsHyNTzpdFOY19vz/view?usp=sharing' },
  { big: 'Semi-finalist', what: 'Flipkart GRiD 6.0, national', colour: 'var(--amber)', certificate: 'https://drive.google.com/file/d/1zXfoXc_qe_nqdbjuraiWOxZIaY5TaPtR/view?usp=sharing' },
];

export const THESIS =
  'With a team at IISc, I’m using LLMs to predict trajectories in aerospace. It’s early days: we’re running baselines and measuring the first errors.';

export type Job = { role: string; org: string; when: string; colour: string; metric: string; metricLabel: string; points: string[]; tech?: string };
export const JOBS: Job[] = [
  { role: 'Teaching Assistant, DS 215', org: 'IISc Bangalore', when: 'Aug – Dec 2026', colour: 'var(--acc)', metric: 'DS 215', metricLabel: 'Introduction to Data Science', points: ['I help students through DS 215, IISc’s Introduction to Data Science course.', 'We work through clustering, PCA, regression, classification and neural networks in Python and scikit-learn.'], tech: 'Python · scikit-learn' },
  { role: 'AI Engineering Intern', org: 'Honeywell', when: 'May – Jul 2026', colour: 'var(--cyan)', metric: '40%', metricLabel: 'lower latency with live voice input', points: ['The product only took typed questions. I added live voice input with Azure OpenAI speech recognition over WebSockets, and response latency fell by 40%.', 'It only spoke English. I took the screens, the AI’s answers and the voice read-outs to 18 languages with i18n localisation, so tables stay intact and no request pays for a translation API.', 'I built a LangGraph RAG pipeline over PostgreSQL and a Redis cache, so the assistant answers from verified company records.'], tech: 'Python · FastAPI · WebSockets · Azure OpenAI · LangGraph · PostgreSQL · Web Speech API' },
  { role: 'Product Development Manager', org: 'Braktt Technologies', when: 'Apr – Dec 2024', colour: 'var(--amber)', metric: 'Roadmaps', metricLabel: 'planned against business goals', points: ['I planned the product roadmap and kept it tied to what the business needed: wider reach and happier customers.', 'I used data and customer feedback to pick which features to change, and the product got easier to use.'] },
  { role: 'Brand Manager (intern)', org: 'Digiqure', when: 'May – Jun 2022', colour: 'var(--amber)', metric: 'Seed round', metricLabel: 'Namita Thapar, Shark Tank India S2', points: ['I led a cross-functional team working on Digiqure’s online presence.', 'I made the pitch decks for its funding round, and Digiqure got seed funding from Namita Thapar on Shark Tank India, Season 2.', 'The product was the Saksham Card: healthcare for a small fee.'] },
  { role: 'Team Lead', org: 'Asper', when: '2+ years', colour: 'var(--violet)', metric: '20%', metricLabel: 'higher client retention', points: ['Over two years at Asper, an IT firm, I led 50 to 100 people across 3 departments and ran tech workshops for 500+ students.', 'I brought in 5 clients and ran their projects end to end with agile, which cut delivery time by 12%.', 'I stayed close to our main clients and built their feedback into every round of work. Client retention went up 20%.'] },
];

export type Project = {
  slug: string; name: string; kind: string; year: string; line: string; stat: string; statLabel: string;
  colour: string; poster?: string; posterLight?: string; video?: string; videoLight?: string; live?: string; repo?: string; tags: string[];
  sample?: { prompt: string; out: string };
};
export const PROJECTS: Project[] = [
  { slug: 'slm', name: 'SLM from scratch', kind: 'language model · pre-training', year: '2026', line: 'A GPT-style model I wrote from scratch in PyTorch and pre-trained on 2.7 million short stories, on a shared GPU cluster.', stat: '3.15', statLabel: 'val loss, first run', colour: 'var(--cyan)', poster: '/media/slm-poster.webp', posterLight: '/media/slm-poster-light.webp', video: '/media/slm.mp4', videoLight: '/media/slm-light.mp4', repo: 'https://github.com/ImUrvashi/SLM', tags: ['PyTorch', 'Transformer', 'TinyStories'], sample: { prompt: 'Once upon a time there was a pumpkin.', out: 'The child counted to sit on the lawn. He liked to play on the start the park. One day the father waved to the monkeys and money.' } },
  { slug: 'bhashameet', name: 'BhashaMeet', kind: 'speech AI · web app', year: '2026', line: 'Meetings in Hindi, Kannada and English: who spoke when, a transcript, English translation and minutes, all on local open models.', stat: '15 h', statLabel: 'held-out test, run once', colour: 'var(--cyan)', poster: '/media/bhashameet-poster.webp', video: '/media/bhashameet.mp4', videoLight: '/media/bhashameet-light.mp4', repo: 'https://github.com/ImUrvashi/BhashaMeet', tags: ['pyannote', 'IndicConformer', 'Qwen3.8-27B'] },
  { slug: 'openvla', name: 'OpenVLA fine-tuning', kind: 'robot learning · VLA fine-tuning', year: '2026', line: 'Type a request and a simulated Franka Panda arm does it. Llama 3 picks the task, and an OpenVLA-7B tuned with QLoRA moves the arm.', stat: '5/5', statLabel: 'tasks completed live', colour: 'var(--amber)', poster: '/media/openvla-poster.webp', video: '/media/openvla.mp4', videoLight: '/media/openvla-light.mp4', repo: 'https://github.com/ImUrvashi/bas-lab-openvla-panda', tags: ['OpenVLA-7B', 'QLoRA', 'Unreal Engine 5'] },
  { slug: 'learngrad', name: 'LearnGrad', kind: 'autograd · game', year: '2025', line: 'Learn neural networks by playing: forward pass, backprop and training, all on my own scalar autograd engine.', stat: '0', statLabel: 'lines of PyTorch', colour: 'var(--acc)', poster: '/media/learngrad-poster.webp', video: '/media/learngrad.mp4', videoLight: '/media/learngrad-light.mp4', live: 'https://learngrad.onrender.com', repo: 'https://github.com/ImUrvashi/LearnGrad', tags: ['autograd', 'XOR MLP', 'game'] },
  { slug: 'fraud-detection', name: 'Fraud detection', kind: 'imbalanced ML · dashboard', year: '2025', line: 'Catching the 0.173%: 9 algorithms × 7 imbalance strategies, ranked by PR-AUC and explained with SHAP.', stat: '0.809', statLabel: 'PR-AUC, CatBoost', colour: 'var(--acc)', poster: '/media/fraud-poster.webp', video: '/media/fraud.mp4', videoLight: '/media/fraud-light.mp4', live: 'https://credit-card-fraud-detection-6as5.onrender.com/', repo: 'https://github.com/ImUrvashi/Credit-card-fraud-detection', tags: ['CatBoost', 'SHAP', 'Dash'] },
];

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

export type Artwork = { kind: 'painting' | 'sketch' | 'poem'; art?: string; title: string; medium: string; year: string; about?: string; lines?: string; lang?: 'en' | 'hi' };
export const COLLECTION: Artwork[] = [
  { kind: 'painting', art: '/art/shiva-shakti.webp', title: 'Shiva and Shakti', medium: 'acrylic on canvas', year: '2018', about: 'Two faces, blue and red, meeting in one profile.' },
  { kind: 'painting', art: '/art/shiva-parvati.webp', title: 'Shiva and Parvati', medium: 'acrylic on canvas', year: '', about: 'Shiva and Parvati together, in greens, blues and yellow.' },
  { kind: 'painting', art: '/art/shiva-blue.webp', title: 'Shiva', medium: 'acrylic on canvas', year: '', about: 'Shiva in blue, with the crescent moon and rudraksha beads.' },
  { kind: 'sketch', art: '/art/profile-her.webp', title: 'Profile, her', medium: 'pencil', year: '' },
  { kind: 'sketch', art: '/art/profile-him.webp', title: 'Profile, him', medium: 'pencil', year: '' },
  { kind: 'poem', title: 'Just a random thought', medium: 'poem · English', year: '', lang: 'en', lines: "Sitting on a couch a year passed by,\nhearing pained voices & no tym to die.\n\nflushing all the falacies,\nrushing to responsibilities,\nopting all the opportunities,\nleaving behind the longevities.\n\nomitting all the omensence,\nfocusing is the only sence,\ncraving all the cognisence,\ngratitude is what;\nbrings you to the bench.\n\nNow that we have something to rely\nwhy don't we trust the process and fly." },
  { kind: 'poem', title: 'माँ', medium: 'poem · Hindi', year: '', lang: 'hi', lines: "निर्मल है मन, जिसकी निर्मल है काया,\nकोख मे जिसके जीवन समाया।\nममता की धूप, जिसके सानिध्य की बाहों मे,\nबीते ये दिन, जिसके आंचल की छाओ मे।\nत्याग शब्द को परिभाषित करती,\nकष्टों को सभी पराजित करती।\nकंधो पर सदैव दायित्वों का भार,\nप्रश्नों से करती है वो प्रहार।\nदृष्टि भर मे हृदय भेदती,\nहर क्षण भर फिर मुझे देखती।\nजीवन पथ कि श्रेष्ठ गुरु है,\nपरम पूज्य वो शिखर खंड है।\nअवश्य ईश्वर की दैविक रचना है,\nमाँ मेरी वह सुंदर संरचना हैं।\nसुक्तियो की कमी है माँ, भावनाओ की कमी नहीं,\nप्रेम तेरा परिपूर्ण है मां, सृष्टि इससे अनभिज्ञ नहि।" },
];
export const COLLECTION_EXTRA = 0; // pieces still to be added, counted in the "+ more"

export const POEM = { lines: "Sitting on a couch a year passed by,\nhearing pained voices & no tym to die.\n\nNow that we have something to rely\nwhy don't we trust the process and fly.", title: 'Just a random thought', year: '' };
