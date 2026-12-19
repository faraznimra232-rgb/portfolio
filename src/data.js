// All website content lives here. Edit this file to change text, links and numbers.

export const links = {
  email: 'faraznimra699@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nimra-faraz-854167291',
  github: 'https://github.com/nimrafarazkhan9876-cpu',
  githubProjects: 'https://github.com/faraznimra232-rgb',
}

// Contact form delivery (Web3Forms). Paste your free access key here, see README.
// Leave it empty and the form opens the visitor's email app instead.
export const contactForm = {
  accessKey: '',
}

export const navItems = [
  ['about', 'About'],
  ['education', 'Education'],
  ['research', 'Research'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
]

export const stats = [
  { value: '3.47', label: 'CGPA out of 4.0' },
  { value: '0.5648', label: 'Weighted F1 across 28 emotions' },
  { value: '93.5%', label: 'Fake news detection accuracy' },
  { value: '3', label: 'AI / ML and web internships' },
]

export const interests = [
  'Natural Language Processing',
  'Multi-task Learning',
  'LLM Fine-tuning',
  'Document AI & OCR',
  'Explainable AI',
  'Emotion & Sarcasm Detection',
  'Text Summarization',
]

export const bring = [
  { title: 'Build end to end', body: 'Data collection and cleaning, model training, and delivery through FastAPI, Flask, Streamlit and Docker.' },
  { title: 'Evaluate honestly', body: 'Held-out tests, baseline comparisons, error analysis and bias checks, so results can be trusted.' },
  { title: 'Explain the output', body: 'LIME explanations, confidence scoring and human-review flags, so predictions are not a black box.' },
]

export const degreeTags = [
  'Data Structures & Algorithms',
  'Artificial Intelligence',
  'Natural Language Processing',
  'Deep Learning',
  'Database Management Systems',
]

export const paper = {
  title: 'Emotion Detection in Social Media Posts Using Large Language Models via Multi-Task Learning: A Unified Robust Framework',
  authors: 'Nimra Faraz, Nimra Manzoor, Laiba Shabbir',
  affiliation: 'Department of Computer Science, Allama Iqbal Open University, Islamabad · Supervisor: Dr. Arshad Awaan',
  tags: ['Multi-task learning', 'RoBERTa', 'Sarcasm detection', 'Affective computing', 'Transformers'],
  summary:
    'Most sentiment tools stop at positive, negative or neutral, which cannot capture the layered emotion in real posts. Sarcasm makes this worse, because the surface wording often means the opposite of the intent. This work trains one shared RoBERTa encoder with two heads, so fine-grained emotion classification (28 categories) and binary sarcasm detection are learned together and help each other.',
  contributions: [
    'Multi-task architecture on RoBERTa-base with a 28-way sigmoid emotion head and a sarcasm head, trained with a combined loss.',
    'Training pipeline that aligns two datasets never designed to work together: GoEmotions (43,410 training examples) and a Twitter figurative-language corpus (97,700) collapsed into a binary sarcasm label.',
    'Benchmark against TF-IDF with logistic regression, a BiLSTM with GloVe, and single-task BERT.',
    'Detailed error analysis, plus a Flask API showing low-latency inference on ordinary CPU hardware.',
  ],
  results: [
    { task: 'Emotion (28 classes)', acc: '46.46%', micro: '0.5720', macro: '0.4820', weighted: '0.5648' },
    { task: 'Sarcasm (binary)', acc: '72.58%', micro: '0.7102', macro: '0.6544', weighted: '0.6387' },
  ],
  emotionBars: [
    { name: 'TF-IDF + LogReg', w: 38, val: '0.380' },
    { name: 'BiLSTM + GloVe', w: 44, val: '0.440' },
    { name: 'BERT-base (single)', w: 54, val: '0.540' },
    { name: 'Ours (multi-task)', w: 56.48, val: '0.565', me: true },
  ],
  sarcasmBars: [
    { name: 'TF-IDF + LogReg', w: 51.22, val: '0.512' },
    { name: 'BiLSTM + GloVe', w: 56.91, val: '0.569' },
    { name: 'BERT-base (single)', w: 61.14, val: '0.611' },
    { name: 'Ours (multi-task)', w: 63.87, val: '0.639', me: true },
  ],
  hardware: 'Trained on a single NVIDIA T4 GPU (Google Colab) with PyTorch and Hugging Face Transformers.',
  limitations:
    'performance on rare emotions such as grief, relief and pride is close to zero because of very little training data, the system handles English only, and sarcasm is a yes/no label. Planned next steps are multilingual support with XLM-RoBERTa, intensity scores, and explainability methods.',
}

export const projects = [
  {
    featured: true,
    badge: 'Final year project · working system',
    title: 'EmotionLens',
    sub: 'Emotion and sarcasm detection app built on the research model',
    bullets: [
      'Flask application that serves the trained multi-task RoBERTa model (emotion head plus sarcasm head) through a /predict endpoint, with a simple web front end.',
      'Includes an offline database fallback so the app still responds when the model is not available.',
      'Implements the research pipeline: preprocessing, tokenization, fine-tuning, evaluation and documentation.',
    ],
    tags: ['Python', 'PyTorch', 'Transformers', 'RoBERTa', 'Flask', 'HTML / JS'],
    links: [
      { label: 'View code →', href: 'https://github.com/nimrafarazkhan9876-cpu/legendary-waffle', external: true },
      { label: 'Read the research →', href: '#research' },
    ],
  },
  {
    badge: 'Document AI',
    title: 'SmartDoc',
    sub: 'OCR and structured data extraction',
    bullets: [
      'Converts receipts, utility bills, ID-card specimens and medical billing documents (EOBs, superbills) into validated structured data.',
      'OpenCV preprocessing and multi-engine OCR (PaddleOCR, EasyOCR, Tesseract) with LLM, regex and hybrid extraction.',
      'Validation and confidence scoring (NPI Luhn check, CPT and ICD-10 formats, total arithmetic) flags uncertain fields for review.',
      'Docker-ready FastAPI endpoint and a Streamlit review UI with batch mode and Excel export.',
    ],
    tags: ['OpenCV', 'PaddleOCR', 'Tesseract', 'LLM', 'FastAPI', 'Docker'],
    links: [{ label: 'View code →', href: 'https://github.com/faraznimra232-rgb/smartdoc', external: true }],
  },
  {
    badge: 'NLP · Explainable AI',
    title: 'Fake News Detection & Summarization',
    sub: 'TF-IDF, Logistic Regression, TextRank, LIME',
    result: '93.5% accuracy · F1 0.936',
    bullets: [
      'Classifies English news as real or fake, evaluated on 1,261 held-out articles.',
      'Cleaned and de-duplicated 6,303 articles and removed agency tags, URLs and HTML to reduce shortcut learning, then reviewed top features for dataset bias.',
      'Added TextRank summarization and LIME word-level explanations for each verdict.',
      'Streamlit app for pasted text, URLs and batch CSV files, with downloadable reports.',
    ],
    tags: ['scikit-learn', 'LIME', 'TextRank', 'Streamlit'],
    links: [{ label: 'View code →', href: 'https://github.com/faraznimra232-rgb/fake-news-detector', external: true }],
  },
  {
    badge: 'NLP · Web',
    title: 'Urdu Morning Text & Sentiment Analyzer',
    sub: 'Urdu text project with sentiment classification',
    bullets: [
      'Web project working with Urdu morning messages and text, deployed live on Vercel.',
      'Paired with a sentiment analyzer that classifies text as positive, negative or neutral.',
    ],
    tags: ['Python', 'Sentiment Analysis', 'Urdu', 'Vercel'],
    links: [{ label: 'View code →', href: 'https://github.com/faraznimra232-rgb/sentiment-analyzer', external: true }],
  },
]

export const experience = [
  {
    when: ['Oct 2026 – Dec 2026', 'On-site'],
    role: 'AI & Machine Learning Intern',
    org: 'Celts Lab, Allama Iqbal Open University · Islamabad',
    bullets: [
      'Built end-to-end NLP, AI and ML projects, from data collection through training and evaluation.',
      'Scraped and prepared datasets from online sources to create NLP training data.',
      'Trained and tested ML and NLP models on the collected data.',
    ],
  },
  {
    when: ['Sep 2026 – Oct 2026', 'Remote'],
    role: 'AI & Machine Learning Intern',
    org: 'ZeroWaveLabs',
    bullets: [
      'Developed preprocessing and tokenization pipelines for text analytics and sentiment analysis.',
      'Performed exploratory data analysis and worked with transformer architectures and model fine-tuning.',
      'Supported model evaluation and error analysis.',
    ],
  },
  {
    when: ['Jun 2026 – Jul 2026', 'Remote'],
    role: 'Web Development Intern',
    org: 'Apex Strategix',
    bullets: [
      'Designed responsive frontend pages with HTML5, CSS3 and JavaScript frameworks.',
      'Developed and deployed backend REST APIs with Python and FastAPI, using Git and GitHub.',
    ],
  },
  {
    when: ['Jan 2026 – Mar 2026', 'Remote'],
    role: 'Graphic Designer (Freelance)',
    org: 'Islamabad, Pakistan',
    bullets: [
      'Designed digital assets, marketing materials and branding for local and international clients.',
      'Worked on UI/UX visual concepts and managed client feedback.',
    ],
  },
  {
    when: ['Self-employed', 'Remote'],
    role: 'Content Writer & Technical Documenter',
    org: 'Independent',
    bullets: ['Prepared technical documentation, software reports and AI-related content for clients.'],
  },
]

export const skills = [
  {
    title: 'AI & Machine Learning',
    cls: 't-ai',
    items: ['LLM Fine-tuning', 'NLP', 'Text Classification', 'Multi-task Learning', 'Document AI & OCR', 'Text Summarization', 'Explainable AI (LIME)', 'Sentiment Analysis', 'Emotion & Sarcasm Detection', 'Fake News Detection'],
  },
  {
    title: 'Frameworks & Tools',
    cls: 't-tool',
    items: ['Python', 'PyTorch', 'Hugging Face Transformers', 'scikit-learn', 'OpenCV', 'PaddleOCR', 'Tesseract', 'Streamlit', 'Docker', 'Git & GitHub'],
  },
  {
    title: 'Web Development',
    cls: 't-web',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'Vite', 'Bootstrap', 'FastAPI', 'Flask', 'REST APIs'],
  },
  {
    title: 'Data & Design',
    cls: 't-data',
    items: ['SQL', 'Data Preprocessing', 'UI/UX', 'Branding', 'Adobe Creative Suite', 'Canva'],
  },
]

export const leadership = [
  { b: 'Secretary, Computing Society', text: ' (Jan 2025 – Sep 2026): led university-wide technical workshops, coding bootcamps and technology events, and managed documentation, logistics and faculty–student communication.' },
  { b: 'Class Representative:', text: ' coordinated academic communication between students and faculty.' },
]

export const achievements = [
  'Computer Trade Certificate, National Training Bureau: 94% in theory and 92% in practical tests.',
  'Pakistan Universities Debating Championship 2023–24: Urdu debate, regional round.',
  'English: professional working proficiency (Duolingo English Test 111). Urdu: native.',
]
