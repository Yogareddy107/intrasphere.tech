import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 rounded-full gradient-card border border-brand-primary/20 mb-6">
                <Sparkles className="h-4 w-4 text-brand-primary mr-2" />
                <span className="text-sm font-medium text-muted-foreground">
                  We build smart Apps & Websites
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Transform Your{" "}
                <span className="text-gradient">Digital Vision</span>{" "}
                Into Reality
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                IntraSphere specializes in creating stunning mobile applications and 
                modern websites that drive growth and engage users. Let's build something amazing together.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                className="gradient-primary shadow-brand hover:shadow-glow transition-smooth text-lg px-8 py-6 group"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-smooth" />
              </Button>
              
              <Button
                onClick={() => scrollToSection("services")}
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 border-brand-primary/20 hover:border-brand-primary hover:bg-brand-primary/10 transition-smooth"
              >
                View Services
              </Button>
            </div>

            {/* Stats */}
            <div className="flex justify-center lg:justify-start gap-8 pt-8">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-gradient">5+</div>
                <div className="text-sm text-muted-foreground">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-gradient">100%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-gradient">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative animate-float">
              <img
                src={heroImage}
                alt="IntraSphere - App and Web Development"
                className="w-full h-auto rounded-2xl shadow-card"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-20"></div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 gradient-primary p-4 rounded-xl shadow-glow animate-pulse-glow">
              <span className="text-white font-bold">React</span>
            </div>
            
            <div className="absolute -bottom-4 -left-4 gradient-secondary p-4 rounded-xl shadow-glow animate-pulse-glow" style={{animationDelay: "1s"}}>
              <span className="text-white font-bold">TypeScript</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;