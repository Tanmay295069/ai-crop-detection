export interface ImageOptimizationResult {
  dataUrl: string;
  originalSizeKb: number;
  compressedSizeKb: number;
  width: number;
  height: number;
  isTooDark: boolean;
}

export function validateImageFile(file: File): { valid: boolean; error?: string } {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];
  if (!allowedTypes.includes(file.type.toLowerCase()) && !file.name.match(/\.(jpg|jpeg|png|webp)$/i)) {
    return {
      valid: false,
      error: `Unsupported file format (${file.type || "unknown"}). Please upload a JPG, PNG, or WEBP photograph.`
    };
  }

  // Hard limit 20MB
  if (file.size > 20 * 1024 * 1024) {
    return {
      valid: false,
      error: `File is too large (${(file.size / (1024 * 1024)).toFixed(1)}MB). Please choose an image under 20MB.`
    };
  }

  return { valid: true };
}

export async function optimizeAndValidateImage(
  file: File,
  maxDimension = 1280,
  quality = 0.85
): Promise<ImageOptimizationResult> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => {
      reject(new Error("Failed to read image file from your device. Please try again."));
    };

    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => {
        reject(new Error("Corrupted or invalid image file. Please provide a valid photo."));
      };

      img.onload = () => {
        let { width, height } = img;

        // Calculate aspect ratio scaling
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          // Fallback to raw base64 if canvas is unavailable
          resolve({
            dataUrl: e.target?.result as string,
            originalSizeKb: Math.round(file.size / 1024),
            compressedSizeKb: Math.round(file.size / 1024),
            width: img.width,
            height: img.height,
            isTooDark: false
          });
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        // Analyze image brightness for lighting warning
        let isTooDark = false;
        try {
          const sampleData = ctx.getImageData(0, 0, Math.min(width, 100), Math.min(height, 100)).data;
          let totalBrightness = 0;
          for (let i = 0; i < sampleData.length; i += 4) {
            totalBrightness += (sampleData[i] * 0.299 + sampleData[i + 1] * 0.587 + sampleData[i + 2] * 0.114);
          }
          const avgBrightness = totalBrightness / (sampleData.length / 4);
          if (avgBrightness < 30) {
            isTooDark = true;
          }
        } catch {
          // Ignore pixel analysis error if tainted
        }

        const compressedDataUrl = canvas.toDataURL("image/jpeg", quality);
        const approxSizeKb = Math.round((compressedDataUrl.length * 3) / 4 / 1024);

        resolve({
          dataUrl: compressedDataUrl,
          originalSizeKb: Math.round(file.size / 1024),
          compressedSizeKb: approxSizeKb,
          width,
          height,
          isTooDark
        });
      };

      img.src = e.target?.result as string;
    };

    reader.readAsDataURL(file);
  });
}
