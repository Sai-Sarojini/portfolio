import thumb0 from "../../../assets/thumbnails/fraud-detection.svg";
import thumb1 from "../../../assets/thumbnails/language-translation.svg";
import thumb2 from "../../../assets/thumbnails/expense-tracker.svg";

import type { ProjectPreview } from "../../types";

export default [
  { title: 'AI-Powered Financial Fraud Detection', slug: 'fraud-detection', thumbnail: thumb0, description: 'Machine learning and transaction risk analysis' },
  { title: 'AI-Powered Language Translation', slug: 'language-translation', thumbnail: thumb1, description: 'Python application and NLP concepts' },
  { title: 'Smart Expense Tracker', slug: 'smart-expense-tracker', thumbnail: thumb2, description: 'Python, CSV reports and data visualisation' },
] as const satisfies ProjectPreview[];
