import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, TrendingUp, DollarSign, ShoppingCart, Calendar } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import BottomNavigation from "@/components/bottom-navigation";
import CategoryIcon from "@/components/category-icon";
import SpendingChart from "@/components/spending-chart";
import type { CategorySpending, SpendingTrend } from "@shared/schema";

export default function Analytics() {
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));

  const { data: categorySpending = [] } = useQuery<CategorySpending[]>({
    queryKey: ["/api/analytics/category-spending", selectedMonth],
    queryParams: { month: selectedMonth },
  });

  const { data: spendingTrends = [] } = useQuery<SpendingTrend[]>({
    queryKey: ["/api/analytics/spending-trends"],
  });

  const { data: monthlyData } = useQuery<{ total: number }>({
    queryKey: ["/api/analytics/monthly-total", selectedMonth],
    queryParams: { month: selectedMonth },
  });

  const monthlyTotal = monthlyData?.total || 0;
  const avgWeeklySpending = spendingTrends.length > 0 
    ? spendingTrends.reduce((sum, trend) => sum + trend.amount, 0) / spendingTrends.length 
    : 0;

  const totalItems = categorySpending.reduce((sum, cat) => sum + cat.itemCount, 0);

  // Generate month options for the last 6 months
  const monthOptions = Array.from({ length: 6 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    return {
      value: date.toISOString().slice(0, 7),
      label: date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
    };
  });

  return (
    <div className="max-w-md mx-auto bg-slate-850 min-h-screen relative">
      {/* Header */}
      <header className="bg-slate-750 px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-slate-300 p-1" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-white">Analytics</h1>
          </div>
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-32 bg-slate-650 border-slate-600 text-white" data-testid="select-month">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-750 border-slate-600">
              {monthOptions.map((option) => (
                <SelectItem key={option.value} value={option.value} className="text-white focus:bg-slate-650">
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-24 px-6">
        {/* Overview Cards */}
        <section className="py-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <Card className="bg-slate-750 border-slate-650">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-300 text-sm">Total Spent</span>
                  <DollarSign className="text-neon-green w-4 h-4" />
                </div>
                <div className="text-2xl font-bold text-white" data-testid="text-total-spent">
                  ${monthlyTotal.toFixed(2)}
                </div>
                <div className="text-xs text-slate-400">This month</div>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-750 border-slate-650">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-300 text-sm">Avg Weekly</span>
                  <TrendingUp className="text-electric-blue w-4 h-4" />
                </div>
                <div className="text-2xl font-bold text-white" data-testid="text-avg-weekly">
                  ${avgWeeklySpending.toFixed(0)}
                </div>
                <div className="text-xs text-slate-400">Per week</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-slate-750 border-slate-650">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-300 text-sm">Items Bought</span>
                  <ShoppingCart className="text-bright-orange w-4 h-4" />
                </div>
                <div className="text-2xl font-bold text-white" data-testid="text-total-items">
                  {totalItems}
                </div>
                <div className="text-xs text-slate-400">Total items</div>
              </CardContent>
            </Card>

            <Card className="bg-slate-750 border-slate-650">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-300 text-sm">Categories</span>
                  <Calendar className="text-purple-400 w-4 h-4" />
                </div>
                <div className="text-2xl font-bold text-white" data-testid="text-category-count">
                  {categorySpending.length}
                </div>
                <div className="text-xs text-slate-400">Active</div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Spending Chart */}
        <section className="py-4">
          <Card className="bg-slate-750 border-slate-650">
            <CardHeader>
              <CardTitle className="text-white">Spending Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <SpendingChart />
            </CardContent>
          </Card>
        </section>

        {/* Category Breakdown */}
        <section className="py-4">
          <Card className="bg-slate-750 border-slate-650">
            <CardHeader>
              <CardTitle className="text-white">Category Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {categorySpending.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                  <p className="text-slate-400">No spending data for this month</p>
                </div>
              ) : (
                categorySpending.map((category, index) => (
                  <div key={category.categoryId} className="space-y-2" data-testid={`category-item-${index}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <CategoryIcon 
                          icon={category.icon} 
                          color={category.color}
                          className="w-8 h-8"
                        />
                        <div>
                          <div className="font-medium text-white">
                            {category.categoryName}
                          </div>
                          <div className="text-sm text-slate-400">
                            {category.itemCount} items
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-white">
                          ${category.totalSpent}
                        </div>
                        <div className="text-sm text-slate-400">
                          {category.percentage}%
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-slate-650 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${category.percentage}%`,
                          backgroundColor: category.color
                        }}
                      />
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </section>

        {/* Insights */}
        <section className="py-4">
          <Card className="bg-slate-750 border-slate-650">
            <CardHeader>
              <CardTitle className="text-white">Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {categorySpending.length > 0 && (
                <>
                  <div className="p-3 bg-electric-blue/10 rounded-lg border border-electric-blue/20">
                    <p className="text-sm text-electric-blue font-medium">
                      Top Category: {categorySpending[0]?.categoryName}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      You spent ${categorySpending[0]?.totalSpent} on {categorySpending[0]?.categoryName.toLowerCase()} this month
                    </p>
                  </div>
                  
                  {avgWeeklySpending > 0 && (
                    <div className="p-3 bg-neon-green/10 rounded-lg border border-neon-green/20">
                      <p className="text-sm text-neon-green font-medium">
                        Weekly Average: ${avgWeeklySpending.toFixed(0)}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        You're averaging ${avgWeeklySpending.toFixed(0)} per week this month
                      </p>
                    </div>
                  )}
                </>
              )}
              
              {totalItems > 0 && (
                <div className="p-3 bg-bright-orange/10 rounded-lg border border-bright-orange/20">
                  <p className="text-sm text-bright-orange font-medium">
                    Average Item Cost: ${(monthlyTotal / totalItems).toFixed(2)}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Based on {totalItems} items purchased this month
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}
