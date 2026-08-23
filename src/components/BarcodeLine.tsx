import type { FC } from "react";
import Barcode from "react-barcode";

interface barcode {
    codes: string | undefined;
}

const BarcodeLine: FC<barcode> = ({ codes }) => {
    return <>{codes && <Barcode width={2} height={100} value={codes} />}</>;
};

export default BarcodeLine;
