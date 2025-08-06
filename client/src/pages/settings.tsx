import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  User, 
  Bell, 
  DollarSign, 
  Camera, 
  Download, 
  Trash2, 
  HelpCircle,
  Settings as SettingsIcon
} from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import BottomNavigation from "@/components/bottom-navigation";

export default function Settings() {
  const [monthlyBudget, setMonthlyBudget] = useState("600");
  const [notifications, setNotifications] = useState(true);
  const [autoCategory, setAutoCategory] = useState(true);
  const [saveImages, setSaveImages] = useState(true);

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
            <h1 className="text-xl font-bold text-white">Settings</h1>
          </div>
          <SettingsIcon className="w-6 h-6 text-slate-400" />
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-24 px-6">
        {/* Profile Section */}
        <section className="py-6">
          <Card className="bg-slate-750 border-slate-650">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Profile</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-slate-650 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-slate-300" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-white">John Doe</h3>
                  <p className="text-sm text-slate-400">john.doe@example.com</p>
                </div>
                <Button variant="outline" size="sm" className="border-slate-600 text-slate-300" data-testid="button-edit-profile">
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Budget Settings */}
        <section className="py-4">
          <Card className="bg-slate-750 border-slate-650">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <DollarSign className="w-5 h-5" />
                <span>Budget Settings</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="budget" className="text-slate-300">Monthly Budget</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">$</span>
                  <Input
                    id="budget"
                    type="number"
                    value={monthlyBudget}
                    onChange={(e) => setMonthlyBudget(e.target.value)}
                    className="pl-8 bg-slate-650 border-slate-600 text-white"
                    data-testid="input-monthly-budget"
                  />
                </div>
              </div>
              <Button className="w-full gradient-accent" data-testid="button-update-budget">
                Update Budget
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Notifications */}
        <section className="py-4">
          <Card className="bg-slate-750 border-slate-650">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Bell className="w-5 h-5" />
                <span>Notifications</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Push Notifications</p>
                  <p className="text-sm text-slate-400">Get notified about budget limits</p>
                </div>
                <Switch 
                  checked={notifications} 
                  onCheckedChange={setNotifications}
                  data-testid="switch-notifications"
                />
              </div>
              <Separator className="bg-slate-650" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Weekly Summary</p>
                  <p className="text-sm text-slate-400">Weekly spending summary emails</p>
                </div>
                <Switch defaultChecked data-testid="switch-weekly-summary" />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Scanning Settings */}
        <section className="py-4">
          <Card className="bg-slate-750 border-slate-650">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Camera className="w-5 h-5" />
                <span>Scanning</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Auto-categorize Items</p>
                  <p className="text-sm text-slate-400">Automatically categorize scanned items</p>
                </div>
                <Switch 
                  checked={autoCategory} 
                  onCheckedChange={setAutoCategory}
                  data-testid="switch-auto-category"
                />
              </div>
              <Separator className="bg-slate-650" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">Save Images</p>
                  <p className="text-sm text-slate-400">Keep original receipt images</p>
                </div>
                <Switch 
                  checked={saveImages} 
                  onCheckedChange={setSaveImages}
                  data-testid="switch-save-images"
                />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Data Management */}
        <section className="py-4">
          <Card className="bg-slate-750 border-slate-650">
            <CardHeader>
              <CardTitle className="text-white">Data Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start border-slate-600 text-slate-300"
                data-testid="button-export-data"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start border-red-600 text-red-400 hover:bg-red-600/10"
                data-testid="button-clear-data"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All Data
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Support */}
        <section className="py-4">
          <Card className="bg-slate-750 border-slate-650">
            <CardHeader>
              <CardTitle className="text-white">Support</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start border-slate-600 text-slate-300"
                data-testid="button-help"
              >
                <HelpCircle className="w-4 h-4 mr-2" />
                Help & FAQ
              </Button>
              <div className="pt-4 text-center">
                <p className="text-xs text-slate-500">Version 1.0.0</p>
                <p className="text-xs text-slate-500">© 2024 ReceiptTracker</p>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}
