import type { FC } from "react";
import Barcode from "react-barcode";

interface barcode {
    codes: string | undefined;
}

const BarcodeLine: FC<barcode> = ({codes}) => {
    return (
        <>
            <Barcode value={codes} />
        </>
    );
};

export default BarcodeLine;
