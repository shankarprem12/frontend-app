import { useState } from "react";
import { useSelector } from "react-redux";

import { SelectorInterface } from "../..";
import { DropDownStyledDiv } from "./style";
import ChipsContainer from "../ChipsContainer";
import { DropDownPropsInterface } from "./DropDown";
import selectArrowDown from "../../Assets/selectArrowDown.svg";

function DropDown({
    array,
    errors,
    label,
    errorMsg,
    register,
    onClickFunc,
    registerWith,
}: DropDownPropsInterface) {
    const [show, setShow] = useState(false);
    const selector = useSelector((store: SelectorInterface) => store);

    const chipsArray = selector.selectOptionSlice.array;
    const lastElement = chipsArray.slice(-1)[0];

    return (
        <>
            <DropDownStyledDiv errors={errors}>
                <label>{label}</label>
                <ChipsContainer />
                <div className="select-type-input">
                    <input
                        onClick={() => setShow(!show)}
                        onKeyDown={() => {
                            return;
                        }}
                        value={lastElement ? lastElement?.name : ""}
                        {...register(registerWith, {
                            required: errorMsg,
                        })}
                    />
                    <img
                        onClick={() => setShow(!show)}
                        src={selectArrowDown}
                        alt="drop-arrow"
                    />
                </div>

                {show ? (
                    <div className="dropdown-list">
                        {array.length ? (
                            array?.map((item: any) => (
                                <p
                                    key={item._id}
                                    id={item._id}
                                    onClick={(e) => onClickFunc(e)}
                                >
                                    {item.name}
                                </p>
                            ))
                        ) : (
                            <p>Loading...</p>
                        )}
                    </div>
                ) : null}
            </DropDownStyledDiv>
        </>
    );
}

export default DropDown;
