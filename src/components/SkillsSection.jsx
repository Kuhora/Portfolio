import { useState } from "react";
import { cn } from "@/lib/utils";

const core = "Core";
const working = "Working knowledge";

const skillsByCategory = {
  Frontend: [
    { name: "HTML/CSS", detail: "Page structure and styling", level: core },
    { name: "JavaScript", detail: "Web application logic", level: working },
    { name: "React", detail: "Component-based interfaces", level: core },
    { name: "TypeScript", detail: "Typed application code", level: core },
    { name: "Tailwind CSS", detail: "Utility-first styling", level: working },
    { name: "Next.js", detail: "Full-stack React apps", level: working },
    { name: "Bootstrap", detail: "Responsive UI components", level: working },
    { name: "KaTeX", detail: "Math rendering in RoadMath", level: working },
  ],
  Backend: [
    { name: "Node.js", detail: "Server-side JavaScript", level: working },
    { name: "Express", detail: "Routing and middleware", level: working },
    { name: "NestJS", detail: "Modular backend services", level: working },
    { name: "SQL", detail: "Relational data queries", level: working },
    { name: "NoSQL", detail: "Non-relational databases", level: working },
    { name: "PostgreSQL", detail: "RoadMath database", level: working },
    { name: "MySQL", detail: "Advanced MySQL training", level: working },
    { name: "Supabase", detail: "Data and auth in RoadMath", level: working },
    { name: "REST APIs", detail: "HTTP endpoints", level: working },
    { name: "Python", detail: "Data science training", level: working },
  ],
  Tools: [
    { name: "Git/GitHub", detail: "Version control and collaboration", level: core },
    { name: "VS Code", detail: "Code editing and debugging", level: core },
    { name: "Docker", detail: "Local database in RoadMath", level: working },
    { name: "Linux", detail: "Development environments", level: working },
    { name: "GitHub Actions", detail: "Automation in RoadMath", level: working },
    { name: "MCP", detail: "AI-assisted development", level: working },
  ],
  Cloud: [
    { name: "AWS", detail: "Cloud infrastructure", level: working },
    { name: "Google Cloud Platform", detail: "Cloud services", level: working },
  ],
  Architecture: [
    { name: "Clean Architecture", detail: "Separation of concerns", level: working },
  ],
  "Currently Learning": [
    { name: "Rust", detail: "Language fundamentals", level: "Learning" },
  ],
};

const categories = Object.keys(skillsByCategory);
const columns = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const showAll = activeCategory === "All";
  const visibleCategories = showAll ? categories : [activeCategory];

  return (
    <section id="skills" className="py-16 sm:py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl max-sm:px-0">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {["All", ...categories].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={cn(
                "min-h-11 rounded-full border border-border px-3 py-2 text-sm font-medium motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                activeCategory === category
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card text-foreground hover:bg-primary/10"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={showAll ? cn(columns, "items-start gap-4") : undefined}>
          {visibleCategories.map((category) => (
            <section
              key={category}
              aria-label={category}
              className={showAll ? "rounded-lg bg-card px-4 py-3 shadow-xs" : undefined}
            >
              {showAll && (
                <h3 className="border-b border-border pb-2 text-left text-base font-semibold">
                  {category}
                </h3>
              )}

              <ul className={showAll ? "divide-y divide-border" : cn(columns, "auto-rows-fr gap-4")}>
                {skillsByCategory[category].map(({ name, detail, level }) => (
                  <li
                    key={name}
                    className={showAll ? "py-2" : "min-h-24 rounded-lg bg-card p-4 shadow-xs motion-safe:card-hover"}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-left text-sm font-semibold">{name}</span>
                      <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-xs font-medium text-foreground/80">
                        {level}
                      </span>
                    </div>
                    <p className="mt-1 text-left text-sm leading-snug text-muted-foreground">{detail}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};
