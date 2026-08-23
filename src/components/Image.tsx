import React, { useRef, useState } from "react";
import imageCompression from "browser-image-compression";
// import Tesseract from "tesseract.js";
import BarcodeLine from "./BarcodeLine";
import compressImageUnder1MB from "../util/compressedImage";

const options = {
    maxSizeMB: 0.5, // Target max size under 1MB
    maxWidthOrHeight: 1920, // Keep image clear enough for OCR
    useWebWorker: true
};

const Image = () => {
    const fileRef = useRef<HTMLInputElement>(null);
    const [numbers, setNumbers] = useState<string[]>([]);

    // const handleUpload = async (e: Event) => {
    //     const file = e.target.files[0];
    //     if (!file) return;

    //     const {
    //         data: { text }
    //     } = await Tesseract.recognize(file, "eng");
    //     const cleanNumbers = text.replace(/[^0-9]/g, "");
    //     // const cleanNumbers = text;
    //     const t = cleanNumbers.split("110");
    //     console.log(text, cleanNumbers, t);

    //     setData(cleanNumbers);
    // };

    const handleUpload = async (
        e: ChangeEvent<HTMLInputElement>
    ): Promise<void> => {
        const file = e.target.files?.[0];
        if (!file) return;

        setNumbers([]);

        const formData = new FormData();
        const apikey = import.meta.env.VITE_ORC_API;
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

            // Extract all 10-digit numbers starting with 110
            const matches = rawText.match(/\b110\d{7}\b/g) || [];
            setNumbers(Array.from(new Set(matches)));
            console.log(numbers, matches);
        } catch (err) {
            console.error("OCR Error:", err);
        }
    };
    return (
        <div>
            <div>
                <h1>Image Barcode</h1>
            </div>
            <div>
                <input
                    ref={fileRef}
                    accept="image/*"
                    onChange={handleUpload}
                    type="file"
                />
                {/* <button onClick={generatorBarcode}>Generate</button> */}
            </div>
            {/* {barcode && <BarcodeLine codes={barcode} />} */}
            {numbers.length > 0 &&
                numbers.map((barcode) => (
                    <BarcodeLine key={barcode} codes={barcode} />
                ))}
        </div>
    );
};

export default Image;
