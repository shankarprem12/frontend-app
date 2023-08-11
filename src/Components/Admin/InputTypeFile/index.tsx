import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { Box, FormHelperText } from "@mui/material";
import IosShareIcon from "@mui/icons-material/IosShare";
import DeleteTwoToneIcon from "@mui/icons-material/DeleteTwoTone";

import {
    typePdf,
    ACCEPT_IMAGE_TYPE,
    openSnackbarFunction,
} from "../../../global";
import AdminTooltip from "../AdminTooltip";
import { FileUploadLabel, ShowImagesDiv } from "./style";
import { AdminInputTypeFileInterface } from "./InputTypeFile";

function InputTypeFile({
    id,
    urls,
    errorMsg,
    register,
    isRequired,
    registerWith,
}: AdminInputTypeFileInterface) {
    const dispatch = useDispatch();
    const [imageUrlArray, setImageUrlArray] = useState<string[]>([]);
    const [pageNumber, setPageNumber] = useState<number>(1);

    pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

    const onDocumentLoadSuccess = () => {
        setPageNumber(1);
    };

    useEffect(() => {
        if (urls?.length) {
            setImageUrlArray(urls);
        }
    }, []);

    const handleDelete = () => {
        setImageUrlArray([]);
        // @ts-ignore
        document.getElementById(id).value = null;
    };

    const handleFileChange = (e: any) => {
        e.preventDefault();
        const allFiles = e.target.files;
        const maxSize = 1048580;

        if (!allFiles.length) return;

        for (let file of allFiles) {
            if (file.size > maxSize) {
                openSnackbarFunction(
                    dispatch,
                    "Maximum file size is 1MB",
                    "error"
                );
                e.target.value = null;
                return;
            }
        }

        if (allFiles.length > 2) {
            openSnackbarFunction(
                dispatch,
                "Maximum docs. upload limit is 2",
                "info"
            );
            e.target.value = null;
            if (!imageUrlArray.length) {
                setImageUrlArray([]);
                return;
            }
            setImageUrlArray(urls);
            return;
        }
        const arr = [];
        for (let element of allFiles) {
            if (element.type === typePdf) {
                arr.push(element);
            } else {
                arr.push(URL.createObjectURL(element));
            }
            URL.revokeObjectURL(element);
        }
        setImageUrlArray(arr);
    };

    return (
        <Box sx={{ marginTop: "0 !important" }}>
            {imageUrlArray.length ? (
                <ShowImagesDiv>
                    <div>
                        {imageUrlArray?.map((item: any) =>
                            typeof item !== "object" ? (
                                item.split(".").slice(-1)[0] === "pdf" ? (
                                    <Document
                                        key={item}
                                        file={item}
                                        onLoadSuccess={onDocumentLoadSuccess}
                                    >
                                        <Page pageNumber={pageNumber} />
                                    </Document>
                                ) : (
                                    <img
                                        key={item}
                                        src={item}
                                        alt="document-preview"
                                    />
                                )
                            ) : (
                                <Document
                                    key={item?.lastModified}
                                    file={item}
                                    onLoadSuccess={onDocumentLoadSuccess}
                                >
                                    <Page pageNumber={pageNumber} />
                                </Document>
                            )
                        )}
                    </div>

                    {imageUrlArray.length ? (
                        <AdminTooltip title="Delete">
                            <DeleteTwoToneIcon
                                sx={{
                                    color: "var(--color-primary)",
                                    cursor: "pointer",
                                    transition: "200ms ease all",
                                    ":hover": {
                                        color: "red",
                                    },
                                }}
                                fontSize="medium"
                                onClick={handleDelete}
                            />
                        </AdminTooltip>
                    ) : null}
                </ShowImagesDiv>
            ) : null}
            <FileUploadLabel
                isError={isRequired && !imageUrlArray.length}
                htmlFor={id}
            >
                Upload File
                <IosShareIcon sx={{ width: "1rem", margin: "-8px 0 0 5px" }} />
            </FileUploadLabel>
            <input
                style={{ display: "none" }}
                id={id}
                type="file"
                multiple
                accept={`${ACCEPT_IMAGE_TYPE}, application/pdf`}
                {...register(registerWith, {
                    required:
                        isRequired && !imageUrlArray.length ? true : false,
                    onChange: handleFileChange,
                })}
            />
            {isRequired && !imageUrlArray.length ? (
                <FormHelperText
                    sx={{
                        color: "var(--admin-mui-error)",
                        margin: "-7px 0 0 0",
                    }}
                >
                    {errorMsg}
                </FormHelperText>
            ) : null}
        </Box>
    );
}

export default InputTypeFile;
