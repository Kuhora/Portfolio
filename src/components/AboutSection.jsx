import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Full Stack Software Developer
            </h3>

            <p className="text-muted-foreground">
              I started in technical support before moving into web development, where I maintained software and implemented new features. I worked as a Full Stack Developer at Tachyon (2023–2024).
            </p>

            <p className="text-muted-foreground">
              I focus on Node.js, TypeScript, React, APIs, and databases. I’m currently learning Rust.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Get In Touch
              </a>

              <a
                href=""
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">AI-Assisted Development</h4>
                  <p className="text-muted-foreground">
                    I use Claude, Codex, and the Model Context Protocol (MCP) to analyze legacy code, assess the impact of changes, review code, and validate changes.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Education and Languages</h4>
                  <p className="text-muted-foreground">
                    Systems Analysis and Development at Universidade São Judas.
                    <br />
                    Portuguese (native), English (advanced, C1), and Spanish (intermediate, B1).
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Selected Training</h4>
                  <p className="text-muted-foreground">
                    Ironhack — Full Stack Development.
                    <br />
                    DIO — Node.js, SQL Database Specialist, .NET Developer, Advanced MySQL, and Full Stack TypeScript.
                    <br />
                    Origamid — Front-End Development, Web Development, and React.
                    <br />
                    Data Science with Python.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
