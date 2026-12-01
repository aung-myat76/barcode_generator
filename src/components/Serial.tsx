import { useRef, useState } from "react";
import BarcodeLine from "./BarcodeLine";

const Serial = () => {
    const prefixRef = useRef<HTMLInputElement>(null);
    const startRef = useRef<HTMLInputElement>(null);
    const endRef = useRef<HTMLInputElement>(null);
    const increaseByRef = useRef<HTMLInputElement>(null);

    const [barcodes, setBarcodes] = useState<string[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : barcodes.length - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev < barcodes.length - 1 ? prev + 1 : 0));
    };

    const generatorBarcode = () => {
        setBarcodes([]);
        setcurrentIndex(0);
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
            console.log(c, subfix, value);
            if (subfix <= +end) {
                codes.push(c);
            }
        });

        setBarcodes(codes);
    };

    return (
        <div className="serial-container">
            <div className="serial-header">
                <h2>Serial Barcode</h2>
            </div>

            <div className="form-grid">
                <div className="input-group">
                    <label>Prefix</label>
                    <input
                        ref={prefixRef}
                        onChange={(e) =>
                            (prefixRef.current!.value = e.target.value)
                        }
                        placeholder="Prefix"
                        type="number"
                        className="barcode-input"
                    />
                </div>

                <div className="input-group">
                    <label>Start</label>
                    <input
                        ref={startRef}
                        onChange={(e) =>
                            (startRef.current!.value = e.target.value)
                        }
                        type="number"
                        placeholder="Start"
                        className="barcode-input"
                    />
                </div>

                <div className="input-group">
                    <label>End</label>
                    <input
                        ref={endRef}
                        onChange={(e) =>
                            (endRef.current!.value = e.target.value)
                        }
                        type="number"
                        placeholder="End"
                        className="barcode-input"
                    />
                </div>

                <div className="input-group">
                    <label>Increase By</label>
                    <input
                        ref={increaseByRef}
                        onChange={(e) =>
                            (increaseByRef.current!.value = e.target.value)
                        }
                        type="number"
                        placeholder="Increase by"
                        className="barcode-input"
                    />
                </div>
            </div>

            <button
                className="submit-btn full-width"
                onClick={generatorBarcode}>
                Generate
            </button>

            {/* Carousel Display */}
            {barcodes.length > 0 && (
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
            )}
        </div>
    );
};

export default Serial;
