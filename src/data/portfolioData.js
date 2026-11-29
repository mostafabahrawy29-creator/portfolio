// =============================================================================
// Portfolio Data Module
// Source of Truth: Mostafa Tarek CV (public/Mostafa_Tarek_CV.pdf)
// Every fact, date, metric, coursework item, and GitHub link below comes
// strictly from the CV PDF. Edit or add Live Demo URLs at the TODO comments.
// =============================================================================

export const PROFILE = {
  name: 'Mostafa Tarek',
  monogram: 'MT',
  role: 'Junior Data Analyst | Machine Learning',
  location: 'Alexandria, Egypt',
  availability: 'Available for Junior Data Analyst & ML Roles · Alexandria, Egypt',
  phone: '+20 103 456 0848',
  phoneHref: 'tel:+201034560848',
  email: 'mostafabahrawy29@gmail.com',
  emailHref: 'mailto:mostafabahrawy29@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/mostafa-bahrawy-054283288',
  githubUrl: 'https://github.com/mostafabahrawy29-creator',
  cvPath: '/Mostafa_Tarek_CV.pdf',
  cvDownloadName: 'Mostafa_Tarek_CV.pdf',
  heroHeadline: 'Statistical rigor turned into deployed machine learning systems.',
  heroValueProp:
    'Statistics and Computer Science graduate from Alexandria University trained through the Digital Egypt Youth i-Lance program at NTI. I engineer end-to-end analytical workflows from Python and SQL wrangling to calibrated time-series forecasts and tuned gradient-boosted models.',
  summaryFacts: [
    {
      label: 'Flagship Graduation Forecast',
      value: '0.83% MAPE',
      detail: '178.38 MW RMSE across 121,296 PJM hourly observations',
    },
    {
      label: 'NTI i-Lance ML Track',
      value: '120 Hours',
      detail: '90h Machine Learning for Data Analysis + 30h freelancing skills',
    },
    {
      label: 'Summer Data Engineering',
      value: '10,000+ Records',
      detail: 'Python & SQL ingestion, EDA, and optimized reporting workflows',
    },
  ],
};

export const PROJECT_CATEGORIES = [
  'All',
  'Machine Learning',
  'Time Series & Statistics',
  'Data Analysis',
];

export const PROJECTS = [
  {
    id: 'energy-demand-forecasting',
    title: 'Energy Demand Forecasting – Graduation Project',
    subtitle: 'Short-Term Electricity Load Modeling on PJM Grid Data',
    categories: ['Time Series & Statistics'],
    featured: true,
    supervision: 'Supervised by Dr. Laila Fatehy',
    problemAndScale:
      'Forecasting short-term electricity consumption across 121,296 hourly observations from the PJM grid dataset where diurnal and seasonal load patterns demand strict statistical calibration.',
    methodology:
      'Engineered and benchmarked classical SARIMA and Holt-Winters seasonal state-space models across SAS and Python to minimize forecast horizon error.',
    stack: ['SARIMA', 'Holt-Winters', 'SAS', 'Python'],
    metrics: [
      { label: 'MAPE', value: '0.83%' },
      { label: 'RMSE', value: '178.38 MW' },
      { label: 'Dataset Scale', value: '121,296 Hourly Obs.' },
    ],
    // Extracted verbatim from CV PDF hyperlink annotation
    githubUrl: 'https://github.com/mostafabahrawy29-creator/Energy-Consumption-Forecasting',
    // TODO: Paste deployed dashboard or interactive forecast notebook URL here when published
    liveDemoUrl: '',
  },
  {
    id: 'ecommerce-rfm-car-price',
    title: 'E-Commerce RFM Segmentation & Car Price App',
    subtitle: 'Behavioral Cohort Analysis & Deployed Pricing Predictor',
    categories: ['Machine Learning', 'Data Analysis'],
    featured: false,
    supervision: null,
    problemAndScale:
      'Translating transactional e-commerce purchase logs into actionable customer segments alongside building an accessible regression interface for estimating used-car market prices.',
    methodology:
      'Computed Recency, Frequency, and Monetary (RFM) scores in Pandas to segment customer behavior, and trained a Scikit-Learn regression pipeline deployed as an interactive Streamlit ML web app.',
    stack: ['Python', 'Streamlit', 'Scikit-Learn', 'Pandas'],
    metrics: [
      { label: 'Segmentation', value: 'RFM Analysis' },
      { label: 'Deployment', value: 'Streamlit Web App' },
    ],
    // Extracted verbatim from CV PDF hyperlink annotation
    githubUrl: 'https://github.com/mostafabahrawy29-creator/RFM-Customer-Segmentation',
    // TODO: Paste your deployed Streamlit Cloud app URL here (e.g., https://your-app.streamlit.app)
    liveDemoUrl: '',
  },
  {
    id: 'ames-housing-prediction',
    title: 'Ames Housing Price Prediction',
    subtitle: 'Gradient-Boosted Tabular Regression Pipeline',
    categories: ['Machine Learning'],
    featured: false,
    supervision: null,
    problemAndScale:
      'Predicting residential property sale prices across multi-feature tabular housing attributes containing mixed numeric, ordinal, and categorical signals.',
    methodology:
      'Designed structured preprocessing and feature engineering workflows in Pandas, training and comparing CatBoost and XGBoost gradient-boosted ensembles for regression.',
    stack: ['Python', 'CatBoost', 'XGBoost', 'Pandas'],
    metrics: [
      { label: 'Task', value: 'Tabular Regression' },
      { label: 'Ensembles', value: 'CatBoost + XGBoost' },
    ],
    // Extracted verbatim from CV PDF hyperlink annotation
    githubUrl: 'https://github.com/mostafabahrawy29-creator/Ames_Housing_Price_Prediction',
    // TODO: Paste a live notebook viewer or Streamlit prediction demo URL here when ready
    liveDemoUrl: '',
  },
  {
    id: 'spambase-email-knn',
    title: 'Spambase Email Classification (KNN)',
    subtitle: 'Distance-Based Spam Filtering with Feature Scaling',
    categories: ['Machine Learning'],
    featured: false,
    supervision: null,
    problemAndScale:
      'Distinguishing unsolicited spam messages from legitimate email across continuous word-frequency and character-frequency features in the Spambase dataset.',
    methodology:
      'Standardized feature distributions to protect Euclidean distance geometry and performed systematic k-neighborhood tuning with Scikit-Learn.',
    stack: ['Python', 'Scikit-Learn', 'Pandas'],
    metrics: [
      { label: 'Classifier', value: 'K-Nearest Neighbors' },
      { label: 'Optimization', value: 'Feature Scaling & k-Tuning' },
    ],
    // Extracted verbatim from CV PDF hyperlink annotation
    githubUrl: 'https://github.com/mostafabahrawy29-creator/spam-base-KNN-classification',
    // TODO: Paste interactive demo or evaluation report URL here when available
    liveDemoUrl: '',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Languages',
    description: 'Core programming, statistical computing, database querying, and technical typesetting.',
    items: ['Python', 'R', 'SQL', 'MATLAB', 'LaTeX'],
  },
  {
    id: 'ml-statistics',
    title: 'ML & Statistics',
    description: 'Supervised ensembles, hyperparameter search, time-series modeling, and statistical inference.',
    items: [
      'Scikit-Learn',
      'XGBoost',
      'CatBoost',
      'LightGBM',
      'Statsmodels',
      'Optuna',
      'Time Series',
      'Hypothesis Testing',
    ],
  },
  {
    id: 'data-bi',
    title: 'Data Analysis & BI',
    description: 'Data wrangling, exploratory visualization, business intelligence dashboards, and statistical suites.',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Power BI', 'Excel', 'Minitab', 'SAS'],
  },
  {
    id: 'tools',
    title: 'Tools & Deployment',
    description: 'Version control, interactive ML app hosting, notebook workflows, and scientific authoring.',
    items: ['Git', 'GitHub', 'Streamlit', 'Jupyter', 'VS Code', 'Overleaf'],
  },
];

