import type { ContactItem, EducationItem, ExperienceItem, SkillGroup } from './types';

export const AUTHOR_PROFILE = {
  name: 'Mohamed Hany',
  title: 'Machine Learning Engineer',
  location: 'Cairo, Egypt',
  availability: 'Open to ML internships and research engineering roles',
  cvUrl: '/cv/Mohamed_Hany_Haridy_CV.pdf',
} as const;

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    organization: 'Digital Egypt Pioneers Initiative (DEPI)',
    role: 'Machine Learning Engineer Trainee — Microsoft AI & ML Track',
    location: 'Egypt',
    dates: 'Oct 2025 – Jul 2026',
    summary:
      '9-month national track covering supervised, unsupervised, and deep-learning pipelines in Python (PyTorch, Scikit-Learn, NumPy, Pandas, SQL) across the SDLC, Agile delivery, MLflow, Docker, FastAPI, and Git CI/CD.',
  },
  {
    organization: 'ALX Africa',
    role: 'Software Engineer Intern and Peer Mentor',
    location: 'Remote',
    dates: 'Aug 2023 – Aug 2024',
    summary:
      '12-month systems and full-stack program: 20+ C engineering projects, Linux, Shell scripting, SQL, Git, React.js, HTML5, CSS3, and JavaScript, culminating in the Stormy Pools capstone and peer code-review mentorship.',
  },
] as const;

export const EDUCATION: readonly EducationItem[] = [
  {
    institution: 'Ain Shams University — Faculty of Computers and Information Sciences',
    degree: 'BSc Computer Science, Scientific Computing Major (Expected)',
    location: 'Cairo, Egypt',
    dates: 'Sep 2023 – Jul 2027',
    coursework:
      'Neural Networks & Deep Learning, Computer Vision, Artificial Intelligence, Computational Geometry, Quantum Computing.',
  },
] as const;

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: 'Machine Learning & Scientific Computing',
    items: [
      'PyTorch',
      'CUDA',
      'Fourier Neural Operators (FNO)',
      'Scikit-Learn',
      'XGBoost',
      'LightGBM',
      'Reinforcement Learning (PPO / SAC)',
      'Prophet',
      'SHAP',
      'NumPy',
      'SciPy',
      'Pandas',
      'OpenFOAM',
    ],
  },
  {
    title: 'Retrieval, Data & MLOps Infrastructure',
    items: [
      'RAG Pipelines',
      'LangChain',
      'Gemini API',
      'Supabase',
      'PostgreSQL / pgvector',
      'ChromaDB',
      'Apache Kafka',
      'TimescaleDB',
      'Apache Parquet',
      'FastAPI / Uvicorn',
      'Docker',
      'MLflow',
      'ONNX / TensorRT',
      'GitHub Actions CI/CD',
      'pytest',
    ],
  },
  {
    title: 'Languages',
    items: ['Python', 'C', 'C++', 'C#', 'SQL', 'Java', 'JavaScript', 'HTML5', 'CSS3', 'Shell Scripting'],
  },
  {
    title: 'Interfaces, Web & Tooling',
    items: ['React.js', 'Streamlit', 'Three.js', 'PyQt5', 'WPF / .NET', 'Unity', 'Linux', 'Git'],
  },
] as const;

export const CONTACTS: readonly ContactItem[] = [
  {
    label: 'Email',
    display: 'mhh.haridy@gmail.com',
    href: 'mailto:mhh.haridy@gmail.com',
    external: false,
  },
  {
    label: 'GitHub',
    display: 'github.com/Moharidy05',
    href: 'https://github.com/Moharidy05',
    external: true,
  },
  {
    label: 'LinkedIn',
    display: 'linkedin.com/in/moharidy',
    href: 'https://www.linkedin.com/in/moharidy/',
    external: true,
  },
  {
    label: 'Curriculum Vitae',
    display: 'Mohamed_Hany_Haridy_CV.pdf',
    href: '/cv/Mohamed_Hany_Haridy_CV.pdf',
    external: false,
  },
] as const;
