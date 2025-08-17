import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. We'll get back to you within 24 hours.",
      });
      
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5" />,
      title: "Email",
      detail: "intrasphere1@outlook.com",
      action: "mailto:intrasphere1@outlook.com"
    },
    {
      icon: <Phone className="h-5 w-5" />,
      title: "Phone",
      detail: "+91 9490964015",
      action: "tel:+919490964015"
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      title: "Location",
      detail: "Remote & On-site Available",
      action: null
    },
    {
      icon: <MessageCircle className="h-5 w-5" />,
      title: "Response Time",
      detail: "Within 24 hours",
      action: null
    }
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to start your project? Have questions about our services? 
            We'd love to hear from you. Let's build something amazing together!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                Let's Start a Conversation
              </h3>
              <p className="text-muted-foreground mb-8">
                Whether you're a startup looking to build your first app or an established 
                business ready to modernize your digital presence, we're here to help turn 
                your vision into reality.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="gradient-card shadow-card hover:shadow-glow transition-smooth border-0 p-4">
                  <CardContent className="p-0">
                    <div className="flex items-start gap-3">
                      <div className="gradient-primary p-2 rounded-lg shadow-glow flex-shrink-0">
                        <div className="text-white">
                          {info.icon}
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold text-foreground text-sm">{info.title}</h4>
                        {info.action ? (
                          <a
                            href={info.action}
                            className="text-brand-primary hover:text-brand-secondary transition-smooth text-sm break-all"
                          >
                            {info.detail}
                          </a>
                        ) : (
                          <p className="text-muted-foreground text-sm">{info.detail}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Contact Options */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Quick Contact</h4>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  className="gradient-primary shadow-brand hover:shadow-glow transition-smooth flex-1"
                >
                  <a href="mailto:intrasphere1@outlook.com">
                    <Mail className="mr-2 h-4 w-4" />
                    Send Email
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-brand-primary/20 hover:border-brand-primary hover:bg-brand-primary/10 transition-smooth flex-1"
                >
                  <a href="tel:+919490964015">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Us
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="gradient-card shadow-card border-0">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl font-bold text-foreground">
                Send us a Message
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Fill out the form below and we'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      required
                      className="bg-background/50 border-brand-primary/20 focus:border-brand-primary transition-smooth"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      required
                      className="bg-background/50 border-brand-primary/20 focus:border-brand-primary transition-smooth"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-foreground">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What can we help you with?"
                    required
                    className="bg-background/50 border-brand-primary/20 focus:border-brand-primary transition-smooth"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your project or ask any questions..."
                    rows={5}
                    required
                    className="bg-background/50 border-brand-primary/20 focus:border-brand-primary transition-smooth resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gradient-primary shadow-brand hover:shadow-glow transition-smooth"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;