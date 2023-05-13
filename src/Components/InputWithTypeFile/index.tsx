import { useEffect, useState } from "react";
import { FileInput } from "./style";
import { StyledInputDiv } from "../../Style/style";
import { InputFileInterface } from "./InputWithTypeFile";
import { openSnackbarFunction } from "../../global";
import { useDispatch } from "react-redux";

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
            arr.push(URL.createObjectURL(element));
        }
        setImageUrlArray(arr);
    };

    useEffect(() => {
        if (urls.length) setImageUrlArray(urls);
    }, []);

    return (
        <StyledInputDiv error={errors}>
            {imageUrlArray.length
                ? imageUrlArray.map((item: string) => (
                      <img key={item} src={item} alt="document-preview" />
                  ))
                : null}
            <label className="label_for_input" htmlFor={id}>
                {label}
            </label>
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
