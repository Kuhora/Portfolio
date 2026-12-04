import { BookOpen, Cloud, Code, Database, Layers, Wrench } from "lucide-react";

const categories = [
  {
    name: "Frontend",
    icon: Code,
    skills: ["HTML/CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    name: "Backend",
    icon: Database,
    skills: ["Node.js", "Express", "NestJS", "SQL", "NoSQL", "PostgreSQL", "MySQL", "Supabase", "REST APIs", "Python"],
  },
  {
    name: "Tools",
    icon: Wrench,
    skills: ["Git/GitHub", "VS Code", "Docker", "Linux", "GitHub Actions", "MCP"],
  },
  { name: "Cloud", icon: Cloud, skills: ["AWS", "Google Cloud Platform"] },
  { name: "Architecture", icon: Layers, skills: ["Clean Architecture"] },
  { name: "Currently Learning", icon: BookOpen, skills: ["Rust"] },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 sm:py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl max-sm:px-0">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map(({ name, icon: Icon, skills }) => (
            <section
              key={name}
              className="rounded-lg border border-border bg-card p-4 text-left shadow-xs motion-safe:card-hover"
            >
              <h3 className="mb-3 flex items-center gap-2 text-base font-semibold">
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-foreground/80" />
                {name}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-background px-2 py-1 text-xs font-medium text-foreground"
                  >
                    {skill}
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
