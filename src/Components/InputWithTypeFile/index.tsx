import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

import { Box } from "@mui/material";
import DeleteTwoToneIcon from "@mui/icons-material/DeleteTwoTone";
import DownloadForOfflineIcon from "@mui/icons-material/DownloadForOffline";

import TooltipCustom from "../Tooltip";
import { SelectorInterface } from "../..";
import UserRoles from "../../utils/UserRoles";
import { StyledInputDiv } from "../../Style/style";
import { InputFileInterface } from "./InputWithTypeFile";
import {
    FileInput,
    InputFileLabel,
    PreviewImageDiv,
    InputFileContainerSpan,
} from "./style";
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
    const [beforeContent, setBeforeContent] = useState<string>("");
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [showDocDownloadButton, setShowDocDownloadButton] =
        useState<boolean>(false);

    const isCoach = selector.authSlice.userType === UserRoles.COACH;
    pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

    const onDocumentLoadSuccess = () => {
        setPageNumber(1);
    };

    useEffect(() => {
        setShowDocDownloadButton(true);
    }, []);

    useEffect(() => {
        if (!imageUrlArray?.length) {
            trigger(registerWith);
            setBeforeContent("No file available");
        } else if (imageUrlArray?.length === 1) {
            setBeforeContent("1 file available");
        } else {
            setBeforeContent(`${imageUrlArray?.length} files available`);
        }
    }, [imageUrlArray]);

    useEffect(() => {
        if (urls?.length) {
            setImageUrlArray(urls);
            setTimeout(() => {
                clearErrors(registerWith);
            }, 5);
        }
    }, []);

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
        setShowDocDownloadButton(false);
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

            {imageUrlArray.length ? (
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
                                                      textDecoration:
                                                          "underline",
                                                  },
                                              }}
                                              key={item}
                                          >
                                              <span
                                                  className="docs-span"
                                                  style={{ width: "100%" }}
                                              >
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

                                                      {showDocDownloadButton && (
                                                          <TooltipCustom
                                                              title="Download"
                                                              placement="bottom"
                                                          >
                                                              <DownloadForOfflineIcon color="action" />
                                                          </TooltipCustom>
                                                      )}
                                                  </a>
                                              </span>
                                          </Box>
                                      ) : (
                                          <span
                                              className="docs-span"
                                              key={item}
                                          >
                                              {showDocDownloadButton ? (
                                                  <a href={item}>
                                                      <img
                                                          src={item}
                                                          alt="document-preview"
                                                      />

                                                      <TooltipCustom
                                                          title="Download"
                                                          placement="bottom"
                                                      >
                                                          <DownloadForOfflineIcon color="action" />
                                                      </TooltipCustom>
                                                  </a>
                                              ) : (
                                                  <img
                                                      src={item}
                                                      alt="document-preview"
                                                  />
                                              )}
                                          </span>
                                      )
                                  ) : (
                                      <span className="docs-span" key={item}>
                                          <Document
                                              file={item}
                                              onLoadSuccess={
                                                  onDocumentLoadSuccess
                                              }
                                          >
                                              <Page pageNumber={pageNumber} />
                                          </Document>
                                      </span>
                                  )
                              )
                            : null}
                    </div>

                    {imageUrlArray.length ? (
                        <TooltipCustom title="Delete Document" placement="top">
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
                        </TooltipCustom>
                    ) : null}
                </PreviewImageDiv>
            ) : null}

            <InputFileContainerSpan content={beforeContent}>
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
            </InputFileContainerSpan>

            {id === "idProof" ? null : (
                <p className="invalid_form_error">{errors}</p>
            )}
        </StyledInputDiv>
    );
}

export default InputWithTypeFile;