export const TIMELINE_ENTRIES = [
  {
    id: 'nti-ilance',
    kind: 'Experience',
    organization: 'Digital Egypt Youth – i-Lance Program (NTI)',
    role: 'Machine Learning for Data Analysis – Trainee',
    period: 'Oct 6, 2026 – Dec 6, 2026',
    location: 'Alexandria, Egypt',
    highlights: [
      'Enrolled in the Digital Egypt Youth i-Lance program (Ministry of Communications and IT), delivered by the National Telecommunication Institute (NTI) with Creativa: 90 hours of technical Machine Learning for Data Analysis training and 30 hours of freelancing skills.',
      'Learned supervised learning, model evaluation, feature engineering, and hyperparameter optimization with Optuna and optimizers.',
      'Built and tuned models using Scikit-Learn, XGBoost, CatBoost, and LightGBM through hands-on projects, including a deployed Streamlit ML web app.',
    ],
    tags: ['90h ML Training', '30h Freelancing', 'Optuna', 'XGBoost', 'CatBoost', 'LightGBM', 'Streamlit'],
  },
  {
    id: 'alexandria-summer-training',
    kind: 'Experience',
    organization: 'Faculty of Science, Alexandria University',
    role: 'Data Analysis Trainee – Summer Training Program',
    period: 'Aug 2025',
    location: 'Alexandria, Egypt',
    highlights: [
      'Applied Python and SQL to clean, wrangle, and analyze datasets of 10,000+ records, solving practical data problems.',
      'Developed end-to-end analysis workflows (ingestion, EDA, visualization), reducing manual reporting time through optimized queries.',
    ],
    tags: ['10,000+ Records', 'Python', 'SQL', 'Ingestion', 'EDA', 'Visualization'],
  },
  {
    id: 'alexandria-bsc',
    kind: 'Education',
    organization: 'Alexandria University – Faculty of Science',
    role: 'B.Sc. in Statistics and Computer Science',
    period: 'Oct 2022 – Jun 2026',
    location: 'Alexandria, Egypt',
    highlights: ['CGPA: 2.81 / 4.0'],
    coursework: [
      'Regression',
      'Time Series',
      'Multivariate Analysis',
      'Nonparametric Statistics',
      'Data Mining',
      'Database Systems',
      'Operations Research',
    ],
    tags: ['CGPA: 2.81 / 4.0', 'Statistics & CS'],
  },
];

export const CERTIFICATIONS = [
  {
    provider: 'DataCamp',
    scope: 'Verified Technical Tracks & Exam',
    credentials: [
      'Python',
      'Python Exam',
      'SQL',
      'Time Series Analysis with Python',
      'AI Fundamentals',
    ],
  },
  {
    provider: '365 Data Science',
    scope: 'Mathematical & Analytical Foundations',
    credentials: [
      'Mathematics for Data Science',
      'ChatGPT for Data Science',
      'Data Literacy',
    ],
  },
];

export const SPOKEN_LANGUAGES = [
  { language: 'Arabic', proficiency: 'Native' },
  { language: 'English', proficiency: 'Intermediate' },
];
