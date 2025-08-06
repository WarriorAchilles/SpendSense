import { Button } from "@/components/ui/button";
import { Home, BarChart3, Receipt, Settings } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function BottomNavigation() {
  const [location] = useLocation();

  const navItems = [
    {
      path: "/",
      icon: Home,
      label: "Home",
      testId: "nav-home"
    },
    {
      path: "/analytics",
      icon: BarChart3,
      label: "Analytics",
      testId: "nav-analytics"
    },
    {
      path: "/receipts",
      icon: Receipt,
      label: "Receipts",
      testId: "nav-receipts"
    },
    {
      path: "/settings",
      icon: Settings,
      label: "Settings",
      testId: "nav-settings"
    }
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-slate-750 border-t border-slate-650">
      <div className="flex items-center justify-around py-3">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = location === item.path;

          return (
            <Link key={item.path} href={item.path}>
              <Button
                variant="ghost"
                className={`flex flex-col items-center space-y-1 px-4 py-2 ${
                  isActive 
                    ? "text-electric-blue" 
                    : "text-slate-400 hover:text-slate-300"
                }`}
                data-testid={item.testId}
              >
                <IconComponent className="w-5 h-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </Button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
