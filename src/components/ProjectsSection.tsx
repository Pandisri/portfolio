import { ExternalLink, Github, Calendar, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Afablez HRMS System",
      description: "Comprehensive HR management system with Employee Management, Attendance, Payroll, and Leave Management modules serving 500+ employees across multiple organizations.",
      technologies: [".NET Core", "Angular 17", "MSSQL", "Web API"],
      achievements: [
        "Reactive Forms with complex validations, reducing form errors by 70%",
        "Reusable UI components improving development efficiency",
        "Complete CRUD operations for all HR modules"
      ],
      metrics: {
        users: "500+",
        efficiency: "35%",
        satisfaction: "100%"
      },
      category: "Enterprise Application"
    },
    {
      title: "L&T Construction Platform",
      description: "Responsive web application and mobile apps for construction management with PDF generation and email templates, supporting 1000+ daily active users.",
      technologies: ["Laravel 8", "Ionic", "Angular", "MySQL", "GraphQL"],
      achievements: [
        "Optimized UI for PDF generation and email templates",
        "Improved document processing time by 50%",
        "Integrated GraphQL for efficient data fetching"
      ],
      metrics: {
        users: "1000+",
        efficiency: "50%",
        satisfaction: "95%"
      },
      category: "Construction Management"
    },
    {
      title: "AVR Swarnamahal E-commerce",
      description: "Complete frontend for e-commerce platform with custom layouts and API integrations, resulting in 60% increase in user engagement.",
      technologies: ["WordPress", "Angular", "SMTP", "Payment Gateway"],
      achievements: [
        "Custom e-commerce layouts and user interfaces",
        "SMTP email modules implementation",
        "Payment gateway integrations"
      ],
      metrics: {
        users: "Multiple",
        efficiency: "60%",
        satisfaction: "100%"
      },
      category: "E-commerce Platform"
    },
    {
      title: "Semja Ride-Sharing App",
      description: "Mobile application for ride-sharing services with CRUD operations, REST API and GraphQL integration for seamless user experience.",
      technologies: ["FlutterFlow", "REST API", "GraphQL", "Mobile Development"],
      achievements: [
        "Complete mobile app development using FlutterFlow",
        "Integrated CRUD operations with REST API",
        "GraphQL implementation for efficient queries"
      ],
      metrics: {
        users: "Growing",
        efficiency: "40%",
        satisfaction: "98%"
      },
      category: "Mobile Application"
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A showcase of my best work spanning enterprise applications, 
              e-commerce platforms, and mobile solutions.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="bg-gradient-card p-8 rounded-xl border border-border/50 card-hover group"
              >
                {/* Project Header */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex gap-2">
                    <Button size="icon" variant="ghost" className="text-muted-foreground hover:text-primary">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Key Achievements</h4>
                  <ul className="space-y-2">
                    {project.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-primary mb-1">
                      <Users className="w-4 h-4" />
                    </div>
                    <div className="text-lg font-bold text-foreground">{project.metrics.users}</div>
                    <div className="text-xs text-muted-foreground">Users</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-primary mb-1">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div className="text-lg font-bold text-foreground">+{project.metrics.efficiency}</div>
                    <div className="text-xs text-muted-foreground">Efficiency</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-primary mb-1">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div className="text-lg font-bold text-foreground">{project.metrics.satisfaction}</div>
                    <div className="text-xs text-muted-foreground">Satisfaction</div>
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-3">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 bg-secondary/60 text-foreground rounded-lg text-sm border border-border/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-card p-8 rounded-xl border border-border/50 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Interested in Working Together?
              </h3>
              <p className="text-muted-foreground mb-6">
                I'm always excited to take on new challenges and create innovative solutions. 
                Let's discuss how I can help bring your ideas to life.
              </p>
              <Button variant="hero" size="lg">
                View All Projects
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;