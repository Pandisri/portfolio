import { Calendar, MapPin, Building2 } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      company: "Afablez Semiconductor Pvt Ltd",
      position: "Software Developer",
      duration: "March 2024 - July 2025",
      location: "Full-time",
      achievements: [
        "Independently developed complete HRMS and ERP applications using Angular 17, .NET Core, and MSSQL, serving 500+ employees",
        "Designed and implemented Web APIs for Payroll Overview, Bulk Upload, and Dashboard modules, improving system efficiency by 35%",
        "Built responsive, reusable components using Angular and Bootstrap, reducing development time by 40%",
        "Led frontend development for Jeanuvs ERP system covering HRMS, CRM, PRM, and SCM modules",
        "Successfully delivered 4 corporate websites (Jeanuvs, Vidvedaa, Yeemak, Articz) using Angular 17 and React.js"
      ],
      technologies: ["Angular 17", ".NET Core", "MSSQL", "Web API", "Bootstrap", "React.js"]
    },
    {
      company: "Xmedia Solutions",
      position: "Software Developer",
      duration: "March 2022 - June 2024",
      location: "Full-time",
      achievements: [
        "Built complete frontend for AVR Swarnamahal e-commerce platform using WordPress and Angular, resulting in 60% increase in user engagement",
        "Developed L&T Construction mobile applications using Ionic and Angular with GraphQL integration, supporting 1000+ daily active users",
        "Enhanced user interfaces across multiple projects with dynamic components, achieving 95% client satisfaction rate",
        "Delivered Semja ride-sharing mobile app using FlutterFlow and integrated CRUD operations with REST API and GraphQL",
        "Worked directly with clients including L&T Construction to deliver pixel-perfect, responsive web solutions"
      ],
      technologies: ["Angular", "WordPress", "Ionic", "GraphQL", "FlutterFlow", "Laravel", "MySQL"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Professional Experience
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Over 3 years of hands-on experience building enterprise-grade applications 
              and delivering innovative solutions across various industries.
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Timeline Line */}
                {index < experiences.length - 1 && (
                  <div className="absolute left-6 top-20 w-px h-32 bg-gradient-to-b from-primary to-transparent hidden md:block"></div>
                )}
                
                {/* Timeline Dot */}
                <div className="absolute left-3 top-8 w-6 h-6 bg-primary rounded-full border-4 border-background hidden md:block"></div>
                
                {/* Content Card */}
                <div className="md:ml-16 bg-gradient-card p-8 rounded-xl border border-border/50 card-hover">
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">{exp.position}</h3>
                      <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                        <Building2 className="w-5 h-5" />
                        <span>{exp.company}</span>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-foreground mb-4">Key Achievements</h4>
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start gap-3 text-muted-foreground">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="leading-relaxed">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-4">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-3 py-1.5 bg-secondary/60 text-foreground rounded-full text-sm border border-border/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;