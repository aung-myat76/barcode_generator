import { useRef, useState, type ChangeEvent } from "react";
// import Tesseract from "tesseract.js";
import BarcodeLine from "./BarcodeLine";
import compressImageUnder1MB from "../util/compressedImage";

const Image = () => {
    const fileRef = useRef<HTMLInputElement>(null);
    const startWithRef = useRef<HTMLInputElement>(null);
    const [barcodes, setbarcodes] = useState<string[]>([]);
    const [fileName, setFileName] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const [currentIndex, setCurrentIndex] = useState(0);

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : barcodes.length - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev < barcodes.length - 1 ? prev + 1 : 0));
    };

    const handleUpload = async (
        e: ChangeEvent<HTMLInputElement>
    ): Promise<void> => {
        setbarcodes([]);
        setFileName("");
        setCurrentIndex(0);
        const file = e.target.files?.[0];
        if (!file) return;
        if (e.target.files && e.target.files[0]) {
            setFileName(e.target.files[0].name);
        } else {
            setFileName("");
        }

        const formData = new FormData();
        const apikey = import.meta.env.VITE_ORC_API;
        setIsLoading(true);
        const compressedFile = await compressImageUnder1MB(file);

        console.log(apikey);

        formData.append("file", compressedFile, "scanned_image.jpg");
        formData.append("apikey", apikey); // 'helloworld' works for testing; register for a free API key for production
        formData.append("language", "eng");
        formData.append("isTable", "true"); // Optimized for grid/table interfaces like SAP

        try {
            const response = await fetch("https://api.ocr.space/parse/image", {
                method: "POST",
                body: formData
            });

            const data = await response.json();
            const rawText: string = data.ParsedResults?.[0]?.ParsedText || "";

            // Extract all 10-digit barcodes starting with specify number
            const startWith = startWithRef.current!.value;
            const regex = new RegExp(`\\b${startWith}\\d{7}\\b`, "g");

            const matches = rawText.match(regex) || [];
            setbarcodes(Array.from(new Set(matches)));
            console.log(barcodes, matches);
        } catch (err) {
            console.error("OCR Error:", err);
        } finally {
            setIsLoading(false);
        }
    };
    return (
        <div className="image-barcode-container">
            <div className="image-header">
                <h2>Image Barcode</h2>
            </div>
            {/* Upload Dropzone */}
            <div className="upload-box">
                <div className="input-control">
                    <label htmlFor="startwith">Start with this 3 number</label>
                    <input
                        id="startwith"
                        ref={startWithRef}
                        defaultValue={110}
                        maxLength={3}
                        onChange={(e) =>
                            (startWithRef.current!.value = e.target.value)
                        }
                        type="number"
                        className="barcode-input"
                    />
                </div>
                <input
                    ref={fileRef}
                    accept="image/*"
                    onChange={handleUpload}
                    type="file"
                    id="barcode-image-input"
                    className="file-input-hidden"
                />
                <label
                    htmlFor="barcode-image-input"
                    className="file-upload-label">
                    <span className="upload-icon">&#128194;</span>
                    <span className="upload-text">
                        {fileName
                            ? fileName
                            : "Choose an image or drop it here"}
                    </span>
                    <span className="upload-btn-text">Browse File</span>
                </label>
            </div>
            {/* Scroll Snap Carousel View for Processed Barcodes */}
            {!isLoading && barcodes.length > 0 && (
                <div className="carousel-wrapper">
                    <div className="carousel-counter">
                        Barcode {currentIndex + 1} of {barcodes.length}
                    </div>

                    <div className="carousel-display">
                        <div className="barcode-card">
                            <BarcodeLine
                                key={barcodes[currentIndex]}
                                codes={barcodes[currentIndex]}
                            />
                        </div>
                    </div>

                    {/* Dots Indicator */}
                    <div className="carousel-indicators">
                        {barcodes.map((_, index) => (
                            <button
                                key={index}
                                className={`indicator-dot ${index === currentIndex ? "active" : ""}`}
                                onClick={() => setCurrentIndex(index)}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                    <div className="carousel-actions">
                        <button
                            className="carousel-nav-btn prev"
                            onClick={handlePrev}
                            aria-label="Previous">
                            &#10094;
                        </button>
                        <button
                            className="carousel-nav-btn next"
                            onClick={handleNext}
                            aria-label="Next">
                            &#10095;
                        </button>
                    </div>
                </div>
            )}{" "}
            {isLoading && <p className="loading">Loading...</p>}
        </div>
    );
};

export default Image;
