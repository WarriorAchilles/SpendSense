export interface CameraConstraints {
  width?: { ideal: number };
  height?: { ideal: number };
  facingMode?: "user" | "environment";
}

export async function requestCameraPermission(): Promise<boolean> {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    stream.getTracks().forEach(track => track.stop());
    return true;
  } catch (error) {
    console.error("Camera permission denied:", error);
    return false;
  }
}

export async function getCameraStream(constraints: CameraConstraints = {}): Promise<MediaStream> {
  const defaultConstraints: MediaStreamConstraints = {
    video: {
      facingMode: "environment",
      width: { ideal: 1920 },
      height: { ideal: 1080 },
      ...constraints
    }
  };

  try {
    return await navigator.mediaDevices.getUserMedia(defaultConstraints);
  } catch (error) {
    console.error("Error accessing camera:", error);
    throw new Error("Could not access camera. Please check permissions.");
  }
}

export function stopCameraStream(stream: MediaStream): void {
  stream.getTracks().forEach(track => track.stop());
}

export function captureImageFromVideo(video: HTMLVideoElement): string {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Could not get canvas context");
  }

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  context.drawImage(video, 0, 0);

  return canvas.toDataURL("image/jpeg", 0.8);
}

export async function getAvailableCameras(): Promise<MediaDeviceInfo[]> {
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    return devices.filter(device => device.kind === "videoinput");
  } catch (error) {
    console.error("Error getting camera devices:", error);
    return [];
  }
}

export function isMobile(): boolean {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}
