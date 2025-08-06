import Tesseract from "tesseract.js";

export async function processReceiptImage(imageDataUrl: string): Promise<string> {
  try {
    const { data: { text } } = await Tesseract.recognize(imageDataUrl, "eng", {
      logger: (m) => {
        if (m.status === "recognizing text") {
          console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`);
        }
      },
    });
    
    return text;
  } catch (error) {
    console.error("OCR processing failed:", error);
    throw new Error("Failed to extract text from image");
  }
}

export function preprocessImage(imageDataUrl: string): Promise<string> {
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    
    img.onload = () => {
      if (!ctx) {
        resolve(imageDataUrl);
        return;
      }

      canvas.width = img.width;
      canvas.height = img.height;
      
      // Draw the image
      ctx.drawImage(img, 0, 0);
      
      // Get image data
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      
      // Convert to grayscale and increase contrast
      for (let i = 0; i < data.length; i += 4) {
        const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
        
        // Increase contrast
        const contrast = 1.5;
        const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));
        const enhancedGray = Math.min(255, Math.max(0, factor * (gray - 128) + 128));
        
        data[i] = enhancedGray;     // Red
        data[i + 1] = enhancedGray; // Green
        data[i + 2] = enhancedGray; // Blue
        // Alpha channel remains unchanged
      }
      
      ctx.putImageData(imageData, 0, 0);
      resolve(canvas.toDataURL("image/jpeg", 0.9));
    };
    
    img.src = imageDataUrl;
  });
}
