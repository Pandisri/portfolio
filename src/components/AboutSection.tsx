import { Code2, Users, Trophy, Target } from "lucide-react";

const AboutSection = () => {
  const highlights = [
    {
      icon: Code2,
      title: "10+ Applications",
      description: "Successfully delivered web and mobile applications"
    },
    {
      icon: Users,
      title: "500+ Users",
      description: "HRMS and ERP systems serving multiple organizations"
    },
    {
      icon: Trophy,
      title: "100% Satisfaction",
      description: "Client satisfaction rate across all projects"
    },
    {
      icon: Target,
      title: "40% Efficiency",
      description: "Average performance improvement in applications"
    }
  ];

  return (
    <section id="about" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              About Me
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate full-stack developer with a proven track record of building 
              scalable applications and delivering exceptional user experiences.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Story */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-foreground">My Journey</h3>
              <p className="text-muted-foreground leading-relaxed">
                With over 3 years of experience as a Full-Stack Software Developer, I specialize in 
                modern web technologies including Angular, React.js, .NET Core, and Node.js. My expertise 
                spans across e-commerce, construction, and enterprise domains.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                At Afablez Semiconductor, I independently developed complete HRMS and ERP applications 
                serving 500+ employees. Previously at Xmedia Solutions, I built e-commerce platforms 
                and mobile applications that achieved 60% increase in user engagement.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I'm passionate about creating responsive, user-friendly applications while continuously 
                learning and adapting to new technologies. My goal is to leverage my technical skills 
                in challenging development roles that make a real impact.
              </p>
            </div>

            {/* Skills Overview */}
            <div className="bg-gradient-card p-8 rounded-xl border border-border/50">
              <h3 className="text-2xl font-semibold mb-6 text-foreground">Core Expertise</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Frontend Development</span>
                    <span className="text-sm text-primary">95%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="bg-gradient-hero h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Backend Development</span>
                    <span className="text-sm text-primary">85%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="bg-gradient-hero h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">API Integration</span>
                    <span className="text-sm text-primary">90%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="bg-gradient-hero h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Problem Solving</span>
                    <span className="text-sm text-primary">92%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="bg-gradient-hero h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="bg-gradient-card p-6 rounded-xl border border-border/50 text-center card-hover group"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <highlight.icon className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">{highlight.title}</h4>
                <p className="text-sm text-muted-foreground">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;