import "./App.css";

import React, { useState } from "react";
import Single from "./components/Single";
import Serial from "./components/Serial";
import Image from "./components/Image";

type MethodType = "single" | "serial" | "image";

const App = () => {
    const [method, setMethod] = useState<MethodType>("single");
    return (
        <div className="barcode-generator">
            <div className="generator-header">
                <h1>Barcode Generator</h1>
            </div>

            <div className="tab-group">
                <button
                    className={`tab-btn ${method === "single" ? "active" : ""}`}
                    onClick={() => setMethod("single")}>
                    Single
                </button>
                <button
                    className={`tab-btn ${method === "serial" ? "active" : ""}`}
                    onClick={() => setMethod("serial")}>
                    Serial
                </button>
                <button
                    className={`tab-btn ${method === "image" ? "active" : ""}`}
                    onClick={() => setMethod("image")}>
                    Image
                </button>
            </div>

            <div className="generator-content">
                {method === "single" && <Single />}
                {method === "serial" && <Serial />}
                {method === "image" && <Image />}
            </div>
        </div>
    );
};

export default App;
