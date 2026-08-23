import React, { useEffect, useRef, useState } from "react";
import BarcodeLine from "./BarcodeLine";

const Serial = () => {
    const prefixRef = useRef<HTMLInputElement>(null);
    const startRef = useRef<HTMLInputElement>(null);
    const endRef = useRef<HTMLInputElement>(null);
    const increaseByRef = useRef<HTMLInputElement>(null);

    const [barcodes, setBarcodes] = useState<string[]>([]);

    const generatorBarcode = () => {
        setBarcodes([]);
        const codes: string[] = [];
        const len = +endRef.current!.value - +startRef.current!.value;
        const prefix = prefixRef.current?.value;
        const start = startRef.current!.value;
        const end = endRef.current!.value;
        const increaseBy = increaseByRef.current!.value;
        Array.from({ length: len + 1 }, (value, index) => {
            const inc = +increaseBy * +index;
            const subfix = +start + +inc;
            const c = `${prefix}${subfix}`;
            console.log(c, subfix);
            if (subfix <= +end) {
                codes.push(c);
            }
        });

        setBarcodes(codes);
    };

    return (
        <div>
            <div>
                <h1>Serial Barcode</h1>
            </div>
            <div>
                <input
                    ref={prefixRef}
                    onChange={(e) =>
                        (prefixRef.current!.value = e.target.value)
                    }
                    placeholder="Prefix"
                    type="number"
                />
                <input
                    ref={startRef}
                    onChange={(e) => (startRef.current!.value = e.target.value)}
                    type="number"
                    placeholder="start"
                />
                <input
                    ref={endRef}
                    onChange={(e) => (endRef.current!.value = e.target.value)}
                    type="number"
                    placeholder="end"
                />
                <input
                    ref={increaseByRef}
                    onChange={(e) =>
                        (increaseByRef.current!.value = e.target.value)
                    }
                    type="number"
                    placeholder="increase by"
                />
                <button onClick={generatorBarcode}>Generate</button>
            </div>
            {barcodes.length > 0 &&
                barcodes.map((barcode) => (
                    <BarcodeLine key={barcode} codes={barcode} />
                ))}
        </div>
    );
};

export default Serial;
