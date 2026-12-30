export type TagVariant =
  | "three" | "websockets" | "react" | "redis" | "gray" | "html" | "css"
  | "javascript" | "node" | "next" | "kubernetes" | "postgresql" | "ogl" | "glsl"
  | "python" | "mysql" | "pandas" | "numpy" | "matplotlib" | "machine-learning" | "csv";

export const tagLabels = {
  three: "Three.js", websockets: "WebSockets", react: "React", redis: "Redis", gray: "Gray",
  html: "HTML", css: "CSS", javascript: "JavaScript", node: "Node.js", next: "Next.js",
  kubernetes: "Kubernetes", postgresql: "PostgreSQL", ogl: "OGL.js", glsl: "GLSL",
  python: "Python", mysql: "MySQL", pandas: "Pandas", numpy: "NumPy", matplotlib: "Matplotlib",
  "machine-learning": "Machine Learning", csv: "CSV",
} as const satisfies Record<TagVariant, string>;
