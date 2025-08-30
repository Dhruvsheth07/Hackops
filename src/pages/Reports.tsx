import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, BarChart3, PieChart, Download, Calendar } from "lucide-react";
import { mockDashboardStats } from "@/data/mockData";
import { useState } from "react";

const Reports = () => {
  const [timeRange, setTimeRange] = useState("30d");
  const [reportType, setReportType] = useState("overview");
  
  const stats = mockDashboardStats;

  const chartPlaceholder = "w-full h-64 bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg flex items-center justify-center border-2 border-dashed border-border";

  return (
    <DashboardLayout userRole="buyer">
      <div className="space-y-8 animate-fadeIn">
        {/* Header */}
        <div className="relative overflow-hidden gradient-glass rounded-2xl p-8 shadow-floating">
          <div className="absolute top-0 right-0 w-40 h-40 gradient-primary rounded-full opacity-20 transform translate-x-20 -translate-y-20 animate-float"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-electric-cyan/20 rounded-full transform -translate-x-16 translate-y-16 animate-pulse-slow"></div>
          
          <div className="relative flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-electric-cyan to-neon-purple bg-clip-text text-transparent mb-3">
                📊 Analytics Hub
              </h1>
              <p className="text-lg text-muted-foreground">AI-powered insights into your green hydrogen portfolio and predictive market analytics.</p>
            </div>
            <div className="flex gap-3">
              <Button className="bg-gradient-to-r from-neon-purple to-primary hover:scale-105 transition-all duration-300 shadow-button text-primary-foreground">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Report
              </Button>
              <Button className="gradient-primary hover:scale-105 transition-all duration-300 shadow-button">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Report Configuration</CardTitle>
            <CardDescription>Customize your analytics view</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Report type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overview">Portfolio Overview</SelectItem>
                  <SelectItem value="trading">Trading Activity</SelectItem>
                  <SelectItem value="sustainability">Sustainability Impact</SelectItem>
                  <SelectItem value="market">Market Analysis</SelectItem>
                  <SelectItem value="compliance">Compliance Report</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Time range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="3m">Last 3 months</SelectItem>
                  <SelectItem value="6m">Last 6 months</SelectItem>
                  <SelectItem value="1y">Last year</SelectItem>
                  <SelectItem value="custom">Custom range</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalValue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="inline-flex items-center text-green-600">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +12.5% from last month
                </span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Carbon Offset</CardTitle>
              <Badge className="bg-green-100 text-green-800 text-xs">2,820 kg CO₂</Badge>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">95.2%</div>
              <p className="text-xs text-muted-foreground">
                <span className="inline-flex items-center text-green-600">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +5.2% efficiency gain
                </span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Purchase Price</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45.12</div>
              <p className="text-xs text-muted-foreground">
                <span className="inline-flex items-center text-red-600">
                  <TrendingDown className="w-3 h-3 mr-1" />
                  -2.3% from last month
                </span>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">ROI</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18.7%</div>
              <p className="text-xs text-muted-foreground">
                <span className="inline-flex items-center text-green-600">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Annualized return
                </span>
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Portfolio Performance Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Portfolio Performance
              </CardTitle>
              <CardDescription>Credit value over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={chartPlaceholder}>
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Portfolio Performance Chart</p>
                  <p className="text-sm text-muted-foreground">Interactive chart showing credit value trends</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Credit Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="h-5 w-5 mr-2" />
                Credit Distribution
              </CardTitle>
              <CardDescription>Credits by energy source</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={chartPlaceholder}>
                <div className="text-center">
                  <PieChart className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Credit Distribution Chart</p>
                  <p className="text-sm text-muted-foreground">Breakdown by renewable energy source</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trading Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Trading Activity Analysis</CardTitle>
            <CardDescription>Your transaction patterns and market participation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 border border-border rounded-lg">
                <h3 className="text-lg font-semibold text-primary">Total Transactions</h3>
                <p className="text-3xl font-bold">{stats.totalTransactions}</p>
                <p className="text-sm text-muted-foreground">
                  +{stats.transactionsThisMonth} this month
                </p>
              </div>
              <div className="text-center p-4 border border-border rounded-lg">
                <h3 className="text-lg font-semibold text-primary">Average Transaction</h3>
                <p className="text-3xl font-bold">$1,247</p>
                <p className="text-sm text-muted-foreground">
                  Based on last 30 days
                </p>
              </div>
              <div className="text-center p-4 border border-border rounded-lg">
                <h3 className="text-lg font-semibold text-primary">Success Rate</h3>
                <p className="text-3xl font-bold">98.2%</p>
                <p className="text-sm text-muted-foreground">
                  Transaction completion rate
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sustainability Impact */}
        <Card>
          <CardHeader>
            <CardTitle>Sustainability Impact Report</CardTitle>
            <CardDescription>Environmental benefits of your green hydrogen credits</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Carbon Footprint Reduction</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total CO₂ Offset</span>
                      <span className="font-medium">2,820 kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Equivalent to</span>
                      <span className="font-medium">6,200 miles driven</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Trees planted equivalent</span>
                      <span className="font-medium">128 trees</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold">Renewable Energy Impact</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Clean Energy Used</span>
                      <span className="font-medium">100% renewable</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Water Efficiency</span>
                      <span className="font-medium">10.5 L/kg H₂</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Production Efficiency</span>
                      <span className="font-medium">95.2%</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className={chartPlaceholder.replace('h-64', 'h-32')}>
                <div className="text-center">
                  <p className="text-muted-foreground">Sustainability Trends Chart</p>
                  <p className="text-sm text-muted-foreground">Environmental impact over time</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Reports;