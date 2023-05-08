import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";

import { StyledInputDiv } from "../../../../../Style/style";
import addBatchDays from "../../../../../Assets/addBatchDays.svg";
import deleteBatchDays from "../../../../../Assets/deleteBatchDays.svg";
import {
    BatchDayAndTimeInterface,
    BatchDayInterface,
    BatchTimeInterface,
    CreateBatchInterface,
} from "./CreateBatch";
import {
    loopThroughObject,
    openSnackbarFunction,
    scrollToTop,
} from "../../../../../global";
import {
    BatchDayDivStyled,
    BatchTimeDiv,
    CreateBatchStyledSection,
} from "./style";

import BackButton from "../../../../../Components/BackButton";
import ButtonCustom from "../../../../../Components/ButtonCustom";
import InputTextAndEmail from "../../../../../Components/InputTextAndEmail";
import InputSelectOption from "../../../../../Components/InputSelectOption";
import { SelectorInterface } from "../../../../..";

const defaultValues: CreateBatchInterface = {
    batchName: "",
    gender: "",
    ageGroup: "",
    sports: "",
    venue: "",
    fees: {
        monthly: "",
        quarterly: "",
        halfYearly: "",
    },
};

const initialBatchDayAndTime: BatchDayAndTimeInterface = {
    monday: [],
    tuesday: [],
    wednesday: [],
    thursday: [],
    friday: [],
    saturday: [],
    sunday: [],
};

const days = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
];

