import Navbar from "@/components/Navbar";
import { Leaf, Shield, Zap, Globe, Users, Award, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      icon: Shield,
      title: "Blockchain Security",
      description: "Immutable records and smart contracts ensure complete transparency and trust in every transaction."
    },
    {
      icon: Zap,
      title: "Instant Settlement",
      description: "Fast, automated transactions with real-time settlement and minimal fees through smart contracts."
    },
    {
      icon: Globe,
      title: "Global Marketplace",
      description: "Connect with producers, buyers, and certifiers worldwide in a unified trading ecosystem."
    },
    {
      icon: Users,
      title: "Multi-Role Platform",
      description: "Purpose-built for producers, certifiers, buyers, auditors, and administrators."
    },
    {
      icon: Award,
      title: "Verified Credits",
      description: "All credits are certified by accredited organizations ensuring quality and authenticity."
    },
    {
      icon: Leaf,
      title: "Sustainability Focus",
      description: "Track environmental impact including carbon offset, renewable energy usage, and efficiency metrics."
    }
  ];

  const stats = [
    { label: "Active Users", value: "500+" },
    { label: "Credits Traded", value: "$2.5M+" },
    { label: "CO₂ Offset", value: "10,000kg" },
    { label: "Countries", value: "25+" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fadeIn">
        {/* Hero Section */}
        <section className="text-center mb-20 animate-slideUp">
          <div className="gradient-primary p-6 rounded-full w-24 h-24 mx-auto mb-8 flex items-center justify-center shadow-glow animate-float">
            <Leaf className="h-12 w-12 text-primary-foreground" />
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-electric-cyan to-neon-purple bg-clip-text text-transparent">
            About GreenH2 Ledger
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're revolutionizing the green hydrogen market through advanced blockchain technology, 
            creating a transparent, secure, and ultra-efficient platform for trading verified green hydrogen credits.
          </p>
        </section>

        {/* Mission Statement */}
        <section className="mb-20 animate-slideInLeft">
          <Card className="gradient-glass shadow-floating border-0 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 gradient-primary"></div>
            <CardContent className="p-12 text-center bg-gradient-to-r from-primary/5 to-neon-purple/5">
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-electric-cyan bg-clip-text text-transparent">
                Our Mission 🎯
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                To accelerate the global transition to clean energy by providing a trusted, transparent, 
                and ultra-efficient marketplace for green hydrogen credits. We believe that blockchain technology 
                can unlock the full potential of the hydrogen economy while ensuring environmental integrity 
                and fostering innovation in sustainable energy solutions.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Stats */}
        <section className="mb-20 animate-slideInRight">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card 
                key={index} 
                className="text-center gradient-glass shadow-floating border-0 hover:shadow-glow transition-all duration-500 hover:scale-105 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-electric-cyan bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Features Grid */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why Choose GreenH2 Ledger?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our platform combines cutting-edge blockchain technology with deep industry expertise 
              to deliver the most comprehensive green hydrogen trading solution.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index} 
                  className="text-center gradient-glass shadow-floating border-0 hover:shadow-glow transition-all duration-500 hover:scale-105 group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-8">
                    <div className="gradient-primary p-4 rounded-xl w-20 h-20 mx-auto mb-6 flex items-center justify-center shadow-glow group-hover:scale-110 transition-all duration-300">
                      <Icon className="h-10 w-10 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Technology Section */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Built on Advanced Blockchain Technology
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Smart Contract Security</h4>
                    <p className="text-muted-foreground">
                      Automated execution of trades with built-in compliance and security measures.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Immutable Record Keeping</h4>
                    <p className="text-muted-foreground">
                      Complete transaction history that cannot be altered or tampered with.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Decentralized Verification</h4>
                    <p className="text-muted-foreground">
                      Multiple validators ensure the authenticity of every credit and transaction.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="gradient-card p-8 rounded-xl shadow-card">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">Platform Benefits</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Transaction Speed</span>
                    <span className="font-semibold">&lt; 5 seconds</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Security Level</span>
                    <span className="font-semibold">99.99%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Global Availability</span>
                    <span className="font-semibold">24/7</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Certification Standards</span>
                    <span className="font-semibold">ISO 14064</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Leading the Green Revolution
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our team combines expertise in blockchain technology, renewable energy, 
              and environmental science to drive the future of sustainable energy trading.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center shadow-card">
              <CardContent className="p-6">
                <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary-foreground">AK</span>
                </div>
                <h3 className="text-xl font-semibold mb-1">Alexandra Kim</h3>
                <p className="text-muted-foreground mb-2">CEO & Co-Founder</p>
                <p className="text-sm text-muted-foreground">
                  15+ years in renewable energy and blockchain technology
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center shadow-card">
              <CardContent className="p-6">
                <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary-foreground">MT</span>
                </div>
                <h3 className="text-xl font-semibold mb-1">Dr. Michael Torres</h3>
                <p className="text-muted-foreground mb-2">CTO & Co-Founder</p>
                <p className="text-sm text-muted-foreground">
                  Expert in smart contracts and decentralized systems
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center shadow-card">
              <CardContent className="p-6">
                <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary-foreground">SC</span>
                </div>
                <h3 className="text-xl font-semibold mb-1">Sarah Chen</h3>
                <p className="text-muted-foreground mb-2">Head of Sustainability</p>
                <p className="text-sm text-muted-foreground">
                  Environmental scientist with focus on green hydrogen
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center gradient-card p-12 rounded-xl shadow-floating">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Join the Green Hydrogen Revolution
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Whether you're a producer, buyer, certifier, or auditor, our platform provides 
            the tools you need to participate in the clean energy future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="gradient-primary">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">
                Contact Sales
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;