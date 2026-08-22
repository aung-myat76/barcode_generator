import "./App.css";

import React, { useState } from "react";
import Single from "./components/Single";
import Serial from "./components/Serial";
import Image from "./components/Image";

type MethodType = "single" | "serial" | "image";

const App = () => {
    const [method, setMethod] = useState<MethodType>("single");
    return (
        <div>
            <div>
                <button onClick={() => setMethod("single")}>Single</button>
                <button onClick={() => setMethod("serial")}>Serial</button>
                <button onClick={() => setMethod("image")}>Image</button>
            </div>
            {method === "single" && <Single />}
            {method === "serial" && <Serial />}
            {method === "image" && <Image />}
        </div>
    );
};

export default App;
