import { useRef, useState } from "react";
import BarcodeLine from "./BarcodeLine";

const Single = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [barcode, setBarcode] = useState<string>("");

    const generatorBarcode = () => {
        setBarcode(inputRef.current!.value);
    };

    return (
        <div className="single-generator">
            <div className="single-header">
                <h2>Single Barcode</h2>
            </div>

            <div className="input-group">
                <input
                    ref={inputRef}
                    onChange={(e) => (inputRef.current!.value = e.target.value)}
                    type="number"
                    placeholder="Enter numbers..."
                    className="barcode-input"
                />
                <button className="submit-btn" onClick={generatorBarcode}>
                    Generate
                </button>
            </div>

            {barcode && (
                <div className="barcode-preview">
                    <BarcodeLine codes={barcode} />
                </div>
            )}
        </div>
    );
};

export default Single;
