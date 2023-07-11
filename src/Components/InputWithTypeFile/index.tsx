import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import DeleteTwoToneIcon from "@mui/icons-material/DeleteTwoTone";

import TooltipCustom from "../Tooltip";
import pdf from "../../Assets/pdf.webp";
import { SelectorInterface } from "../..";
import UserRoles from "../../utils/UserRoles";
import { StyledInputDiv } from "../../Style/style";
import { InputFileInterface } from "./InputWithTypeFile";
import { FileInput, InputFileLabel, PreviewImageDiv } from "./style";
import { ACCEPT_IMAGE_TYPE, openSnackbarFunction, typePdf } from "../../global";

function InputWithTypeFile({
    id,
    urls,
    label,
    errors,
    trigger,
    errorMsg,
    register,
    clearErrors,
    registerWith,
}: InputFileInterface) {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const [imageUrlArray, setImageUrlArray] = useState<string[]>([]);
    const [showButton, setShowButton] = useState<string>("");

    const isCoach = selector.authSlice.userType === UserRoles.COACH;

    useEffect(() => {
        if (!imageUrlArray.length) trigger(registerWith);
    }, [imageUrlArray]);

    useEffect(() => {
        if (urls.length) {
            const arr = arrangeItemsInArray();
            setImageUrlArray(arr);
            setTimeout(() => {
                clearErrors(registerWith);
            }, 5);
        }
    }, []);

    const arrangeItemsInArray = () => {
        const arr: string[] = [];
        urls.forEach((item) => {
            const fileType = item.split(".").slice(-1)[0];
            if (fileType === "pdf") {
                arr.push(typePdf);
            } else {
                arr.push(item);
            }
        });
        return arr;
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
            const initialArray = arrangeItemsInArray();
            setImageUrlArray(initialArray);
            return;
        }
        const arr = [];
        for (let element of allFiles) {
            // for (let i = 0; i < allFiles.length; i++) {
            // const element = allFiles[i];
            if (element.type === typePdf) {
                arr.push(typePdf);
                continue;
            }
            arr.push(URL.createObjectURL(element));
        }
        setImageUrlArray(arr);
    };

    const handleDelete = () => {
        setImageUrlArray([]);
        // @ts-ignore
        document.getElementById(id).value = null;
    };

    return (
        <StyledInputDiv error={errors}>
            <InputFileLabel
                className="label_for_input"
                htmlFor={id}
                style={{
                    display:
                        label === "Pan Card" ||
                        label === "Vaccination Certificate" ||
                        label === "Academic Certificate"
                            ? "block"
                            : "none",
                }}
            >
                {label}
                {label === "Vaccination Certificate" && isCoach ? (
                    <span className="optional">OPTIONAL</span>
                ) : null}
            </InputFileLabel>
            <PreviewImageDiv
                onMouseEnter={() => setShowButton(id)}
                onMouseLeave={() => setShowButton("")}
            >
                <div>
                    {imageUrlArray.length
                        ? imageUrlArray.map((item: string, index: number) => {
                              const src = item === typePdf ? pdf : item;
                              return (
                                  <span key={item}>
                                      <img src={src} alt="document-preview" />
                                  </span>
                              );
                          })
                        : null}
                </div>
                {imageUrlArray.length ? (
                    <TooltipCustom
                        title="Delete Document"
                        placement="top"
                        children={
                            <DeleteTwoToneIcon
                                sx={{
                                    color: "var(--color-primary)",
                                    cursor: "pointer",
                                    transition: "200ms ease all",
                                    opacity: showButton === id ? 1 : 0,
                                    visibility:
                                        showButton === id
                                            ? "visible"
                                            : "hidden",
                                    ":hover": {
                                        color: "red",
                                    },
                                }}
                                fontSize="medium"
                                onClick={handleDelete}
                            />
                        }
                    />
                ) : null}
            </PreviewImageDiv>
            <FileInput
                id={id}
                type="file"
                multiple
                accept={`${ACCEPT_IMAGE_TYPE}, application/pdf`}
                {...register(registerWith, {
                    required:
                        !urls.length || !imageUrlArray.length
                            ? errorMsg
                            : false,
                    // required: !urls.length
                    //     ? errorMsg
                    //     : !imageUrlArray.length
                    //     ? errorMsg
                    //     : false,
                    onChange: (e: any) => handleFileChange(e),
                })}
            />
            {id === "idProof" ? null : (
                <p className="invalid_form_error">{errors}</p>
            )}
        </StyledInputDiv>
    );
}

export default InputWithTypeFile;
