interface SaveFilePickerWindow extends Window {
    showSaveFilePicker?: (options?: {
        suggestedName?: string;
        types?: Array<{
            description?: string;
            accept: Record<string, string[]>;
        }>;
    }) => Promise<{
        createWritable: () => Promise<{
            write: (data: Blob) => Promise<void>;
            close: () => Promise<void>;
        }>;
    }>;
}

export class PictureFileManager {
    private static readonly FILE_HEADER_SIZE = 14;
    private static readonly DIB_HEADER_SIZE = 40;
    private static readonly TOTAL_HEADER_SIZE = PictureFileManager.FILE_HEADER_SIZE + PictureFileManager.DIB_HEADER_SIZE;
    private static readonly BMP_SIGNATURE_B = 0x42;
    private static readonly BMP_SIGNATURE_M = 0x4d;
    private static readonly BITS_PER_PIXEL = 24;
    private static readonly COMPRESSION_BI_RGB = 0;

    public async load(): Promise<ImageBitmap | null> {
        const file = await this.pickFile();
        if (!file) return null;
        return createImageBitmap(file);
    }

    public async save(imageData: ImageData, format: string, fileName = "picture"): Promise<void> {
        const normalized = this.normilizeFileName(fileName, format);
        switch (format) {
            case "bmp": {
                const bytes = this.encodeBmp24(imageData);
                const blob = new Blob([bytes], { type: "image/bmp" });
                await this.saveBlob(blob, normalized, "image/bmp", ".bmp");
                break;
            }
            case "png": {
                const canvas = document.createElement("canvas");
                canvas.width = imageData.width;
                canvas.height = imageData.height;

                const ctx = canvas.getContext("2d");
                if (!ctx) throw new Error("Failed to acquire 2D context for PNG export.");

                ctx.putImageData(imageData, 0, 0);
                const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
                canvas.remove();
                if (!blob) return;

                await this.saveBlob(blob, normalized, "image/png", ".png");
                break;
            }
        }
    }

    private pickFile(): Promise<File | null> {
        return new Promise((resolve) => {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = ".bmp,image/bmp,.png,.jpg,image/jpg";

            const finish = (file: File | null): void => {
                input.removeEventListener("change", handleChange);
                input.removeEventListener("cancel", handleCancel);
                resolve(file);
            };

            const handleChange = (): void => {
                finish(input.files?.[0] ?? null);
            };

            const handleCancel = (): void => {
                finish(null);
            };

            input.addEventListener("change", handleChange);
            input.addEventListener("cancel", handleCancel);
            input.click();
        });
    }

    private encodeBmp24(imageData: ImageData): Uint8Array<ArrayBuffer> {
        const { width, height, data } = imageData;
        const rowStride = (width * 3 + 3) & ~3;
        const pixelDataSize = rowStride * height;
        const fileSize = PictureFileManager.TOTAL_HEADER_SIZE + pixelDataSize;

        const buffer = new ArrayBuffer(fileSize);
        const view = new DataView(buffer);
        const bytes = new Uint8Array(buffer);

        // BMP File Header (14 bytes)
        view.setUint8(0, PictureFileManager.BMP_SIGNATURE_B);
        view.setUint8(1, PictureFileManager.BMP_SIGNATURE_M);
        view.setUint32(2, fileSize, true);
        view.setUint32(6, 0, true);
        view.setUint32(10, PictureFileManager.TOTAL_HEADER_SIZE, true);

        // BITMAPINFOHEADER (40 bytes)
        view.setUint32(14, PictureFileManager.DIB_HEADER_SIZE, true);
        view.setInt32(18, width, true);
        view.setInt32(22, height, true);
        view.setUint16(26, 1, true);
        view.setUint16(28, PictureFileManager.BITS_PER_PIXEL, true);
        view.setUint32(30, PictureFileManager.COMPRESSION_BI_RGB, true);
        view.setUint32(34, pixelDataSize, true);
        view.setInt32(38, 0, true);
        view.setInt32(42, 0, true);
        view.setUint32(46, 0, true);
        view.setUint32(50, 0, true);

        // Pixel data (bottom-up, BGR order, 4-byte row padding)
        for (let row = 0; row < height; row++) {
            const srcY = height - 1 - row;
            const srcRowOffset = srcY * width * 4;
            const destRowOffset = PictureFileManager.TOTAL_HEADER_SIZE + row * rowStride;

            for (let x = 0; x < width; x++) {
                const srcPixel = srcRowOffset + x * 4;
                const destPixel = destRowOffset + x * 3;
                const alpha = data[srcPixel + 3];

                if (alpha === 255) {
                    bytes[destPixel] = data[srcPixel + 2];
                    bytes[destPixel + 1] = data[srcPixel + 1];
                    bytes[destPixel + 2] = data[srcPixel];
                } else {
                    // Composite transparent pixels onto white background since 24-bit BMP has no alpha
                    const alphaFactor = alpha / 255;
                    const inverseAlpha = 1 - alphaFactor;
                    bytes[destPixel] = Math.round(data[srcPixel + 2] * alphaFactor + 255 * inverseAlpha);
                    bytes[destPixel + 1] = Math.round(data[srcPixel + 1] * alphaFactor + 255 * inverseAlpha);
                    bytes[destPixel + 2] = Math.round(data[srcPixel] * alphaFactor + 255 * inverseAlpha);
                }
            }
        }

        return bytes;
    }

    private normilizeFileName(fileName: string, extention: string) {
        const trimmed = fileName.trim();
        return trimmed.toLocaleLowerCase().endsWith("." + extention) ? trimmed : trimmed + "." + extention;
    }

    private async saveBlob(blob: Blob, fileName: string, mimeType: string, extension: string): Promise<void> {
        const showSaveFilePicker = (window as SaveFilePickerWindow).showSaveFilePicker;
        if (!showSaveFilePicker) {
            this.downloadBlob(blob, fileName);
            return;
        }

        try {
            const handle = await showSaveFilePicker({
                suggestedName: fileName,
                types: [{ description: `${extension.slice(1).toUpperCase()} Image`, accept: { [mimeType]: [extension] } }],
            });
            const writable = await handle.createWritable();
            await writable.write(blob);
            await writable.close();
        } catch (error) {
            if (error instanceof DOMException && error.name === "AbortError") return;
            throw error;
        }
    }

    private downloadBlob(blob: Blob, fileName: string): void {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        link.click();
        URL.revokeObjectURL(url);
    }
}

