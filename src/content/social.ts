export const social = [
  { url: "mailto:srikantamsai6@gmail.com", name: "mail" },
  { url: "https://www.linkedin.com/in/srikantam-sai-sarojini", name: "linkedin" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
