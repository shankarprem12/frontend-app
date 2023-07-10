import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { ClickAwayListener } from "@mui/base";

import { SelectorInterface } from "../..";
import { DropDownStyledDiv } from "./style";
import ChipsContainer from "../ChipsContainer";
import { DropDownPropsInterface } from "./DropDown";
import selectArrowDown from "../../Assets/selectArrowDown.svg";
import TrainingLocationChipsContainer from "../TrainingLocationChipsContainer";
import { SelectOptionChipsInterface } from "../ChipsContainer/ChipsContainer";

function DropDown({
    label,
    errors,
    trigger,
    register,
    errorMsg,
    clearErrors,
    onClickFunc,
    registerWith,
    dropdownOptions,
}: DropDownPropsInterface) {
    const ref = useRef(null);
    const selector = useSelector((store: SelectorInterface) => store);

    const [show, setShow] = useState(false);
    const [sportsName, setSportsName] = useState<string>("");
    const [locationName, setlocationName] = useState<string>("");

    const chipsArray = selector.selectOptionSlice.array;
    const trainingLocationsArray =
        selector.selectOptionSlice.trainingLocationsArray;
    const userAccessToken = selector.authSlice.userAccessToken;

    useEffect(() => {
        if (chipsArray && chipsArray?.length) {
            const lastElement = chipsArray.slice(-1)[0];
            setSportsName(lastElement ? lastElement?.name : "");
            setTimeout(() => {
                clearErrors("sportsExperties");
            }, 10);
        } else if (userAccessToken && !chipsArray?.length) {
            setSportsName("");
            trigger("sportsExperties");
        }
        return () => setSportsName("");
    }, [chipsArray]);

    useEffect(() => {
        if (trainingLocationsArray && trainingLocationsArray?.length) {
            const lastElement = trainingLocationsArray.slice(-1)[0].title;
            setlocationName(lastElement ? lastElement : "");
            setTimeout(() => {
                clearErrors("trainingLocations");
            }, 10);
        } else if (!trainingLocationsArray?.length) {
            setlocationName("");
            setTimeout(() => {
                trigger("trainingLocations");
            }, 5);
        }
        return () => setlocationName("");
    }, [trainingLocationsArray]);

    return (
        <>
            <DropDownStyledDiv errors={errors} ref={ref}>
                <label>{label}</label>
                {label === "Sports Expertise" ||
                label === "Preferred Sports" ? (
                    <ChipsContainer />
                ) : (
                    <TrainingLocationChipsContainer />
                )}
                <div
                    className="select-type-input"
                    onClick={() => setShow((prev) => !prev)}
                >
                    <input
                        autoComplete="off"
                        readOnly
                        onKeyDown={() => {
                            return;
                        }}
                        value={
                            label === "Sports Expertise" ||
                            label === "Preferred Sports"
                                ? sportsName
                                : locationName
                        }
                        {...register(registerWith, {
                            required: errorMsg,
                        })}
                    />
                    <img src={selectArrowDown} alt="drop-arrow" />
                </div>

                {show && (
                    <ClickAwayListener onClickAway={() => setShow(false)}>
                        <div className="dropdown-list">
                            {label === "Sports Expertise" ||
                            label === "Preferred Sports" ? (
                                <div>
                                    {dropdownOptions?.length ? (
                                        dropdownOptions?.map(
                                            (
                                                item: SelectOptionChipsInterface
                                            ) => (
                                                <p
                                                    key={item._id}
                                                    id={item._id}
                                                    onClick={(e) => {
                                                        onClickFunc(e);
                                                        setShow(false);
                                                    }}
                                                >
                                                    {item.name}
                                                </p>
                                            )
                                        )
                                    ) : (
                                        <p>Loading...</p>
                                    )}
                                </div>
                            ) : (
                                <div>
                                    {dropdownOptions?.length ? (
                                        dropdownOptions?.map((item) => {
                                            return (
                                                <p
                                                    key={item._id}
                                                    id={item._id}
                                                    onClick={(e) => {
                                                        onClickFunc(e);
                                                        setShow(false);
                                                    }}
                                                >
                                                    {item.title}
                                                </p>
                                            );
                                        })
                                    ) : (
                                        <p>Loading...</p>
                                    )}
                                </div>
                            )}
                        </div>
                    </ClickAwayListener>
                )}
            </DropDownStyledDiv>
        </>
    );
}

export default DropDown;
