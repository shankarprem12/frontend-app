import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { ClickAwayListener } from "@mui/base";

import { SelectorInterface } from "../..";
import { DropDownStyledDiv } from "./style";
import ChipsContainer from "../ChipsContainer";
import { DropDownPropsInterface } from "./DropDown";
import selectArrowDown from "../../Assets/selectArrowDown.svg";

function DropDown({
    dropdownOptions,
    errors,
    label,
    errorMsg,
    register,
    onClickFunc,
    registerWith,
}: DropDownPropsInterface) {
    const ref = useRef(null);
    const selector = useSelector((store: SelectorInterface) => store);

    const [show, setShow] = useState(false);
    const [value, setValue] = useState<string>("");

    const chipsArray = selector.selectOptionSlice.array;

    useEffect(() => {
        const lastElement = chipsArray.slice(-1)[0];
        setValue(lastElement ? lastElement?.name : "");
    }, [chipsArray]);

    return (
        <>
            <DropDownStyledDiv errors={errors} ref={ref}>
                <label>{label}</label>
                <ChipsContainer />
                <div
                    className="select-type-input"
                    onClick={() => setShow((prev) => !prev)}
                >
                    <input
                        autoComplete="off"
                        onKeyDown={() => {
                            return;
                        }}
                        value={value}
                        {...register(registerWith, {
                            required: errorMsg,
                        })}
                    />
                    <img src={selectArrowDown} alt="drop-arrow" />
                </div>

                {show && (
                    <ClickAwayListener onClickAway={() => setShow(false)}>
                        <div className="dropdown-list">
                            <div>
                                {dropdownOptions.length ? (
                                    dropdownOptions?.map((item: any) => (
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
                        </div>
                    </ClickAwayListener>
                )}
            </DropDownStyledDiv>
        </>
    );
}

export default DropDown;
