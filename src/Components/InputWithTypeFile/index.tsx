import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";

import pdf from "../../Assets/pdf.webp";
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

    useEffect(() => {
        if (urls.length) setImageUrlArray(urls);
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
        for (let i = 0; i < allFiles.length; i++) {
            const element = allFiles[i];
            if (element.type === "application/pdf") {
                arr.push(element.type);
                continue;
            }
            arr.push(URL.createObjectURL(element));
        }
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
                    ? imageUrlArray.map((item: string) => {
                          const src = item === "application/pdf" ? pdf : item;
                          return (
                              <span key={item}>
                                  <img src={src} alt="document-preview" />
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
            />
            {id === "idProof" ? null : (
                <p className="invalid_form_error">{errors}</p>
            )}
        </StyledInputDiv>
    );
}

export default InputWithTypeFile;
