import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Smartphone, Globe, Code, Palette, Database, Rocket } from "lucide-react";
import appDevIcon from "@/assets/app-dev-icon.jpg";
import webDevIcon from "@/assets/web-dev-icon.jpg";

const Services = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const services = [
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences",
      image: appDevIcon,
      features: ["React Native", "Flutter", "iOS & Android", "UI/UX Design"],
      color: "brand-primary"
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Web Development", 
      description: "Modern, responsive websites and web applications built with cutting-edge technologies",
      image: webDevIcon,
      features: ["React/Next.js", "TypeScript", "Responsive Design", "SEO Optimized"],
      color: "brand-secondary"
    }
  ];

  const additionalServices = [
    {
      icon: <Code className="h-6 w-6" />,
      title: "Custom Development",
      description: "Tailored solutions for unique business requirements"
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: "UI/UX Design",
      description: "Beautiful, intuitive designs that users love"
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Backend Solutions",
      description: "Scalable server architecture and database design"
    },
    {
      icon: <Rocket className="h-6 w-6" />,
      title: "Deployment & Support",
      description: "Launch and maintain your applications with confidence"
    }
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            We specialize in creating digital solutions that help businesses thrive in the modern world
          </p>
        </div>

        {/* Main Services */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="gradient-card shadow-card hover:shadow-glow transition-smooth border-0 overflow-hidden group">
              <div className="relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className={`absolute top-4 left-4 bg-brand-${service.color} p-3 rounded-xl text-white shadow-glow`}>
                  {service.icon}
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl md:text-2xl font-bold text-foreground">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-full text-sm font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                <Button
                  onClick={scrollToContact}
                  className="w-full gradient-primary shadow-brand hover:shadow-glow transition-smooth"
                >
                  Get Quote
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {additionalServices.map((service, index) => (
            <Card key={index} className="gradient-card shadow-card hover:shadow-glow transition-smooth border-0 text-center p-6 group">
              <div className="gradient-primary p-3 rounded-xl w-fit mx-auto mb-4 shadow-glow group-hover:scale-110 transition-smooth">
                <div className="text-white">
                  {service.icon}
                </div>
              </div>
              <h3 className="font-bold text-foreground mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;