import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Camera, Upload, TrendingUp, Receipt, Bell, User } from "lucide-react";
import BottomNavigation from "@/components/bottom-navigation";
import CameraModal from "@/components/camera-modal";
import ProcessingModal from "@/components/processing-modal";
import CategoryIcon from "@/components/category-icon";
import SpendingChart from "@/components/spending-chart";
import type { ReceiptWithItems, CategorySpending } from "@shared/schema";

export default function Home() {
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [showProcessingModal, setShowProcessingModal] = useState(false);

  const currentMonth = new Date().toISOString().slice(0, 7);

  const { data: receipts = [] } = useQuery<ReceiptWithItems[]>({
    queryKey: ["/api/receipts"],
  });

  const { data: monthlyData } = useQuery<{ total: number }>({
    queryKey: ["/api/analytics/monthly-total"],
    queryParams: { month: currentMonth },
  });

  const { data: categorySpending = [] } = useQuery<CategorySpending[]>({
    queryKey: ["/api/analytics/category-spending"],
    queryParams: { month: currentMonth },
  });

  const monthlyTotal = monthlyData?.total || 0;
  const budgetLimit = 600; // TODO: Get from user settings
  const budgetProgress = (monthlyTotal / budgetLimit) * 100;
  const recentReceipts = receipts.slice(0, 3);
  const topCategories = categorySpending.slice(0, 3);

  const handleCameraCapture = () => {
    setShowCameraModal(false);
    setShowProcessingModal(true);
  };

  const handleFileUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setShowProcessingModal(true);
      }
    };
    input.click();
  };

  return (
    <div className="max-w-md mx-auto bg-slate-850 min-h-screen relative">
      {/* Header */}
      <header className="bg-slate-750 px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-electric-blue to-neon-green rounded-lg flex items-center justify-center">
              <Receipt className="text-white w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-white">ReceiptTracker</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative" data-testid="button-notifications">
              <Bell className="text-slate-300 w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-bright-orange rounded-full"></span>
            </button>
            <div className="w-8 h-8 bg-slate-650 rounded-full flex items-center justify-center">
              <User className="text-slate-300 w-4 h-4" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-24 px-6">
        {/* Spending Summary */}
        <section className="py-6">
          <h2 className="text-lg font-semibold mb-4 text-white">This Month's Overview</h2>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <Card className="bg-slate-750 border-slate-650">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-300 text-sm">Total Spent</span>
                  <TrendingUp className="text-bright-orange w-4 h-4" />
                </div>
                <div className="text-2xl font-bold text-white" data-testid="text-monthly-total">
                  ${monthlyTotal.toFixed(2)}
                </div>
                <div className="text-xs text-slate-400">This month</div>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-750 border-slate-650">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-300 text-sm">Receipts</span>
                  <Receipt className="text-neon-green w-4 h-4" />
                </div>
                <div className="text-2xl font-bold text-white" data-testid="text-receipt-count">
                  {receipts.length}
                </div>
                <div className="text-xs text-slate-400">Total scanned</div>
              </CardContent>
            </Card>
          </div>

          {/* Budget Progress */}
          <Card className="bg-slate-750 border-slate-650">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-300 text-sm">Monthly Budget</span>
                <span className="text-electric-blue text-sm font-medium">${budgetLimit}</span>
              </div>
              <Progress 
                value={budgetProgress} 
                className="mb-2 bg-slate-650"
                data-testid="progress-budget"
              />
              <div className="flex justify-between text-xs text-slate-400">
                <span>${monthlyTotal.toFixed(2)} spent</span>
                <span>${(budgetLimit - monthlyTotal).toFixed(2)} remaining</span>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Quick Actions */}
        <section className="py-4">
          <h2 className="text-lg font-semibold mb-4 text-white">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={() => setShowCameraModal(true)}
              className="gradient-accent rounded-xl p-6 h-auto flex flex-col items-center space-y-3 hover:shadow-lg transition-all duration-300"
              data-testid="button-scan-receipt"
            >
              <Camera className="text-white w-6 h-6" />
              <span className="text-white font-medium">Scan Receipt</span>
            </Button>
            
            <Button
              onClick={handleFileUpload}
              className="gradient-secondary rounded-xl p-6 h-auto flex flex-col items-center space-y-3 hover:shadow-lg transition-all duration-300"
              data-testid="button-upload-photo"
            >
              <Upload className="text-white w-6 h-6" />
              <span className="text-white font-medium">Upload Photo</span>
            </Button>
          </div>
        </section>

        {/* Category Breakdown */}
        <section className="py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Category Breakdown</h2>
            <Button variant="ghost" className="text-electric-blue text-sm font-medium p-0" data-testid="button-view-all-categories">
              View All
            </Button>
          </div>
          
          <div className="space-y-3">
            {topCategories.map((category) => (
              <Card key={category.categoryId} className="bg-slate-750 border-slate-650">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <CategoryIcon 
                        icon={category.icon} 
                        color={category.color}
                        className="w-10 h-10"
                      />
                      <div>
                        <div className="font-medium text-white" data-testid={`text-category-${category.categoryName.toLowerCase()}`}>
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
                  <Progress 
                    value={category.percentage} 
                    className="bg-slate-650"
                    style={{ 
                      backgroundColor: `${category.color}33`,
                    }}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Spending Chart */}
        <section className="py-4">
          <h2 className="text-lg font-semibold mb-4 text-white">Spending Trends</h2>
          <Card className="bg-slate-750 border-slate-650">
            <CardContent className="p-4">
              <SpendingChart />
            </CardContent>
          </Card>
        </section>

        {/* Recent Receipts */}
        <section className="py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Recent Receipts</h2>
            <Button variant="ghost" className="text-electric-blue text-sm font-medium p-0" data-testid="button-view-all-receipts">
              View All
            </Button>
          </div>
          
          <div className="space-y-3">
            {recentReceipts.map((receipt) => (
              <Card key={receipt.id} className="bg-slate-750 border-slate-650">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-slate-650 rounded-lg flex items-center justify-center">
                        <Receipt className="text-slate-300 w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-medium text-white" data-testid={`text-store-${receipt.id}`}>
                          {receipt.storeName}
                        </div>
                        <div className="text-sm text-slate-400">
                          {new Date(receipt.date).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-slate-500">
                          {receipt.items.length} items
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-white">
                        ${receipt.total}
                      </div>
                      <div className={`text-xs ${receipt.status === 'completed' ? 'text-neon-green' : 'text-electric-blue'}`}>
                        {receipt.status === 'completed' ? 'Processed' : 'Processing...'}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Floating Action Button */}
      <Button
        onClick={() => setShowCameraModal(true)}
        className="fixed bottom-24 right-6 w-14 h-14 gradient-accent rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-40"
        data-testid="button-floating-camera"
      >
        <Camera className="text-white w-6 h-6" />
      </Button>

      {/* Bottom Navigation */}
      <BottomNavigation />

      {/* Modals */}
      <CameraModal 
        isOpen={showCameraModal} 
        onClose={() => setShowCameraModal(false)}
        onCapture={handleCameraCapture}
      />
      
      <ProcessingModal 
        isOpen={showProcessingModal} 
        onClose={() => setShowProcessingModal(false)}
      />
    </div>
  );
}
