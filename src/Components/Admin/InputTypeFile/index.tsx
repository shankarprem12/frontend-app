import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Box, FormHelperText } from "@mui/material";
import IosShareIcon from "@mui/icons-material/IosShare";
import DeleteTwoToneIcon from "@mui/icons-material/DeleteTwoTone";

import {
    typePdf,
    ACCEPT_IMAGE_TYPE,
    openSnackbarFunction,
} from "../../../global";
import pdf from "../../../Assets/pdf.webp";
import AdminTooltip from "../AdminTooltip";
import { FileUploadLabel, ShowImagesDiv } from "./style";
import { AdminInputTypeFileInterface } from "./InputTypeFile";

function InputTypeFile({
    id,
    urls,
    isError,
    trigger,
    errorMsg,
    register,
    isRequired,
    clearErrors,
    registerWith,
}: AdminInputTypeFileInterface) {
    const dispatch = useDispatch();
    const [imageUrlArray, setImageUrlArray] = useState<string[]>([]);

    useEffect(() => {
        if (urls.length) {
            const arr = arrangeItemsInArray();
            setImageUrlArray(arr);
            // if (clearErrors) {
            //     setTimeout(() => {
            //         clearErrors(registerWith);
            //     }, 5);
            // }
        }
    }, []);

    // useEffect(() => {
    //     if (isRequired) {
    //         if (!imageUrlArray.length) trigger(registerWith);
    //         else clearErrors(registerWith);
    //     }
    // }, [imageUrlArray.length]);

    const arrangeItemsInArray = () => {
        const arr: string[] = [];
        urls.forEach((item: any) => {
            const fileType = item.split(".").slice(-1)[0];
            if (fileType === "pdf") {
                arr.push(typePdf);
            } else {
                arr.push(item);
            }
        });
        return arr;
    };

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

        for (let i = 0; i < allFiles.length; i++) {
            const file = allFiles[i];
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
            const initialArray = arrangeItemsInArray();
            setImageUrlArray(initialArray);
            return;
        }
        const arr = [];
        for (let i = 0; i < allFiles.length; i++) {
            const element = allFiles[i];
            if (element.type === typePdf) {
                arr.push(typePdf);
                continue;
            }
            arr.push(URL.createObjectURL(element));
        }
        setImageUrlArray(arr);
    };

    return (
        <Box sx={{ marginTop: "0 !important" }}>
            {imageUrlArray.length ? (
                <ShowImagesDiv>
                    <div>
                        {imageUrlArray?.map((item: string, index: number) => {
                            const src = item === typePdf ? pdf : item;
                            return (
                                <span key={index}>
                                    <img src={src} alt="document-preview" />
                                </span>
                            );
                        })}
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
                    // required: !urls.length
                    //     ? errorMsg
                    //     : !imageUrlArray.length
                    //     ? errorMsg
                    //     : false,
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
