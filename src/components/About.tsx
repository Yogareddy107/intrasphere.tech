import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Users, Award, Lightbulb } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Target className="h-6 w-6" />,
      title: "Mission-Driven",
      description: "We're committed to transforming digital experiences through innovative solutions"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Client-Focused",
      description: "Your success is our priority. We build lasting partnerships with every project"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Quality First",
      description: "We deliver excellence in every line of code and every pixel of design"
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Innovation",
      description: "We stay ahead of technology trends to bring you cutting-edge solutions"
    }
  ];

  const technologies = [
    "React", "React Native", "TypeScript", "Next.js", "Node.js",
    "Flutter", "Python", "PostgreSQL", "MongoDB", "AWS",
    "Docker", "Git", "Figma", "Tailwind CSS"
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            About <span className="text-gradient">IntraSphere</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            We're a passionate startup dedicated to creating exceptional digital experiences 
            that help businesses grow and succeed in the digital age.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Story */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">Our Story</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded with a vision to bridge the gap between innovative technology and 
                business success, IntraSphere emerged from a simple belief: every business 
                deserves access to world-class digital solutions.
              </p>
              <p>
                Starting as a college initiative, we've grown into a dynamic startup that 
                combines fresh perspectives with proven expertise. Our team of dedicated 
                developers and designers work tirelessly to turn your digital dreams into reality.
              </p>
              <p>
                Today, we're proud to serve clients ranging from startups to established 
                businesses, helping them navigate the digital landscape with confidence.
              </p>
            </div>
          </div>

          {/* Technologies */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">Our Tech Stack</h3>
            <p className="text-muted-foreground">
              We work with modern, industry-leading technologies to ensure your projects 
              are built for performance, scalability, and future growth.
            </p>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20 px-3 py-1 text-sm font-medium"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
            Our Values
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="gradient-card shadow-card hover:shadow-glow transition-smooth border-0 text-center p-6 group">
                <CardContent className="p-0">
                  <div className="gradient-primary p-3 rounded-xl w-fit mx-auto mb-4 shadow-glow group-hover:scale-110 transition-smooth">
                    <div className="text-white">
                      {value.icon}
                    </div>
                  </div>
                  <h4 className="font-bold text-foreground mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;