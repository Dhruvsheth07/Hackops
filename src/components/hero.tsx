import { ArrowRight, Shield, Zap, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { HeroButton } from "@/components/ui/hero-button";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center animate-fadeIn">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            The Future of{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Green Hydrogen
            </span>{" "}
            Trading
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Secure, transparent, and verifiable green hydrogen credit trading on the blockchain. 
            Join the renewable energy revolution with trusted certification and seamless transactions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/register">
              <HeroButton variant="energy" size="lg" className="w-full sm:w-auto">
                Start Trading
                <ArrowRight className="ml-2 h-5 w-5" />
              </HeroButton>
            </Link>
            <Link to="/marketplace">
              <HeroButton variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Marketplace
              </HeroButton>
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 animate-slideUp">
            <div className="text-center p-6 rounded-xl gradient-card shadow-card">
              <div className="gradient-primary p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Shield className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Blockchain Security</h3>
              <p className="text-muted-foreground">
                Immutable records and smart contracts ensure complete transparency and trust in every transaction.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl gradient-card shadow-card">
              <div className="gradient-primary p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Zap className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Instant Settlement</h3>
              <p className="text-muted-foreground">
                Fast, automated transactions with real-time settlement and minimal fees through smart contracts.
              </p>
            </div>

            <div className="text-center p-6 rounded-xl gradient-card shadow-card">
              <div className="gradient-primary p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Globe className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Global Marketplace</h3>
              <p className="text-muted-foreground">
                Connect with producers, buyers, and certifiers worldwide in a unified trading ecosystem.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;