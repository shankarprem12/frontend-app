import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import DownloadForOfflineIcon from "@mui/icons-material/DownloadForOffline";

import { AnchorTag } from "./style";
import AdminTooltip from "../AdminTooltip";
import { docsImageStyle } from "../../../Style/style";

function UserDocsImgContainer({ item }: { item: string }) {
    pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [showDocDownloadButton, setShowDocDownloadButton] =
        useState<boolean>(false);

    const arr = item?.split(".");
    const isItemPdf = arr.slice(-1)[0] === "pdf";

    const onDocumentLoadSuccess = () => {
        setPageNumber(1);
        setShowDocDownloadButton(true);
    };

    return isItemPdf ? (
        <AnchorTag href={item}>
            <Document file={item} onLoadSuccess={onDocumentLoadSuccess}>
                <Page pageNumber={pageNumber} />
            </Document>
            {showDocDownloadButton && (
                <AdminTooltip title="Download">
                    <DownloadForOfflineIcon
                        color="action"
                        sx={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                        }}
                    />
                </AdminTooltip>
            )}
        </AnchorTag>
    ) : (
        <img style={docsImageStyle} src={item} />
    );
}

export default UserDocsImgContainer;
