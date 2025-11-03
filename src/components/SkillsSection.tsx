import { Badge } from "@/components/ui/badge";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Frontend Frameworks",
      skills: ["Angular 17", "React.js", "Ionic", "Bootstrap"],
      color: "primary"
    },
    {
      title: "Programming Languages",
      skills: ["JavaScript", "TypeScript", "C#", "HTML5", "CSS3", "SCSS", "Dart"],
      color: "accent"
    },
    {
      title: "Backend Technologies",
      skills: [".NET Core", "Node.js", "Express.js", "Web API", "GraphQL", "REST API"],
      color: "secondary"
    },
    {
      title: "Databases",
      skills: ["MySQL", "MSSQL"],
      color: "primary"
    },
    {
      title: "Development Tools",
      skills: ["Git", "Visual Studio Code", "FlutterFlow", "Agile"],
      color: "accent"
    },
    {
      title: "Cloud & Deployment",
      skills: ["Server Deployment", "Web Hosting", "API Integration"],
      color: "secondary"
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Technical Skills
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable web applications 
              and delivering exceptional digital experiences.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div 
                key={index}
                className="bg-gradient-card p-8 rounded-xl border border-border/50 card-hover"
              >
                <h3 className="text-xl font-semibold mb-6 text-foreground">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="secondary"
                      className="bg-secondary/60 text-foreground border border-border/30 hover:border-primary/50 transition-colors px-3 py-1.5"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-card p-8 rounded-xl border border-border/50 max-w-4xl mx-auto">
              <h3 className="text-2xl font-semibold mb-4 text-foreground">
                Methodologies & Best Practices
              </h3>
              <p className="text-muted-foreground mb-6">
                I follow industry best practices and modern development methodologies to ensure 
                high-quality, maintainable, and scalable solutions.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                {["Agile Development", "Responsive Design", "API Integration", "Code Optimization", "Cross-Browser Compatibility", "Mobile-First Design"].map((practice, index) => (
                  <Badge 
                    key={index}
                    className="bg-primary/10 text-primary border border-primary/20 px-4 py-2"
                  >
                    {practice}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;