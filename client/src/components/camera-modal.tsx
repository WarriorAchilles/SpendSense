import { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, Camera, Image, RotateCcw, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { processReceiptImage } from "@/lib/ocr";
import { categorizeItems } from "@/lib/categorization";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: () => void;
}

export default function CameraModal({ isOpen, onClose, onCapture }: CameraModalProps) {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createReceiptMutation = useMutation({
    mutationFn: async (receiptData: any) => {
      const response = await apiRequest("POST", "/api/receipts", receiptData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/receipts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics/monthly-total"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics/category-spending"] });
      toast({
        title: "Receipt processed successfully!",
        description: "Your receipt has been scanned and categorized.",
      });
      onClose();
    },
    onError: (error: any) => {
      toast({
        title: "Error processing receipt",
        description: error.message || "Failed to process receipt. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    },
  });

  useEffect(() => {
    if (isOpen && !capturedImage) {
      startCamera();
    } else if (!isOpen) {
      stopCamera();
    }
    
    return () => {
      stopCamera();
    };
  }, [isOpen, capturedImage]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: "environment",
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
      toast({
        title: "Camera access denied",
        description: "Please allow camera access to scan receipts.",
        variant: "destructive",
      });
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    if (!context) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0);

    const imageDataUrl = canvas.toDataURL("image/jpeg", 0.8);
    setCapturedImage(imageDataUrl);
    stopCamera();
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    startCamera();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCapturedImage(e.target?.result as string);
        stopCamera();
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async () => {
    if (!capturedImage) return;

    setIsProcessing(true);
    
    try {
      // Extract text using OCR
      const ocrText = await processReceiptImage(capturedImage);
      
      // Parse the OCR text to extract receipt data
      const receiptData = parseReceiptText(ocrText);
      
      // Categorize items
      const categorizedItems = categorizeItems(receiptData.items);
      
      // Create receipt with items
      await createReceiptMutation.mutateAsync({
        ...receiptData,
        items: categorizedItems,
        status: "completed"
      });
      
      onCapture();
    } catch (error) {
      console.error("Error processing image:", error);
      toast({
        title: "Processing failed",
        description: "Could not process the receipt image. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  const parseReceiptText = (text: string) => {
    // Simple parser - in production, this would be more sophisticated
    const lines = text.split('\n').filter(line => line.trim());
    
    let storeName = "Unknown Store";
    let total = "0.00";
    const items: Array<{ name: string; price: string; quantity: number }> = [];
    
    // Extract store name (usually first few lines)
    for (let i = 0; i < Math.min(3, lines.length); i++) {
      if (lines[i].length > 2 && !lines[i].match(/\d+/)) {
        storeName = lines[i].trim();
        break;
      }
    }
    
    // Extract total (look for patterns like "TOTAL $XX.XX")
    const totalMatch = text.match(/total[:\s]*\$?(\d+\.\d{2})/i);
    if (totalMatch) {
      total = totalMatch[1];
    }
    
    // Extract items (look for patterns like "Item Name $X.XX")
    lines.forEach(line => {
      const itemMatch = line.match(/^(.+?)\s+\$?(\d+\.\d{2})$/);
      if (itemMatch) {
        const [, name, price] = itemMatch;
        if (name.length > 1 && !name.toLowerCase().includes('total')) {
          items.push({
            name: name.trim(),
            price: price,
            quantity: 1
          });
        }
      }
    });
    
    return {
      storeName,
      total,
      date: new Date().toISOString(),
      ocrText: text,
      items
    };
  };

  const handleClose = () => {
    setCapturedImage(null);
    setIsProcessing(false);
    stopCamera();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md mx-auto h-screen bg-black border-none p-0 rounded-none">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 text-white bg-black/50 relative z-10">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-white p-1"
              data-testid="button-close-camera"
            >
              <X className="w-6 h-6" />
            </Button>
            <h3 className="text-lg font-semibold">
              {capturedImage ? "Review Receipt" : "Scan Receipt"}
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="text-white p-1"
              data-testid="button-upload-image"
            >
              <Image className="w-6 h-6" />
            </Button>
          </div>

          {/* Camera/Image Preview */}
          <div className="flex-1 relative bg-slate-800 overflow-hidden">
            {capturedImage ? (
              <img
                src={capturedImage}
                alt="Captured receipt"
                className="w-full h-full object-cover"
                data-testid="img-captured-receipt"
              />
            ) : (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                  data-testid="video-camera-preview"
                />
                {!stream && (
                  <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                    <div className="text-center">
                      <Camera className="w-12 h-12 mx-auto mb-4 text-slate-500" />
                      <p className="text-lg mb-2">Camera preview</p>
                      <p className="text-sm">Position receipt within frame</p>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Scan overlay */}
            {!capturedImage && (
              <div className="absolute inset-0 border-2 border-electric-blue/50 rounded-xl m-8">
                <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-electric-blue"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-electric-blue"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-electric-blue"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-electric-blue"></div>
                
                {/* Scanning animation */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-electric-blue to-transparent animate-scan"></div>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="p-6 bg-black/90">
            {capturedImage ? (
              <div className="flex space-x-4">
                <Button
                  onClick={retakePhoto}
                  variant="outline"
                  className="flex-1 border-slate-600 text-white"
                  disabled={isProcessing}
                  data-testid="button-retake"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retake
                </Button>
                <Button
                  onClick={processImage}
                  disabled={isProcessing}
                  className="flex-1 gradient-primary"
                  data-testid="button-process-receipt"
                >
                  {isProcessing ? (
                    <div className="flex items-center">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Processing...
                    </div>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 mr-2" />
                      Process Receipt
                    </>
                  )}
                </Button>
              </div>
            ) : (
              <Button
                onClick={capturePhoto}
                disabled={!stream}
                className="w-full gradient-primary py-4 text-lg font-semibold"
                data-testid="button-capture"
              >
                <Camera className="w-6 h-6 mr-2" />
                Capture Receipt
              </Button>
            )}
          </div>
        </div>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
          data-testid="input-file-upload"
        />

        {/* Hidden canvas for photo capture */}
        <canvas ref={canvasRef} className="hidden" />
      </DialogContent>
    </Dialog>
  );
}
