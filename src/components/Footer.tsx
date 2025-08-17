import { Code2, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="gradient-primary p-2 rounded-xl shadow-glow">
                <Code2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient">
                IntraSphere
              </span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              Transforming digital visions into reality through innovative app 
              and web development solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <button
                onClick={() => scrollToSection("home")}
                className="text-muted-foreground hover:text-brand-primary transition-smooth text-left"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-muted-foreground hover:text-brand-primary transition-smooth text-left"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-muted-foreground hover:text-brand-primary transition-smooth text-left"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("careers")}
                className="text-muted-foreground hover:text-brand-primary transition-smooth text-left"
              >
                Careers
              </button>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Services</h3>
            <nav className="flex flex-col space-y-2 text-muted-foreground">
              <span>Mobile App Development</span>
              <span>Web Development</span>
              <span>UI/UX Design</span>
              <span>Custom Solutions</span>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <div className="space-y-3">
              <a
                href="mailto:intrasphere1@outlook.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-brand-primary transition-smooth"
              >
                <Mail className="h-4 w-4" />
                intrasphere1@outlook.com
              </a>
              <a
                href="tel:+919490964015"
                className="flex items-center gap-2 text-muted-foreground hover:text-brand-primary transition-smooth"
              >
                <Phone className="h-4 w-4" />
                +91 9490964015
              </a>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                Remote & On-site
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              © {currentYear} IntraSphere. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <button className="hover:text-brand-primary transition-smooth">
                Privacy Policy
              </button>
              <button className="hover:text-brand-primary transition-smooth">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;