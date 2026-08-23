const compressImageUnder1MB = (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
        const maxSizeBytes = 90000; // ~1MB safe limit

        // If already under 1MB, skip compression
        if (file.size <= maxSizeBytes) {
            resolve(file);
            return;
        }

        const img = new Image();
        img.src = URL.createObjectURL(file);

        img.onload = () => {
            URL.revokeObjectURL(img.src);

            const canvas = document.createElement("canvas");
            let width = img.width;
            let height = img.height;

            // Scale down dimensions if image resolution is unnecessarily huge
            const maxDimension = 1920;
            if (width > maxDimension || height > maxDimension) {
                if (width > height) {
                    height = Math.round((height * maxDimension) / width);
                    width = maxDimension;
                } else {
                    width = Math.round((width * maxDimension) / height);
                    height = maxDimension;
                }
            }

            canvas.width = width;
            canvas.height = height;

            const ctx = canvas.getContext("2d");
            if (!ctx) {
                reject(new Error("Failed to get canvas context"));
                return;
            }

            ctx.drawImage(img, 0, 0, width, height);

            // Iteratively reduce quality until file size < 1MB
            let quality = 0.85;
            const compress = () => {
                canvas.toBlob(
                    (blob) => {
                        if (!blob) {
                            reject(new Error("Canvas encoding failed"));
                            return;
                        }

                        if (blob.size <= maxSizeBytes || quality <= 0.2) {
                            resolve(blob);
                        } else {
                            quality -= 0.15;
                            compress();
                        }
                    },
                    "image/jpeg",
                    quality
                );
            };

            compress();
        };

        img.onerror = (err) => reject(err);
    });
};

export default compressImageUnder1MB;
