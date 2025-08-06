import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Search, Receipt, Filter, Plus } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import BottomNavigation from "@/components/bottom-navigation";
import CameraModal from "@/components/camera-modal";
import type { ReceiptWithItems } from "@shared/schema";

export default function Receipts() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showCameraModal, setShowCameraModal] = useState(false);

  const { data: receipts = [] } = useQuery<ReceiptWithItems[]>({
    queryKey: ["/api/receipts"],
  });

  const filteredReceipts = receipts.filter(receipt => 
    receipt.storeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    receipt.items.some(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-neon-green/20 text-neon-green border-neon-green/30';
      case 'processing':
        return 'bg-electric-blue/20 text-electric-blue border-electric-blue/30';
      case 'failed':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-slate-600/20 text-slate-400 border-slate-600/30';
    }
  };

  const formatDate = (date: string | Date) => {
    const receiptDate = new Date(date);
    const today = new Date();
    const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
    
    if (receiptDate.toDateString() === today.toDateString()) {
      return `Today, ${receiptDate.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true 
      })}`;
    } else if (receiptDate.toDateString() === yesterday.toDateString()) {
      return `Yesterday, ${receiptDate.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true 
      })}`;
    } else {
      return receiptDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    }
  };

  return (
    <div className="max-w-md mx-auto bg-slate-850 min-h-screen relative">
      {/* Header */}
      <header className="bg-slate-750 px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-slate-300 p-1" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-white">All Receipts</h1>
          </div>
          <Button
            onClick={() => setShowCameraModal(true)}
            className="gradient-accent rounded-full p-2"
            data-testid="button-add-receipt"
          >
            <Plus className="w-5 h-5 text-white" />
          </Button>
        </div>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Search receipts or items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-slate-650 border-slate-600 text-white placeholder-slate-400"
            data-testid="input-search"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-24 px-6">
        {/* Summary */}
        <section className="py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">
                {filteredReceipts.length} of {receipts.length} receipts
              </p>
              <p className="text-xs text-slate-500">
                Total: ${receipts.reduce((sum, r) => sum + parseFloat(r.total), 0).toFixed(2)}
              </p>
            </div>
            <Button variant="ghost" size="sm" className="text-slate-400" data-testid="button-filter">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </section>

        {/* Receipts List */}
        <section className="space-y-3">
          {filteredReceipts.length === 0 ? (
            <div className="text-center py-12">
              {searchQuery ? (
                <>
                  <Search className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                  <p className="text-slate-400 mb-2">No receipts found</p>
                  <p className="text-sm text-slate-500">
                    Try adjusting your search terms
                  </p>
                </>
              ) : (
                <>
                  <Receipt className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                  <p className="text-slate-400 mb-2">No receipts yet</p>
                  <p className="text-sm text-slate-500 mb-4">
                    Start by scanning your first receipt
                  </p>
                  <Button
                    onClick={() => setShowCameraModal(true)}
                    className="gradient-accent"
                    data-testid="button-scan-first-receipt"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Scan Receipt
                  </Button>
                </>
              )}
            </div>
          ) : (
            filteredReceipts.map((receipt) => (
              <Card key={receipt.id} className="bg-slate-750 border-slate-650 hover:bg-slate-740 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      <div className="w-12 h-12 bg-slate-650 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Receipt className="text-slate-300 w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-medium text-white truncate" data-testid={`text-store-${receipt.id}`}>
                            {receipt.storeName}
                          </h3>
                          <Badge className={`text-xs ${getStatusColor(receipt.status)}`}>
                            {receipt.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-400 mb-1">
                          {formatDate(receipt.date)}
                        </p>
                        <p className="text-xs text-slate-500">
                          {receipt.items.length} items
                        </p>
                        
                        {/* Show some items */}
                        {receipt.items.length > 0 && (
                          <div className="mt-2">
                            <p className="text-xs text-slate-500 mb-1">Items:</p>
                            <div className="flex flex-wrap gap-1">
                              {receipt.items.slice(0, 3).map((item, index) => (
                                <span key={index} className="text-xs bg-slate-600 text-slate-300 px-2 py-1 rounded">
                                  {item.name}
                                </span>
                              ))}
                              {receipt.items.length > 3 && (
                                <span className="text-xs text-slate-500 px-2 py-1">
                                  +{receipt.items.length - 3} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="text-right flex-shrink-0 ml-3">
                      <div className="font-semibold text-white text-lg" data-testid={`text-total-${receipt.id}`}>
                        ${receipt.total}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </section>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation />

      {/* Camera Modal */}
      <CameraModal 
        isOpen={showCameraModal} 
        onClose={() => setShowCameraModal(false)}
        onCapture={() => {
          setShowCameraModal(false);
          // Handle capture logic here
        }}
      />
    </div>
  );
}