function CreateBatch() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);
    const data = selector.getUserDetailsSlice.allSports;

    const [batchDayAndTime, setBatchDayAndTime] =
        useState<BatchDayAndTimeInterface>(initialBatchDayAndTime);

    const {
        watch,
        register,
        formState,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateBatchInterface>({ defaultValues });

    // ASK USER FOR CONFIRMATION BEFORE PAGE RELOAD IF ANY FIELD IS FILLED
    useEffect(() => {
        if (checkIsFieldsDirty()) {
            window.addEventListener("beforeunload", handleBeforeUnload);
        }
        return () => {
            window.removeEventListener("beforeunload", handleBeforeUnload);
        };
    });

    const handleBeforeUnload = (e: any) => {
        e.preventDefault();
        e.returnValue = "Changes you made may not be saved.";
        return e.returnValue;
    };

    // CHECK IF ANY OF THE FIELD IN THE FORM IS DIRTY OR NOT
    // IF "YES", IT RETURN THE VALUE
    const checkIsFieldsDirty = () => {
        const watchAllFieldsObject = watch();
        const arr = [];
        for (const key in watchAllFieldsObject) {
            const element =
                watchAllFieldsObject[key as keyof CreateBatchInterface];
            if (typeof element === "object" && element.constructor === Object) {
                for (const key in element) {
                    // @ts-ignore
                    arr.push(element[key]);
                }
                continue;
            }
            arr.push(element);
        }
        const value = arr.find(
            (item) => typeof item === "string" && item.length
        );
        return value;
    };

    // SUBMIT CREATE-BATCH FORM
    const onSubmit = (data: CreateBatchInterface) => {
        const array = loopThroughObject(batchDayAndTime);
        if (!array.length) {
            openSnackbarFunction(
                dispatch,
                "Please select TIME SLOT for training !",
                "info"
            );
            return;
        }
        for (let i = 0; i < array.length; i++) {
            const arr =
                batchDayAndTime[array[i] as keyof BatchDayAndTimeInterface];
            const timeSlotIsEmpty = arr.includes(
                "00:00 AM - 00:00 PM" ||
                    "00:00 AM - 00:00 AM" ||
                    "00:00 PM - 00:00 PM"
            );
            if (timeSlotIsEmpty) {
                openSnackbarFunction(
                    dispatch,
                    "Time slot can't be empty !",
                    "error"
                );
                return;
            }
            for (let j = 0; j < arr.length; j++) {
                const timeIsEmpty = arr[j].split(" ").includes("00:00");
                if (timeIsEmpty) {
                    openSnackbarFunction(
                        dispatch,
                        `Batch time slot can't be "00:00"`,
                        "error"
                    );
                    return;
                }
            }
        }
        const obj: any = {};
        for (const day in batchDayAndTime) {
            const element =
                batchDayAndTime[day as keyof BatchDayAndTimeInterface];
            if (element.length) {
                obj[day] = element;
            }
        }
        const finalObject = { ...data, batchSlots: { ...obj } };
        console.log("data", finalObject);
    };

    return (
        <CreateBatchStyledSection>
            <header>
                <BackButton />
                <h1>Create Batch</h1>
                <h2>Create Batches with unique time slots.</h2>
            </header>

            <hr />

            <form
                onSubmit={handleSubmit((data: CreateBatchInterface) =>
                    onSubmit(data)
                )}
            >
                {/******* BATCH NAME ***** div:first-child *******/}
                <InputTextAndEmail
                    register={register}
                    errors={errors.batchName?.message || ""}
                    label="Batch Name"
                    id="batchName"
                    errorMsg="* Please enter your batch name"
                    type="text"
                />
                {/******* BATCH NAME ENDS *******/}

                {/******* GENDER AND AGE ***** div.batch_age_gender *******/}
                <div className="batch_age_gender">
                    <InputSelectOption
                        label="Gender"
                        register={register}
                        registerWith="gender"
                        errorMsg="* Please select a gender"
                        array={["male", "female", "both"]}
                        errors={errors.gender?.message || ""}
                    />
                    <InputSelectOption
                        label="Age Group"
                        register={register}
                        registerWith="ageGroup"
                        errorMsg="* Please select group age"
                        array={["10-20", "20-30", "30-40", "40-50"]}
                        errors={errors.ageGroup?.message || ""}
                    />
                </div>
                {/******* GENDER AND AGE ENDS *******/}

                {/******* SPORTS ***** div.batch_sports *******/}
                <div className="batch_sports">
                    <InputSelectOption
                        label="sports"
                        register={register}
                        registerWith="sports"
                        errorMsg="* Please select sports"
                        array={data}
                        errors={errors.sports?.message || ""}
                    />
                </div>
                {/******* SPORTS ENDS *******/}

                <div className="batch_days">
                    <label>select time slots</label>
                    {days.map((item) => (
                        <BatchDay
                            key={item}
                            day={item}
                            batchDayAndTime={batchDayAndTime}
                            setBatchDayAndTime={setBatchDayAndTime}
                        />
                    ))}
                </div>

                {/******* VENUE ***** div.batch_venue *******/}
                <div className="batch_venue">
                    <InputTextAndEmail
                        register={register}
                        errors={errors.venue?.message || ""}
                        label="venue"
                        id="venue"
                        errorMsg="* Please enter venue"
                        type="text"
                    />
                </div>
                {/******* VENUE ENDS *******/}

                {/******* FEES ***** div.coach_batch_fees *******/}
                <div className="coach_batch_fees">
                    <label>Fees</label>
                    <InputTextAndEmail
                        register={register}
                        errors={errors.fees?.monthly?.message || ""}
                        label="monthly"
                        id="fees.monthly"
                        errorMsg="* Please provide monthly fees"
                        type="number"
                    />
                    <InputTextAndEmail
                        register={register}
                        errors={errors.fees?.quarterly?.message || ""}
                        label="quarterly"
                        id="fees.quarterly"
                        errorMsg="* Please provide quarterly fees"
                        type="number"
                    />
                    <InputTextAndEmail
                        register={register}
                        errors={errors.fees?.halfYearly?.message || ""}
                        label="half yearly"
                        id="fees.halfYearly"
                        errorMsg="* Please provide half yearly fees"
                        type="number"
                    />
                </div>
                {/******* FEES ENDS *******/}

                <hr />

                <footer>
                    <button type="button" onClick={() => navigate(-1)}>
                        cancel
                    </button>
                    <ButtonCustom
                        type="submit"
                        name="continue"
                        padding="8px 3rem"
                        disabled={!formState.isValid}
                        applyWidth={false}
                        fontSize="14px"
                    />
                </footer>
            </form>
        </CreateBatchStyledSection>
    );
}

export default CreateBatch;

