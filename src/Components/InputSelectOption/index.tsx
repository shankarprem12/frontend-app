import { StyledSelectDiv } from "./style";
import { SelectOptionInterface } from "./InputSelectOption";
import { SelectOptionChipsInterface } from "../ChipsContainer/ChipsContainer";

function InputSelectOption({
    array,
    label,
    errors,
    errorMsg,
    register,
    isRequired,
    registerWith,
}: SelectOptionInterface)
{
    const sportsArray = (array:any[])=>{
       return (
            array ? (
                array.map((item: SelectOptionChipsInterface) => (
                    <option
                        key={item._id}
                        id={item._id}
                        value={item.name}
                    >
                        {item.name}
                    </option>
                ))
            ) : (
                <option>Loading...</option>
            )
        )
    }
    return (
        <StyledSelectDiv error={errors}>
            <label>{label}</label>
            <div>
                <select
                    {...register(registerWith, {
                        required: isRequired ? errorMsg : false,
                    })}
                    defaultValue=""
                >
                    {label !== "Bank Name" && <option disabled></option>}
                    {label === "select sports" ? (
                        sportsArray(array)
                        // array ? (
                        //     array.map((item: SelectOptionChipsInterface) => (
                        //         <option
                        //             key={item._id}
                        //             id={item._id}
                        //             value={item.name}
                        //         >
                        //             {item.name}
                        //         </option>
                        //     ))
                        // ) : (
                        //     <option>Loading...</option>
                        // )
                    ) :
                     (
                        array?.map((item: string) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))
                    )
                    }
                </select>
                {errors && <p className="invalid_form_error">{errorMsg}</p>}
            </div>
        </StyledSelectDiv>
    );
}

export default InputSelectOption;
