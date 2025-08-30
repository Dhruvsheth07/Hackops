import Navbar from "@/components/Navbar";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    subject: "",
    message: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // Show success message or redirect
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      details: "contact@greenh2ledger.com",
      description: "Send us an email anytime"
    },
    {
      icon: Phone,
      title: "Phone",
      details: "+1 (555) 123-4567",
      description: "Mon-Fri from 8am to 6pm PST"
    },
    {
      icon: MapPin,
      title: "Office",
      details: "123 Clean Energy Blvd, San Francisco, CA 94105",
      description: "Visit our headquarters"
    },
    {
      icon: Clock,
      title: "Support Hours",
      details: "24/7 Platform Support",
      description: "Our platform never sleeps"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fadeIn">
        {/* Header */}
        <section className="text-center mb-16 animate-slideUp">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-electric-cyan to-neon-purple bg-clip-text text-transparent">
            Get in Touch 💬
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to join the green hydrogen revolution? We're here to help you get started 
            with our cutting-edge trading platform.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <Card className="gradient-glass shadow-floating border-0 animate-slideInLeft">
              <div className="absolute top-0 left-0 w-full h-1 gradient-primary"></div>
              <CardHeader className="bg-gradient-to-r from-primary/5 to-electric-cyan/5">
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  Contact Information
                </CardTitle>
                <CardDescription>
                  Reach out through any of these premium channels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-start space-x-4 p-3 hover:bg-primary/5 rounded-xl transition-colors">
                      <div className="gradient-primary p-3 rounded-xl shadow-glow">
                        <Icon className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">{item.title}</h3>
                        <p className="text-sm font-semibold bg-gradient-to-r from-primary to-electric-cyan bg-clip-text text-transparent">{item.details}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* FAQ Quick Links */}
            <Card className="gradient-glass shadow-floating border-0 mt-6">
              <CardHeader>
                <CardTitle className="text-primary">Quick Help 🚀</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <h4 className="font-semibold">Common Questions:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">• How to get started as a producer?</li>
                    <li className="flex items-center gap-2">• What are the certification requirements?</li>
                    <li className="flex items-center gap-2">• How does the trading process work?</li>
                    <li className="flex items-center gap-2">• What are the platform fees?</li>
                  </ul>
                </div>
                <Button className="w-full gradient-primary hover:scale-105 transition-all duration-300 shadow-button">
                  View FAQ
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 animate-slideInRight">
            <Card className="gradient-glass shadow-floating border-0">
              <CardHeader>
                <CardTitle>Send us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="company">Company/Organization</Label>
                      <Input
                        id="company"
                        type="text"
                        placeholder="Enter your company name"
                        value={formData.company}
                        onChange={(e) => handleInputChange("company", e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="role">Role/Interest</Label>
                      <Select onValueChange={(value) => handleInputChange("role", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="producer">Green H2 Producer</SelectItem>
                          <SelectItem value="buyer">Corporate Buyer</SelectItem>
                          <SelectItem value="certifier">Certification Body</SelectItem>
                          <SelectItem value="auditor">Auditor</SelectItem>
                          <SelectItem value="investor">Investor</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Select onValueChange={(value) => handleInputChange("subject", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="What can we help you with?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="getting-started">Getting Started</SelectItem>
                        <SelectItem value="technical-support">Technical Support</SelectItem>
                        <SelectItem value="partnership">Partnership Inquiry</SelectItem>
                        <SelectItem value="certification">Certification Process</SelectItem>
                        <SelectItem value="pricing">Pricing Information</SelectItem>
                        <SelectItem value="demo">Request Demo</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more about your inquiry..."
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      rows={6}
                      required
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button type="submit" className="flex-1 gradient-primary">
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                    <Button type="button" variant="outline" className="flex-1">
                      Schedule a Call
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Enterprise Contact */}
            <Card className="shadow-card mt-6 gradient-card">
              <CardContent className="p-6">
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-2">Enterprise Solutions</h3>
                  <p className="text-muted-foreground mb-4">
                    Looking for a custom solution or have high-volume trading needs?
                  </p>
                  <Button size="lg" variant="outline">
                    Contact Enterprise Sales
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Office Locations */}
        <section className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Our Global Presence
            </h2>
            <p className="text-muted-foreground">
              Supporting the green hydrogen market worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center shadow-card">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">San Francisco</h3>
                <p className="text-muted-foreground text-sm mb-2">Headquarters</p>
                <p className="text-sm text-muted-foreground">
                  123 Clean Energy Blvd<br />
                  San Francisco, CA 94105<br />
                  United States
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center shadow-card">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">London</h3>
                <p className="text-muted-foreground text-sm mb-2">European Operations</p>
                <p className="text-sm text-muted-foreground">
                  45 Green Park Lane<br />
                  London W1K 7AB<br />
                  United Kingdom
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center shadow-card">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Singapore</h3>
                <p className="text-muted-foreground text-sm mb-2">Asia-Pacific Hub</p>
                <p className="text-sm text-muted-foreground">
                  88 Sustainability Drive<br />
                  Singapore 018956<br />
                  Singapore
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Contact;