// DIV CORRESPONDING TO DAYS (TIME SLOT CHIPS CONTAINER)
const BatchDay = ({
    day,
    batchDayAndTime,
    setBatchDayAndTime,
}: BatchDayInterface) => {
    const [integer, setInteger] = useState<number>(0);
    const [timeSlotsArray, setTimeSlotsArray] = useState<string[]>([]);

    const handleAddTimeSlot = () => {
        setInteger((prev: number) => prev + 1);
        setTimeSlotsArray((prev: string[]) => [...prev, `${day}+${integer}`]);
    };

    const handleDeleteTimeSlot = (id: string) => {
        const index = timeSlotsArray.findIndex((item: string) => item === id);
        const array = [...batchDayAndTime[day]];
        timeSlotsArray.splice(index, 1);
        setTimeSlotsArray(timeSlotsArray);
        array.splice(index, 1);
        setBatchDayAndTime((prev: BatchDayAndTimeInterface) => {
            return {
                ...prev,
                [day]: array,
            };
        });
    };

    useEffect(() => {
        changeStyle();
    });

    const changeStyle = () => {
        const node: any = document.getElementById(day)?.childNodes[0];
        if (timeSlotsArray.length) {
            node["style"].borderColor = "var(--color-primary)";
            node["style"].color = "var(--color-primary)";
            node["style"].backgroundColor = "rgb(240 251 255)";
        } else {
            node["style"].borderColor = "black";
            node["style"].color = "black";
            node["style"].backgroundColor = "white";
        }
    };

    return (
        <StyledInputDiv error="">
            <BatchDayDivStyled
                id={day}
                style={{
                    alignItems: timeSlotsArray.length ? "flex-start" : "center",
                }}
            >
                <div className="days">{day}</div>

                <div className="time-slots-container">
                    {timeSlotsArray.map((item: string) => (
                        <BatchTime
                            key={item}
                            day={day}
                            id={item}
                            timeSlotsArray={timeSlotsArray}
                            batchDayAndTime={batchDayAndTime}
                            setBatchDayAndTime={setBatchDayAndTime}
                            handleDeleteTimeSlot={handleDeleteTimeSlot}
                        />
                    ))}
                    <img
                        src={addBatchDays}
                        alt="add"
                        onClick={handleAddTimeSlot}
                    />
                </div>
            </BatchDayDivStyled>
        </StyledInputDiv>
    );
};

// TIME SLOT CHIPS COMPONENT
const BatchTime = ({
    id,
    day,
    timeSlotsArray,
    batchDayAndTime,
    setBatchDayAndTime,
    handleDeleteTimeSlot,
}: BatchTimeInterface) => {
    const [am, setAm] = useState<string>("AM");
    const [pm, setPm] = useState<string>("PM");
    const [batchStartTime, setBatchStartTime] = useState<string>("00:00");
    const [batchEndTime, setBatchEndTime] = useState<string>("00:00");

    // WILL UPDATE TIME CORRESPONDING TO DAY WHENEVER USER TOUCHES THE TIME SLOT COMPONENT
    useEffect(() => {
        const index = timeSlotsArray.findIndex((item: string) => item === id);
        const array = [...batchDayAndTime[day]];
        array[index] = `${batchStartTime} ${am} - ${batchEndTime} ${pm}`;
        setBatchDayAndTime((prev: BatchDayAndTimeInterface) => {
            return {
                ...prev,
                [day]: array,
            };
        });
    }, [am, pm, batchStartTime, batchEndTime]);

    return (
        <BatchTimeDiv am={am} pm={pm} id={id} error="">
            <input
                type="time"
                value={batchStartTime}
                onChange={(e) => setBatchStartTime(e.target.value)}
                onClick={() => (am === "AM" ? setAm("PM") : setAm("AM"))}
                min="00:00"
                max="12:00"
            />
            <span className="right-arrow">&rarr;</span>
            <input
                type="time"
                value={batchEndTime}
                onChange={(e) => setBatchEndTime(e.target.value)}
                onClick={() => (pm === "PM" ? setPm("AM") : setPm("PM"))}
                min="00:00"
                max="12:00"
            />
            <img
                src={deleteBatchDays}
                alt="delete"
                onClick={() => handleDeleteTimeSlot(id)}
            />
        </BatchTimeDiv>
    );
};
