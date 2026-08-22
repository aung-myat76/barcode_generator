import React, { useRef, useState, type ReactNode } from "react";
import BarcodeLine from "./BarcodeLine";

const Single = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [barcode, setBarcode] = useState<string>("");
    // let barcode: ReactNode | undefined;

    const generatorBarcode = () => {
        setBarcode(inputRef.current!.value);
    };

    return (
        <div>
            <div>
                <h1>Single Barcode</h1>
            </div>
            <div>
                <input
                    ref={inputRef}
                    onChange={(e) => (inputRef.current!.value = e.target.value)}
                    type="number"
                />
                <button onClick={generatorBarcode}>Generate</button>
            </div>
            {barcode && <BarcodeLine codes={barcode} />}
        </div>
    );
};

export default Single;
