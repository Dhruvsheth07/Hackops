import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, ExternalLink, Download, TrendingUp, Activity } from "lucide-react";
import { mockTransactions } from "@/data/mockData";
import { useState } from "react";

const Transactions = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-success/10 text-success border-success/20';
      case 'pending': return 'bg-warning/10 text-warning border-warning/20';
      case 'failed': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'mint': return 'bg-tech-blue/10 text-tech-blue border-tech-blue/20';
      case 'purchase': return 'bg-energy-green/10 text-energy-green border-energy-green/20';
      case 'transfer': return 'bg-primary/10 text-primary border-primary/20';
      case 'retire': return 'bg-accent/10 text-accent border-accent/20';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatBlockHash = (hash: string) => {
    return `${hash.slice(0, 6)}...${hash.slice(-4)}`;
  };

  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesSearch = transaction.creditTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.to.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || transaction.type === filterType;
    const matchesStatus = filterStatus === "all" || transaction.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <DashboardLayout userRole="buyer">
      <div className="space-y-8 animate-fadeIn">
        {/* Header */}
        <div className="relative overflow-hidden gradient-card rounded-2xl p-8 shadow-floating">
          <div className="absolute top-0 right-0 w-32 h-32 gradient-primary rounded-full opacity-10 transform translate-x-16 -translate-y-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/10 rounded-full transform -translate-x-8 translate-y-8"></div>
          
          <div className="relative flex items-center justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="gradient-primary p-3 rounded-xl">
                  <Activity className="h-6 w-6 text-primary-foreground" />
                </div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Transaction History
                </h1>
              </div>
              <p className="text-muted-foreground text-lg">
                Track all your green hydrogen credit transactions on the blockchain.
              </p>
              
              <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-energy-green animate-pulse"></div>
                  <span className="text-sm font-medium">{filteredTransactions.length} Transactions</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-success" />
                  <span className="text-sm text-success font-medium">Live Updates</span>
                </div>
              </div>
            </div>
            
            <Button className="gradient-primary hover:scale-105 transition-all duration-300 shadow-button">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="gradient-card shadow-card border-0 overflow-hidden animate-slideUp">
          <div className="absolute top-0 left-0 w-full h-1 gradient-primary"></div>
          <CardHeader className="pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Filter className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">Smart Filters</CardTitle>
                <CardDescription>Search and filter your transaction history with advanced options</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2 relative group">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  placeholder="Search by credit title, sender, or recipient..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 border-border/50 focus:border-primary/50 transition-all duration-300 hover:shadow-sm"
                />
              </div>
              
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="border-border/50 hover:border-primary/50 transition-all duration-300">
                  <SelectValue placeholder="Transaction type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="mint">Mint</SelectItem>
                  <SelectItem value="purchase">Purchase</SelectItem>
                  <SelectItem value="transfer">Transfer</SelectItem>
                  <SelectItem value="retire">Retire</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="border-border/50 hover:border-primary/50 transition-all duration-300">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Transaction Cards */}
        <Card className="gradient-card shadow-floating border-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 gradient-hero"></div>
          <CardHeader className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-energy-green animate-pulse"></div>
                  Transaction Stream
                </CardTitle>
                <CardDescription className="text-base mt-1">
                  Real-time view of {filteredTransactions.length} of {mockTransactions.length} blockchain transactions
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1 bg-energy-green/10 text-energy-green rounded-full text-sm font-medium">
                  Live
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1">
              {filteredTransactions.map((transaction, index) => (
                <div 
                  key={transaction.id} 
                  className="group relative border-b border-border/30 last:border-b-0 p-6 hover:bg-primary/2 transition-all duration-300 hover:shadow-sm"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Animated side indicator */}
                  <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-primary via-accent to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 ml-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3 flex-wrap">
                        <Badge className={`${getTypeColor(transaction.type)} capitalize font-medium px-3 py-1 border transition-all duration-300 hover:scale-105`}>
                          {transaction.type}
                        </Badge>
                        <Badge className={`${getStatusColor(transaction.status)} font-medium px-3 py-1 border transition-all duration-300`}>
                          {transaction.status}
                        </Badge>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/30 px-3 py-1 rounded-full">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                          {formatDate(transaction.timestamp)}
                        </div>
                      </div>
                      
                      <h3 className="font-bold text-xl group-hover:text-primary transition-colors duration-300">
                        {transaction.creditTitle}
                      </h3>
                      
                      <div className="flex items-center gap-3 text-sm">
                        <div className="flex items-center gap-2 bg-muted/40 px-3 py-1.5 rounded-lg">
                          <span className="text-muted-foreground">From:</span>
                          <span className="font-semibold text-foreground">{transaction.from}</span>
                        </div>
                        <div className="text-primary">→</div>
                        <div className="flex items-center gap-2 bg-muted/40 px-3 py-1.5 rounded-lg">
                          <span className="text-muted-foreground">To:</span>
                          <span className="font-semibold text-foreground">{transaction.to}</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">Amount:</span>
                          <span className="font-bold text-energy-green">{transaction.amount.toLocaleString()} credits</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">Price:</span>
                          <span className="font-bold text-tech-blue">${transaction.pricePerCredit}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end space-y-4 lg:w-64">
                      <div className="text-right">
                        <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                          ${transaction.totalValue.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground font-medium">
                          Total Value
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="border-primary/20 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
                        >
                          <ExternalLink className="h-3 w-3 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                          {formatBlockHash(transaction.blockHash)}
                        </Button>
                        
                        <div className="text-xs text-muted-foreground bg-muted/30 px-2 py-1 rounded text-center">
                          Gas: {transaction.gasUsed.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {filteredTransactions.length === 0 && (
              <div className="text-center py-16">
                <div className="mx-auto w-24 h-24 gradient-primary rounded-full flex items-center justify-center mb-4 opacity-20">
                  <Search className="h-12 w-12 text-primary-foreground" />
                </div>
                <p className="text-muted-foreground text-lg">No transactions found matching your criteria.</p>
                <p className="text-muted-foreground text-sm mt-2">Try adjusting your filters or search terms.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Load More */}
        {filteredTransactions.length > 0 && (
          <div className="text-center animate-fadeIn">
            <Button 
              size="lg" 
              className="gradient-primary hover:scale-105 transition-all duration-300 shadow-button px-8 py-3 text-lg font-semibold"
            >
              <TrendingUp className="h-5 w-5 mr-2" />
              Load More Transactions
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Transactions;