import thumb0 from "../../../assets/thumbnails/fraud-detection.svg";
import thumb1 from "../../../assets/thumbnails/language-translation.svg";
import thumb2 from "../../../assets/thumbnails/expense-tracker.svg";

import type { ProjectPreview } from "../../types";

export default [
  { title: 'KI-gestützte Betrugserkennung', slug: 'fraud-detection', thumbnail: thumb0, description: 'Machine Learning und Transaktionsrisiken' },
  { title: 'KI-gestützte Sprachübersetzung', slug: 'language-translation', thumbnail: thumb1, description: 'Python-Anwendung und NLP-Konzepte' },
  { title: 'Smart Expense Tracker', slug: 'smart-expense-tracker', thumbnail: thumb2, description: 'Python, CSV-Berichte und Datenvisualisierung' },
] as const satisfies ProjectPreview[];
