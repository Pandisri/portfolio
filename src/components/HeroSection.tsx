import { ArrowDown, Mail, Phone, Linkedin, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
// import heroBackground from "@/assets/hero-background.jpg";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      {/* <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      ></div> */}
      
      {/* Dark Overlay for Better Text Readability */}
      <div className="absolute inset-0 bg-background/80"></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center animate-fade-in-up">
          {/* Name and Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white drop-shadow-2xl">
            <span className="text-gradient bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              PANDIADURAI D
            </span>
          </h1>
          <p className="text-xl md:text-2xl font-medium mb-6 text-white/90 drop-shadow-lg">
            Full-Stack Software Developer
          </p>
          
          {/* Experience Badge */}
          <div className="inline-flex items-center bg-black/40 backdrop-blur-md px-6 py-3 rounded-full mb-8 border border-white/20">
            <span className="text-primary font-semibold text-white">3+ Years Experience</span>
            <span className="ml-2 text-white/80">• Angular • React • .NET Core</span>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 mb-10 text-sm md:text-base">
            <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <Phone className="w-4 h-4" />
              <span>+91-8056448633</span>
            </div>
            <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <Mail className="w-4 h-4" />
              <span>20mca13pandiadurai@gmail.com</span>
            </div>
            <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <MapPin className="w-4 h-4" />
              <span>Chennai, Tamil Nadu</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              variant="hero" 
              size="lg" 
              onClick={() => scrollToSection('projects')}
              className="group"
            >
              View My Work
              <ArrowDown className="ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="border-white/30 hover:border-white text-white hover:text-primary hover:bg-white/10 backdrop-blur-sm"
            >
              <Linkedin className="mr-2 w-4 h-4" />
              Connect with Me
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-float">
            <ArrowDown 
              className="w-6 h-6 text-white/60 cursor-pointer hover:text-white transition-colors mx-auto drop-shadow-lg"
              onClick={() => scrollToSection('about')}
            />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-pulse-soft"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/20 rounded-full blur-xl animate-pulse-soft delay-1000"></div>
    </section>
  );
};

export default HeroSection;