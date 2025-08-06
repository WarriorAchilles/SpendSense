import { Dialog, DialogContent } from "@/components/ui/dialog";
import { CheckCircle, Loader2, Camera, Zap, Tag } from "lucide-react";
import { useEffect, useState } from "react";

interface ProcessingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ProcessingStep {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  status: "pending" | "processing" | "completed";
}

export default function ProcessingModal({ isOpen, onClose }: ProcessingModalProps) {
  const [steps, setSteps] = useState<ProcessingStep[]>([
    {
      id: "capture",
      label: "Image captured",
      icon: Camera,
      status: "completed"
    },
    {
      id: "extract",
      label: "Extracting text...",
      icon: Zap,
      status: "processing"
    },
    {
      id: "categorize",
      label: "Categorizing items",
      icon: Tag,
      status: "pending"
    }
  ]);

  useEffect(() => {
    if (!isOpen) {
      // Reset steps when modal closes
      setSteps([
        {
          id: "capture",
          label: "Image captured",
          icon: Camera,
          status: "completed"
        },
        {
          id: "extract",
          label: "Extracting text...",
          icon: Zap,
          status: "processing"
        },
        {
          id: "categorize",
          label: "Categorizing items",
          icon: Tag,
          status: "pending"
        }
      ]);
      return;
    }

    // Simulate processing steps
    const timers: NodeJS.Timeout[] = [];

    // Step 2: Text extraction completes after 2 seconds
    timers.push(setTimeout(() => {
      setSteps(prev => prev.map(step => 
        step.id === "extract" 
          ? { ...step, status: "completed", label: "Text extracted" }
          : step.id === "categorize"
          ? { ...step, status: "processing", label: "Categorizing items..." }
          : step
      ));
    }, 2000));

    // Step 3: Categorization completes after 3.5 seconds
    timers.push(setTimeout(() => {
      setSteps(prev => prev.map(step => 
        step.id === "categorize" 
          ? { ...step, status: "completed", label: "Items categorized" }
          : step
      ));
    }, 3500));

    // Close modal after 4.5 seconds
    timers.push(setTimeout(() => {
      onClose();
    }, 4500));

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
  }, [isOpen, onClose]);

  const getStepIcon = (step: ProcessingStep) => {
    const IconComponent = step.icon;
    
    switch (step.status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-neon-green" />;
      case "processing":
        return <Loader2 className="w-5 h-5 text-electric-blue animate-spin" />;
      default:
        return <IconComponent className="w-5 h-5 text-slate-500" />;
    }
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm mx-auto bg-slate-750 border-slate-650 text-white">
        <div className="text-center py-4">
          {/* Main Processing Indicator */}
          <div className="w-20 h-20 mx-auto mb-6 relative">
            <div className="w-20 h-20 border-4 border-slate-600 rounded-full"></div>
            <div className="w-20 h-20 border-4 border-electric-blue border-t-transparent rounded-full animate-spin absolute top-0 animate-pulse-glow"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Zap className="w-8 h-8 text-electric-blue" />
            </div>
          </div>

          <h3 className="text-xl font-semibold mb-2">Processing Receipt</h3>
          <p className="text-slate-300 text-sm mb-6">
            Using OCR to extract items and calculate totals...
          </p>

          {/* Processing Steps */}
          <div className="space-y-4 text-left">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center space-x-3" data-testid={`step-${step.id}`}>
                {getStepIcon(step)}
                <span className={`text-sm ${
                  step.status === "completed" 
                    ? "text-neon-green" 
                    : step.status === "processing"
                    ? "text-electric-blue"
                    : "text-slate-500"
                }`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="w-full bg-slate-650 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-electric-blue to-neon-green h-2 rounded-full transition-all duration-500"
                style={{ 
                  width: `${(steps.filter(s => s.status === "completed").length / steps.length) * 100}%` 
                }}
              />
            </div>
            <p className="text-xs text-slate-400 mt-2">
              {steps.filter(s => s.status === "completed").length} of {steps.length} steps completed
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
