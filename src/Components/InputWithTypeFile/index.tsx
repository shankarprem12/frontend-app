import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";

import pdf from "../../Assets/pdf.webp";
import close from "../../Assets/close.svg";
import { openSnackbarFunction } from "../../global";
import { StyledInputDiv } from "../../Style/style";
import { FileInput, PreviewImageDiv } from "./style";
import { InputFileInterface } from "./InputWithTypeFile";

function InputWithTypeFile({
    id,
    urls,
    label,
    errors,
    errorMsg,
    register,
    registerWith,
}: InputFileInterface) {
    const dispatch = useDispatch();
    const [imageUrlArray, setImageUrlArray] = useState<string[]>([]);
    const [fileArray, setFileArray] = useState<any[]>([]);

    useEffect(() => {
        if (urls.length) {
            const arr: string[] = [];
            urls.forEach((item) => {
                const a = item.split(".").slice(-1)[0];
                if (a === "pdf") {
                    arr.push("application/pdf");
                } else {
                    arr.push(item);
                }
            });
            setImageUrlArray(arr);
        }
    }, []);

    const handleFileChange = (e: any) => {
        e.preventDefault();
        const allFiles = e.target.files;
        const arr = [];
        if (allFiles.length > 2) {
            openSnackbarFunction(dispatch, "Mamimum upload limit is 2", "info");
            e.target.value = null;
            return;
        }
        setFileArray((prev) => [...prev, ...allFiles]);
        for (let i = 0; i < allFiles.length; i++) {
            const element = allFiles[i];
            if (element.type === "application/pdf") {
                arr.push("application/pdf");
                continue;
            }
            arr.push(URL.createObjectURL(element));
        }
        setImageUrlArray(arr);
    };

    const handleDelete = (index: number) => {
        const arr = [...imageUrlArray];
        arr.splice(index, 1);
        setImageUrlArray(arr);
    };

    return (
        <StyledInputDiv error={errors}>
            <label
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
            </label>
            <PreviewImageDiv>
                {imageUrlArray.length
                    ? imageUrlArray.map((item: string, index: number) => {
                          const src = item === "application/pdf" ? pdf : item;
                          return (
                              <span key={index}>
                                  <img src={src} alt="document-preview" />
                                  <img
                                      src={close}
                                      alt="delete"
                                      onClick={() => handleDelete(index)}
                                  />
                              </span>
                          );
                      })
                    : null}
            </PreviewImageDiv>
            <FileInput
                id={id}
                type="file"
                multiple
                accept="image/png, image/jpeg, application/pdf"
                {...register(registerWith, {
                    required: !urls.length ? errorMsg : false,
                    onChange: (e: any) => handleFileChange(e),
                })}
                value={urls.length ? "" : imageUrlArray}
            />
            {id === "idProof" ? null : (
                <p className="invalid_form_error">{errors}</p>
            )}
        </StyledInputDiv>
    );
}

export default InputWithTypeFile;
