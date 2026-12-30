import type { ProjectContent } from "../../types";

export default {
  title: 'AI-Powered Financial Fraud Detection and Risk Mitigation System',
  theme: 'dark',
  tags: ['python', 'pandas', 'numpy', 'machine-learning'],
  description: 'A Python-based machine-learning project designed to identify potentially fraudulent transactions and support risk assessment. Transaction data is cleaned, preprocessed and transformed with Pandas and NumPy. Random Forest and Isolation Forest models are used to analyse transaction patterns and flag potential fraud.',
} as const satisfies ProjectContent;
