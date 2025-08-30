import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, DollarSign, Zap, Users, Activity } from "lucide-react";
import { mockDashboardStats, mockCredits, mockTransactions } from "@/data/mockData";
import { useAuth } from "@/contexts/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const stats = mockDashboardStats;
  const recentCredits = mockCredits.slice(0, 3);
  const recentTransactions = mockTransactions.slice(0, 5);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-success/10 text-success border-success/20';
      case 'sold': return 'bg-tech-blue/10 text-tech-blue border-tech-blue/20';
      case 'pending': return 'bg-warning/10 text-warning border-warning/20';
      case 'completed': return 'bg-success/10 text-success border-success/20';
      case 'failed': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <DashboardLayout userRole={user?.role?.toLowerCase() || "user"}>
      <div className="space-y-8 animate-fadeIn">
        {/* Header */}
        <div className="relative overflow-hidden gradient-glass rounded-2xl p-8 shadow-floating">
          <div className="absolute top-0 right-0 w-40 h-40 gradient-primary rounded-full opacity-20 transform translate-x-20 -translate-y-20 animate-float"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-electric-cyan/20 rounded-full transform -translate-x-16 translate-y-16 animate-pulse-slow"></div>
          
          <div className="relative">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-neon-purple to-electric-cyan bg-clip-text text-transparent mb-3">
              Welcome Back, {user?.firstName || 'User'}! 🚀
            </h1>
            <p className="text-lg text-muted-foreground">Here's your dynamic green hydrogen portfolio overview with real-time insights.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slideUp">
          <Card className="gradient-glass shadow-floating border-0 hover:shadow-glow transition-all duration-500 hover:scale-105 group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Credits</CardTitle>
              <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                <Zap className="h-4 w-4 text-primary group-hover:animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold bg-gradient-to-r from-primary to-electric-cyan bg-clip-text text-transparent">
                {stats.totalCredits.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="inline-flex items-center text-success font-medium bg-success/10 px-2 py-1 rounded-full">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +{stats.creditsThisMonth} this month
                </span>
              </p>
            </CardContent>
          </Card>

          <Card className="gradient-glass shadow-floating border-0 hover:shadow-glow transition-all duration-500 hover:scale-105 group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <div className="p-2 bg-neon-purple/10 rounded-xl group-hover:bg-neon-purple/20 transition-colors">
                <DollarSign className="h-4 w-4 text-neon-purple group-hover:animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold bg-gradient-to-r from-neon-purple to-primary bg-clip-text text-transparent">
                ${stats.totalValue.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="inline-flex items-center text-success font-medium bg-success/10 px-2 py-1 rounded-full">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +${stats.valueThisMonth.toLocaleString()} this month
                </span>
              </p>
            </CardContent>
          </Card>

          <Card className="gradient-glass shadow-floating border-0 hover:shadow-glow transition-all duration-500 hover:scale-105 group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Transactions</CardTitle>
              <div className="p-2 bg-electric-cyan/10 rounded-xl group-hover:bg-electric-cyan/20 transition-colors">
                <Activity className="h-4 w-4 text-electric-cyan group-hover:animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold bg-gradient-to-r from-electric-cyan to-tech-blue bg-clip-text text-transparent">
                {stats.totalTransactions}
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="inline-flex items-center text-success font-medium bg-success/10 px-2 py-1 rounded-full">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +{stats.transactionsThisMonth} this month
                </span>
              </p>
            </CardContent>
          </Card>

          <Card className="gradient-glass shadow-floating border-0 hover:shadow-glow transition-all duration-500 hover:scale-105 group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <div className="p-2 bg-energy-green/10 rounded-xl group-hover:bg-energy-green/20 transition-colors">
                <Users className="h-4 w-4 text-energy-green group-hover:animate-pulse" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold bg-gradient-to-r from-energy-green to-forest-green bg-clip-text text-transparent">
                {stats.activeUsers}
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="inline-flex items-center text-success font-medium bg-success/10 px-2 py-1 rounded-full">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +12% from last month
                </span>
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slideInLeft">
          {/* Recent Credits */}
          <Card className="gradient-glass shadow-floating border-0 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 gradient-primary"></div>
            <CardHeader className="bg-gradient-to-r from-primary/5 to-electric-cyan/5">
              <CardTitle className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                Recent Credits
              </CardTitle>
              <CardDescription>Your latest green hydrogen credits with real-time updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentCredits.map((credit, index) => (
                  <div 
                    key={credit.id} 
                    className="group flex items-center justify-between p-4 border border-border/50 rounded-xl hover:bg-primary/5 transition-all duration-300 hover:border-primary/30"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">{credit.title}</h4>
                      <p className="text-xs text-muted-foreground">{credit.location}</p>
                      <p className="text-xs font-medium text-electric-cyan">{credit.amount} credits</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm bg-gradient-to-r from-primary to-neon-purple bg-clip-text text-transparent">
                        ${credit.totalValue.toLocaleString()}
                      </p>
                      <Badge className={`text-xs border font-medium ${getStatusColor(credit.status)}`}>
                        {credit.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4 gradient-primary hover:scale-105 transition-all duration-300 shadow-button">
                View All Credits
              </Button>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card className="gradient-glass shadow-floating border-0 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 gradient-hero"></div>
            <CardHeader className="bg-gradient-to-r from-neon-purple/5 to-primary/5">
              <CardTitle className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-purple animate-pulse"></div>
                Recent Transactions
              </CardTitle>
              <CardDescription>Latest trading activity with live updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentTransactions.map((transaction, index) => (
                  <div 
                    key={transaction.id} 
                    className="group flex items-center justify-between p-4 border border-border/50 rounded-xl hover:bg-neon-purple/5 transition-all duration-300 hover:border-neon-purple/30"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm capitalize group-hover:text-neon-purple transition-colors">{transaction.type}</h4>
                      <p className="text-xs text-muted-foreground">{transaction.creditTitle}</p>
                      <p className="text-xs font-medium text-electric-cyan">
                        {transaction.amount} credits
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm bg-gradient-to-r from-neon-purple to-electric-cyan bg-clip-text text-transparent">
                        ${transaction.totalValue.toLocaleString()}
                      </p>
                      <Badge className={`text-xs border font-medium ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4 bg-gradient-to-r from-neon-purple to-primary hover:scale-105 transition-all duration-300 shadow-button text-primary-foreground">
                View All Transactions
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Top Producers */}
        <Card className="gradient-glass shadow-floating border-0 overflow-hidden animate-slideInRight">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-energy-green via-primary to-electric-cyan"></div>
          <CardHeader className="bg-gradient-to-r from-energy-green/5 to-electric-cyan/5">
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-energy-green animate-pulse"></div>
              Top Producers
            </CardTitle>
            <CardDescription>Leading green hydrogen credit producers with performance insights</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.topProducers.map((producer, index) => (
                <div 
                  key={producer.name} 
                  className="group flex items-center justify-between p-4 border border-border/50 rounded-xl hover:bg-energy-green/5 transition-all duration-300 hover:border-energy-green/30"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="flex items-center justify-center w-10 h-10 gradient-primary rounded-full font-bold text-sm text-primary-foreground shadow-glow">
                        #{index + 1}
                      </div>
                      {index === 0 && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-warning rounded-full animate-pulse"></div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm group-hover:text-energy-green transition-colors">{producer.name}</h4>
                      <p className="text-xs text-muted-foreground">{producer.organization}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm bg-gradient-to-r from-energy-green to-electric-cyan bg-clip-text text-transparent">
                      {producer.credits.toLocaleString()} credits
                    </p>
                    <p className="text-xs text-muted-foreground font-medium">${producer.value.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;