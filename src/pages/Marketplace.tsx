import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, MapPin, Calendar, Leaf, ShoppingCart } from "lucide-react";
import { mockCredits } from "@/data/mockData";
import { useState } from "react";

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("price");
  const [filterLocation, setFilterLocation] = useState("all");
  
  const availableCredits = mockCredits.filter(credit => credit.status === 'available');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-success/10 text-success border-success/20';
      case 'sold': return 'bg-tech-blue/10 text-tech-blue border-tech-blue/20';
      case 'pending': return 'bg-warning/10 text-warning border-warning/20';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <DashboardLayout userRole="buyer">
      <div className="space-y-8 animate-fadeIn">
        {/* Header */}
        <div className="relative overflow-hidden gradient-glass rounded-2xl p-8 shadow-floating">
          <div className="absolute top-0 right-0 w-32 h-32 gradient-primary rounded-full opacity-20 transform translate-x-16 -translate-y-16 animate-float"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-neon-purple/20 rounded-full transform -translate-x-8 translate-y-8 animate-pulse-slow"></div>
          
          <div className="relative">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-electric-cyan to-neon-purple bg-clip-text text-transparent mb-3">
              🌟 Credit Marketplace
            </h1>
            <p className="text-lg text-muted-foreground">Discover and purchase verified green hydrogen credits from trusted producers worldwide with AI-powered matching.</p>
          </div>
        </div>

        {/* Search and Filters */}
        <Card className="gradient-glass shadow-card border-0 overflow-hidden animate-slideUp">
          <div className="absolute top-0 left-0 w-full h-1 gradient-primary"></div>
          <CardHeader className="bg-gradient-to-r from-primary/5 to-electric-cyan/5">
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Search className="h-5 w-5 text-primary" />
              </div>
              Smart Credit Discovery
            </CardTitle>
            <CardDescription>AI-powered search and filtering for optimal credit matching</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2 relative group">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  placeholder="Search credits by title, producer, or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 border-border/50 focus:border-primary/50 transition-all duration-300 hover:shadow-sm"
                />
              </div>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="border-border/50 hover:border-primary/50 transition-all duration-300">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price">Price (Low to High)</SelectItem>
                  <SelectItem value="price-desc">Price (High to Low)</SelectItem>
                  <SelectItem value="amount">Amount</SelectItem>
                  <SelectItem value="date">Production Date</SelectItem>
                  <SelectItem value="carbon">Carbon Offset</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterLocation} onValueChange={setFilterLocation}>
                <SelectTrigger className="border-border/50 hover:border-primary/50 transition-all duration-300">
                  <SelectValue placeholder="Filter by location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="california">California, USA</SelectItem>
                  <SelectItem value="nevada">Nevada, USA</SelectItem>
                  <SelectItem value="oregon">Oregon, USA</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Credits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {availableCredits.map((credit, index) => (
            <Card 
              key={credit.id} 
              className="group gradient-glass shadow-floating border-0 hover:shadow-glow transition-all duration-500 hover:scale-105 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute top-0 left-0 w-full h-1 gradient-primary group-hover:h-2 transition-all duration-300"></div>
              
              <CardHeader className="relative">
                <div className="absolute top-2 right-2">
                  <Badge className={`font-medium border ${getStatusColor(credit.status)} group-hover:scale-110 transition-transform`}>
                    {credit.status}
                  </Badge>
                </div>
                
                <CardTitle className="text-lg group-hover:text-primary transition-colors pr-20">
                  {credit.title}
                </CardTitle>
                <CardDescription className="flex items-center mt-2">
                  <MapPin className="h-3 w-3 mr-1 text-primary" />
                  {credit.location}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {credit.description}
                </p>

                <div className="space-y-3 p-4 bg-gradient-to-r from-primary/5 to-electric-cyan/5 rounded-xl">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Amount:</span>
                    <span className="font-bold text-electric-cyan">{credit.amount.toLocaleString()} credits</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price per Credit:</span>
                    <span className="font-bold text-neon-purple">${credit.pricePerCredit}</span>
                  </div>
                  <div className="flex justify-between text-sm border-t border-border/50 pt-3">
                    <span className="text-muted-foreground">Total Value:</span>
                    <span className="font-bold text-lg bg-gradient-to-r from-primary to-electric-cyan bg-clip-text text-transparent">
                      ${credit.totalValue.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center text-sm bg-success/10 p-2 rounded-lg">
                    <Leaf className="h-3 w-3 mr-2 text-success" />
                    <span className="text-muted-foreground">Carbon Offset:</span>
                    <span className="ml-auto font-bold text-success">{credit.sustainability.carbonOffset}kg CO₂</span>
                  </div>
                  <div className="flex items-center text-sm bg-tech-blue/10 p-2 rounded-lg">
                    <Calendar className="h-3 w-3 mr-2 text-tech-blue" />
                    <span className="text-muted-foreground">Produced:</span>
                    <span className="ml-auto font-bold text-tech-blue">{formatDate(credit.productionDate)}</span>
                  </div>
                </div>

                <div className="p-3 bg-muted/30 rounded-xl">
                  <div className="text-xs text-muted-foreground mb-2 font-medium">Producer</div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-sm">{credit.producer}</div>
                      <div className="text-xs text-muted-foreground">{credit.producerOrg}</div>
                    </div>
                    <div className="text-xs text-muted-foreground bg-primary/10 px-2 py-1 rounded-full">
                      Certified by {credit.certifier}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 hover:bg-primary/5 hover:border-primary/50">
                    View Details
                  </Button>
                  <Button size="sm" className="flex-1 gradient-primary hover:scale-105 transition-all duration-300 shadow-button">
                    <ShoppingCart className="h-3 w-3 mr-1" />
                    Purchase
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center animate-fadeIn">
          <Button 
            size="lg" 
            className="gradient-primary hover:scale-105 transition-all duration-300 shadow-button px-8 py-3 text-lg font-semibold"
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            Load More Premium Credits
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Marketplace;