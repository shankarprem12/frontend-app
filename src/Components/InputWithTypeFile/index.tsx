import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import DeleteTwoToneIcon from "@mui/icons-material/DeleteTwoTone";
import { Box, FormHelperText } from "@mui/material";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

import TooltipCustom from "../Tooltip";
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
    // const [numPages, setNumPages] = useState(null);
    const [pageNumber, setPageNumber] = useState(1);

    const isCoach = selector.authSlice.userType === UserRoles.COACH;
    pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

    /* TO PREVENT RIGHT CLICK ON SCREEN */
    // document.addEventListener("contextmenu", (event) => {
    //     event.preventDefault();
    // });

    // const changePage = (offset: number) => {
    //     setPageNumber((prevPageNumber) => prevPageNumber + offset);
    // };
    // const previousPage = () => changePage(-1);
    // const nextPage = () => changePage(1);

    const onDocumentLoadSuccess = ({ numPages }: any) => {
        // setNumPages(numPages);
        setPageNumber(1);
    };

    useEffect(() => {
        if (!imageUrlArray.length) trigger(registerWith);
    }, [imageUrlArray]);

    useEffect(() => {
        if (urls.length) {
            setImageUrlArray(urls);
            setTimeout(() => {
                clearErrors(registerWith);
            }, 5);
        }
    }, []);

    // const arrangeItemsInArray = () => {
    //     const arr: string[] = [];
    //     urls.forEach((item) => {
    //         const fileType = item.split(".").slice(-1)[0];
    //         if (fileType === "pdf") {
    //             arr.push(typePdf);
    //         } else {
    //             arr.push(item);
    //         }
    //     });
    //     return arr;
    // };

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
                        ? imageUrlArray.map((item: any) =>
                              typeof item !== "object" ? (
                                  item.split(".").slice(-1)[0] === "pdf" ? (
                                      <Box
                                          sx={{
                                              width: "35%",
                                              "&:hover": {
                                                  color: "var(--color-primary)",
                                                  textDecoration: "underline",
                                              },
                                          }}
                                          key={item}
                                      >
                                          <span style={{ width: "100%" }}>
                                              <a href={item}>
                                                  <Document
                                                      file={item}
                                                      onLoadSuccess={
                                                          onDocumentLoadSuccess
                                                      }
                                                  >
                                                      <Page
                                                          pageNumber={
                                                              pageNumber
                                                          }
                                                      />
                                                  </Document>
                                              </a>
                                          </span>
                                          <FormHelperText
                                              sx={{
                                                  fontSize: "0.6rem",
                                                  whiteSpace: "nowrap",
                                                  color: "var(--color-primary)",
                                                  textAlign: "center",

                                                  "@media (max-width: 465px)": {
                                                      whiteSpace: "normal",
                                                  },

                                                  "&:before": {
                                                      content: "'*'",
                                                  },
                                              }}
                                          >
                                              Click image to download
                                          </FormHelperText>
                                      </Box>
                                  ) : (
                                      <span key={item}>
                                          <img
                                              src={item}
                                              alt="document-preview"
                                          />
                                      </span>
                                  )
                              ) : (
                                  <span key={item}>
                                      <Document
                                          file={item}
                                          onLoadSuccess={onDocumentLoadSuccess}
                                      >
                                          <Page pageNumber={pageNumber} />
                                      </Document>
                                  </span>
                              )
                          )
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
