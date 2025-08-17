import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Rocket, Coffee, BookOpen, MapPin, Clock, Mail } from "lucide-react";

const Careers = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const benefits = [
    {
      icon: <Rocket className="h-5 w-5" />,
      title: "Growth Opportunities",
      description: "Learn cutting-edge technologies and grow your career"
    },
    {
      icon: <Coffee className="h-5 w-5" />,
      title: "Flexible Environment",
      description: "Work-life balance with remote and hybrid options"
    },
    {
      icon: <BookOpen className="h-5 w-5" />,
      title: "Learning & Development",
      description: "Continuous learning with mentorship and training"
    },
    {
      icon: <Users className="h-5 w-5" />,
      title: "Collaborative Team",
      description: "Work with passionate developers and designers"
    }
  ];

  const positions = [
    {
      title: "Frontend Developer Intern",
      type: "Internship",
      location: "Remote/Hybrid",
      duration: "3-6 months",
      description: "Join our team to build beautiful, responsive web applications using React, TypeScript, and modern design systems.",
      requirements: [
        "Basic knowledge of HTML, CSS, JavaScript",
        "Familiarity with React or similar frameworks",
        "Understanding of responsive design",
        "Eagerness to learn and grow"
      ],
      skills: ["React", "TypeScript", "Tailwind CSS", "Git"]
    },
    {
      title: "Mobile App Developer Intern",
      type: "Internship",
      location: "Remote/Hybrid",
      duration: "3-6 months",
      description: "Help us create amazing mobile experiences using React Native and Flutter for both iOS and Android platforms.",
      requirements: [
        "Understanding of mobile development concepts",
        "Knowledge of React Native or Flutter",
        "Basic understanding of mobile UI/UX",
        "Strong problem-solving skills"
      ],
      skills: ["React Native", "Flutter", "Mobile UI", "API Integration"]
    },
    {
      title: "Template Builder Intern",
      type: "Internship",
      location: "Remote/Hybrid",
      duration: "3-6 months",
      description: "Create reusable website and app templates that help businesses launch quickly with professional designs.",
      requirements: [
        "Eye for design and attention to detail",
        "Knowledge of modern web technologies",
        "Understanding of component-based architecture",
        "Creative mindset with technical skills"
      ],
      skills: ["React", "Design Systems", "UI/UX", "Template Architecture"]
    }
  ];

  return (
    <section id="careers" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Join Our <span className="text-gradient">Team</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            We're always looking for passionate developers and designers to join our growing team. 
            Start your career journey with us!
          </p>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <Card key={index} className="gradient-card shadow-card hover:shadow-glow transition-smooth border-0 text-center p-6 group">
              <CardContent className="p-0">
                <div className="gradient-primary p-3 rounded-xl w-fit mx-auto mb-4 shadow-glow group-hover:scale-110 transition-smooth">
                  <div className="text-white">
                    {benefit.icon}
                  </div>
                </div>
                <h4 className="font-bold text-foreground mb-2">{benefit.title}</h4>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Open Positions */}
        <div className="space-y-8">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
            Open Positions
          </h3>
          
          <div className="grid gap-6">
            {positions.map((position, index) => (
              <Card key={index} className="gradient-card shadow-card hover:shadow-glow transition-smooth border-0">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl md:text-2xl font-bold text-foreground">
                        {position.title}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground text-base mt-2">
                        {position.description}
                      </CardDescription>
                    </div>
                    <div className="flex flex-col md:items-end gap-2">
                      <Badge className="w-fit bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20">
                        {position.type}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  {/* Position Details */}
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {position.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {position.duration}
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <h5 className="font-semibold text-foreground mb-2">Key Technologies:</h5>
                    <div className="flex flex-wrap gap-2">
                      {position.skills.map((skill, idx) => (
                        <Badge
                          key={idx}
                          variant="outline"
                          className="border-brand-primary/20 text-brand-primary hover:bg-brand-primary/10"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Requirements */}
                  <div>
                    <h5 className="font-semibold text-foreground mb-2">Requirements:</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {position.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-brand-primary mt-1">•</span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    onClick={scrollToContact}
                    className="gradient-primary shadow-brand hover:shadow-glow transition-smooth w-full md:w-auto"
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Apply Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="gradient-card shadow-card p-8 rounded-2xl">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Don't see the right fit?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              We're always interested in connecting with talented individuals. Send us your resume 
              and let us know how you'd like to contribute to IntraSphere!
            </p>
            <Button
              onClick={scrollToContact}
              size="lg"
              className="gradient-primary shadow-brand hover:shadow-glow transition-smooth"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;