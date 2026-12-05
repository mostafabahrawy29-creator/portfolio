// =============================================================================
// Portfolio Data Module
// Source of Truth: Mostafa Tarek CV (public/cv.pdf)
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
  linkedinUrl: 'https://www.linkedin.com/in/mostafa-tarek-mohamed-hassan-054283288',
  githubUrl: 'https://github.com/mostafabahrawy29-creator',
  cvPath: `${import.meta.env.BASE_URL}cv.pdf`,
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
  // ─── 1 ── FEATURED ────────────────────────────────────────────────────────
  {
    id: 'energy-demand-forecasting',
    title: 'Energy Consumption Forecasting – Graduation Project',
    subtitle: 'SARIMA · Holt-Winters · 121,296 Hourly PJM Grid Observations',
    categories: ['Time Series & Statistics'],
    featured: true,
    supervision: 'Supervised by Dr. Laila Fatehy',
    problemAndScale:
      'Modeled short-term electricity load on 121,296 hourly observations from the PJM AEP grid dataset to support both short-term balancing and long-term forecasting under diurnal and seasonal demand patterns.',
    methodology:
      'Developed a SARIMA time-series model in Python and SAS, benchmarked against Holt-Winters seasonal state-space decomposition, with rigorous residual diagnostics and forecast-horizon evaluation.',
    stack: ['SARIMA', 'Holt-Winters', 'SAS', 'Python'],
    metrics: [
      { label: 'MAPE', value: '0.83%', countTo: 0.83, decimals: 2, suffix: '%' },
      { label: 'RMSE', value: '178.38 MW', countTo: 178.38, decimals: 2, suffix: ' MW' },
      { label: 'Observations', value: '121,296 Hourly', countTo: 121296, decimals: 0, suffix: '' },
    ],
    githubUrl: 'https://github.com/mostafabahrawy29-creator/Energy-Consumption-Forecasting',
    liveDemoUrl: '', // TODO: paste deployed notebook / dashboard URL when published
    coverImage: `${import.meta.env.BASE_URL}projects/energy-forecasting.png`,
    coverAlt:
      'SARIMA vs. Actual 1-week unseen hourly electricity consumption forecast chart (MW) with 95% confidence interval',
    coverWidth: 1590,
    coverHeight: 590,
    coverVariant: 'figure',
  },

  // ─── 2 ───────────────────────────────────────────────────────────────────
  {
    id: 'higgs-boson-classification',
    title: 'Higgs Boson Signal vs. Background Classification',
    subtitle: 'XGBoost · CatBoost · 250,000 ATLAS Collision Events · AMS 3.7644',
    categories: ['Machine Learning'],
    featured: false,
    supervision: null,
    problemAndScale:
      'Binary classification on 250,000 simulated ATLAS collision events to detect Higgs boson decays, handling −999.0 structural missingness and engineering 26 physics-informed kinematic features (56 total).',
    methodology:
      'Trained class-balanced gradient-boosted ensembles (70% tuned XGBoost + 30% CatBoost) with 5-fold out-of-fold threshold optimization and TreeSHAP explainability.',
    stack: ['Python', 'XGBoost', 'CatBoost', 'Scikit-Learn', 'SHAP'],
    metrics: [
      { label: 'Holdout AMS', value: '3.7644', countTo: 3.7644, decimals: 4, suffix: '' },
      { label: 'ROC-AUC', value: '0.9029', countTo: 0.9029, decimals: 4, suffix: '' },
      { label: 'Dataset', value: '250,000 Events', countTo: 250000, decimals: 0, suffix: '' },
    ],
    githubUrl: 'https://github.com/mostafabahrawy29-creator/Higg',
    liveDemoUrl: 'https://higgs-atlas-classifier.streamlit.app/',
    coverImage: `${import.meta.env.BASE_URL}projects/higgs-classifier.png`,
    coverAlt:
      'Higgs Boson Classifier Streamlit dashboard showing 250,000 reference events, 34.27% signal ratio, and 56 engineered features',
    coverWidth: 1024,
    coverHeight: 640,
    coverVariant: 'app',
  },

  // ─── 3 ───────────────────────────────────────────────────────────────────
  {
    id: 'ecommerce-rfm-segmentation',
    title: 'E-Commerce RFM Customer Segmentation',
    subtitle: 'K-Means · Hierarchical · DBSCAN · Streamlit BI Dashboard · £8.74M Revenue',
    categories: ['Machine Learning', 'Data Analysis'],
    featured: false,
    supervision: null,
    problemAndScale:
      'Analyzed 541,909 Online Retail transactions (391,153 valid records, £8.74M net revenue across 4,334 customers) using RFM quantile scoring and Pareto analysis — 21.4% of SKUs generating 80% of revenue.',
    methodology:
      'Benchmarked K-Means (k=4), Hierarchical (Ward), and DBSCAN clustering to identify customer personas (VIP Champions driving 64.14% of revenue) and deployed an interactive Streamlit BI dashboard.',
    stack: ['Python', 'Pandas', 'Scikit-Learn', 'Streamlit', 'Plotly'],
    metrics: [
      { label: 'Transactions', value: '541,909', countTo: 541909, decimals: 0, suffix: '' },
      { label: 'VIP Revenue Share', value: '64.14%', countTo: 64.14, decimals: 2, suffix: '%' },
      { label: 'Net Revenue', value: '£8.74M', countTo: 8.74, decimals: 2, prefix: '£', suffix: 'M' },
    ],
    githubUrl: 'https://github.com/mostafabahrawy29-creator/RFM-Customer-Segmentation',
    liveDemoUrl: 'https://rfm-retail-intelligence.streamlit.app/',
    coverImage: `${import.meta.env.BASE_URL}projects/rfm-intelligence.png`,
    coverAlt:
      'Global Retail Store Intelligence Streamlit dashboard showing £8.73M+ net revenue, 18,402 orders, 4,334 customers, and interactive world map',
    coverWidth: 1024,
    coverHeight: 640,
    coverVariant: 'app',
  },

  // ─── 4 ───────────────────────────────────────────────────────────────────
  {
    id: 'ames-housing-prediction',
    title: 'Ames Housing Price Prediction',
    subtitle: 'Ridge · XGBoost · LightGBM · CatBoost · Optuna · 1,460 Homes',
    categories: ['Machine Learning'],
    featured: false,
    supervision: null,
    problemAndScale:
      'Built a modular ML regression pipeline (ColumnTransformer, domain composite features, Mutual Information selection) across 1,460 homes, benchmarking 6 Optuna-tuned models (Ridge, SVR, KNN, XGBoost, LightGBM, CatBoost).',
    methodology:
      'Selected L2-regularized Ridge Regression as the top model, achieving 0.9236 Test R² and 0.1140 Log-RMSE ($18,726 RMSE).',
    stack: ['Python', 'Scikit-Learn', 'XGBoost', 'CatBoost', 'LightGBM', 'Optuna'],
    metrics: [
      { label: 'Test R²', value: '0.9236' },
      { label: 'Log-RMSE', value: '0.1140' },
      { label: 'RMSE', value: '$18,726' },
    ],
    githubUrl: 'https://github.com/mostafabahrawy29-creator/Ames_Housing_Price_Prediction',
    liveDemoUrl: 'https://ameshousingpriceprediction.streamlit.app/',
    coverImage: `${import.meta.env.BASE_URL}projects/ames-housing.png`,
    coverAlt:
      'Ames Housing Price Prediction Streamlit dashboard showing 1,460 properties, 0.9236 Test R², $18,726 RMSE, and 6-model benchmark table',
    coverWidth: 1024,
    coverHeight: 640,
    coverVariant: 'app',
  },

  // ─── 5 ───────────────────────────────────────────────────────────────────
  {
    id: 'spambase-email-knn',
    title: 'Spambase Email Classification (KNN)',
    subtitle: 'KNN · UCI Spambase · 4,601 Emails · 65% Dimensionality Reduction',
    categories: ['Machine Learning'],
    featured: false,
    supervision: null,
    problemAndScale:
      'Evaluated a KNN classifier on the UCI Spambase dataset (4,601 emails, 57 predictors) using StandardScaler normalization and 5-fold cross-validation to mitigate the Curse of Dimensionality.',
    methodology:
      'Applied Random Forest Gini Importance and Mutual Information feature selection to cut dimensionality by 65% (57 → 20 features), lifting accuracy from 91.75% to 92.51% and reducing inference latency by 33.7%.',
    stack: ['Python', 'Scikit-Learn', 'Pandas', 'Jupyter'],
    metrics: [
      { label: 'Accuracy', value: '92.51%' },
      { label: 'Latency Reduction', value: '33.7%' },
      { label: 'Features', value: '57 → 20' },
    ],
    githubUrl: 'https://github.com/mostafabahrawy29-creator/spam-base-KNN-classification',
    liveDemoUrl: 'https://spam-base-knn-classification.streamlit.app/',
    coverImage: `${import.meta.env.BASE_URL}projects/spambase-knn.png`,
    coverAlt:
      'Spambase Email Classification Streamlit dashboard showing 4,601 emails, 92.51% Top-20 accuracy, and KNN benchmark table',
    coverWidth: 1024,
    coverHeight: 640,
    coverVariant: 'app',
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
