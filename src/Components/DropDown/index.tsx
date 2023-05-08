import { useEffect, useRef, useState } from "react";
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
    const ref = useRef(null);
    const [show, setShow] = useState(false);
    const selector = useSelector((store: SelectorInterface) => store);

    const chipsArray = selector.selectOptionSlice.array;
    const lastElement = chipsArray.slice(-1)[0];

    useEffect(() => {
        const handleClickOutside = (event: any) => {
            // @ts-ignore
            if (ref.current && !ref.current.contains(event.target)) {
                setShow(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, []);

    return (
        <>
            <DropDownStyledDiv errors={errors} ref={ref}>
                <label>{label}</label>
                <ChipsContainer />
                <div
                    className="select-type-input"
                    onClick={() => setShow(!show)}
                >
                    <input
                        onKeyDown={() => {
                            return;
                        }}
                        value={lastElement ? lastElement?.name : ""}
                        {...register(registerWith, {
                            required: errorMsg,
                        })}
                    />
                    <img src={selectArrowDown} alt="drop-arrow" />
                </div>

                {show ? (
                    <div className="dropdown-list">
                        <div>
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
                    </div>
                ) : null}
            </DropDownStyledDiv>
        </>
    );
}

export default DropDown;
