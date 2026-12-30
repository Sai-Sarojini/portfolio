import type { ProjectContent } from "../../types";

export default {
  title: 'KI-gestütztes System zur Betrugserkennung und Risikominderung',
  theme: 'dark',
  tags: ['python', 'pandas', 'numpy', 'machine-learning'],
  description: 'Ein Python-basiertes Machine-Learning-Projekt zur Erkennung potenziell betrügerischer Transaktionen und zur Risikobewertung. Transaktionsdaten werden mit Pandas und NumPy bereinigt, vorverarbeitet und transformiert. Random-Forest- und Isolation-Forest-Modelle analysieren Transaktionsmuster und erkennen möglichen Betrug.',
} as const satisfies ProjectContent;
