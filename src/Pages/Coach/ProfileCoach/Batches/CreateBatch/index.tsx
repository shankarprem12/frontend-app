import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";

import {
    BatchDayInterface,
    BatchTimeInterface,
    CreateBatchInterface,
    BatchDayAndTimeInterface,
} from "./CreateBatch";
import Urls from "../../../../../utils/Urls";
import Paths from "../../../../../utils/Paths";
import { SelectorInterface } from "../../../../..";
import { StyledInputDiv } from "../../../../../Style/style";
import addBatchDays from "../../../../../Assets/addBatchDays.svg";
import { useCreateBatchMutation } from "../../../../../Redux/Api/api";
import deleteBatchDays from "../../../../../Assets/deleteBatchDays.svg";
import { setShowCongratulations } from "../../../../../Redux/Slices/ModalSlice";
import {
    scrollToTop,
    loopThroughObject,
    openSnackbarFunction,
    BATCH_CREATE_MESSAGE,
} from "../../../../../global";
import {
    BatchTimeDiv,
    BatchDayDivStyled,
    CreateBatchStyledSection,
} from "./style";
import BackButton from "../../../../../Components/BackButton";
import ButtonCustom from "../../../../../Components/ButtonCustom";
import InputTextAndEmail from "../../../../../Components/InputTextAndEmail";
import InputSelectOption from "../../../../../Components/InputSelectOption";
import { SelectOptionChipsInterface } from "../../../../../Components/ChipsContainer/ChipsContainer";

const defaultValues: CreateBatchInterface = {
    batchName: "",
    gender: "",
    ageGroup: "",
    sportId: "",
    batchStrength: "",
    monthlyFee: "",
    quaterlyFee: "",
    halfYearlyFee: "",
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

const batchVenueStyle = {
    borderColor: "var(--color-primary)",
    color: "var(--color-primary)",
    backgroundColor: "rgb(240, 251, 255)",
};

function CreateBatch() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const [createBatch] = useCreateBatchMutation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);

    const [batchDayAndTime, setBatchDayAndTime] =
        useState<BatchDayAndTimeInterface>(initialBatchDayAndTime);
    const [batchVenue, setBatchVenue] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);

    const allSports = selector.getUserDetailsSlice.allSports;
    const userData = selector.getUserDetailsSlice.userData;
    const userAccessToken = selector.authSlice.userAccessToken;
    const noTrainingLocation = "* No Training locations selected !";

    const {
        watch,
        reset,
        register,
        handleSubmit,
        formState: { errors, isDirty, isValid },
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
            const element: any =
                watchAllFieldsObject[key as keyof CreateBatchInterface];
            if (typeof element === "object" && element.constructor === Object) {
                for (const key in element) {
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
    const onSubmit = async (data: CreateBatchInterface) => {
        const timeSlotArray = loopThroughObject(batchDayAndTime);
        if (!timeSlotArray.length) {
            openSnackbarFunction(
                dispatch,
                "Please select TIME SLOT for training !",
                "info"
            );
            return;
        }
        if (!batchVenue) {
            openSnackbarFunction(dispatch, "Please select a Venue", "info");
            return;
        }
        for (let i = 0; i < timeSlotArray.length; i++) {
            const arr =
                batchDayAndTime[
                    timeSlotArray[i] as keyof BatchDayAndTimeInterface
                ];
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
                        `Batch timing can't be "00:00"`,
                        "error"
                    );
                    return;
                }
            }
        }
        setLoading(true);
        const timeSlotObj: any = {};
        for (const day in batchDayAndTime) {
            const element =
                batchDayAndTime[day as keyof BatchDayAndTimeInterface];
            if (element.length) {
                timeSlotObj[day] = element;
            }
        }
        const minMaxAgeGroup = data.ageGroup?.split("-");
        const sportObj = allSports.find(
            (item: SelectOptionChipsInterface) => item.name === data.sportId
        );
        // @ts-ignore
        delete data["ageGroup"];

        const finalObject = {
            ...data,
            timeSlots: { ...timeSlotObj },
            venue: batchVenue,
            sportId: sportObj._id,
            minAge: Number(minMaxAgeGroup[0]),
            maxAge: Number(minMaxAgeGroup[1]),
            monthlyFee: Number(data.monthlyFee),
            quaterlyFee: Number(data.quaterlyFee),
            halfYearlyFee: Number(data.halfYearlyFee),
            batchStrength: Number(data.batchStrength),
        };
        const reqObject = {
            url: Urls.CREATE_BATCH,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
            body: finalObject,
        };

        console.log("finalObject", finalObject);

        // try {
        //     const response: any = await createBatch(reqObject);
        //     if (response?.data?.success) {
        //         dispatch(
        //             setShowCongratulations({
        //                 show: true,
        //                 content: BATCH_CREATE_MESSAGE,
        //             })
        //         );
        //         reset();
        //         setBatchVenue("");
        //         setIsFormSubmitted(true);
        //     } else if (!response?.data?.success) {
        //         openSnackbarFunction(
        //             dispatch,
        //             response?.error?.data.message,
        //             "error"
        //         );
        //     }
        //     setLoading(false);
        // } catch (error) {
        //     console.log(error);
        // }
    };

    return (
        <CreateBatchStyledSection>
            <header>
                <BackButton />
                <h1>Create Batch</h1>
                <h2>Create Batches with unique time slots.</h2>
            </header>

            <hr className="hidden md:block" />

            <form
                onSubmit={handleSubmit((data: CreateBatchInterface) =>
                    onSubmit(data)
                )}
            >
                {/******* BATCH NAME ***** div:first-child *******/}
                <InputTextAndEmail
                    register={register}
                    isRequired={true}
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
                        label="select sports"
                        register={register}
                        registerWith="sportId"
                        errorMsg="* Please select sports"
                        array={userData?.sportsExperties}
                        errors={errors.sportId?.message || ""}
                    />
                </div>
                {/******* SPORTS ENDS *******/}

                {/******* BATCH STRENGTH *******/}
                <div className="batch_sports">
                    <InputTextAndEmail
                        isRequired={true}
                        register={register}
                        errors={errors.batchStrength?.message || ""}
                        label="Batch Strength"
                        id="batchStrength"
                        errorMsg="* Please enter batch strength"
                        type="number"
                    />
                </div>
                {/******* BATCH STRENGTH ENDS *******/}

                <div className="batch_days">
                    <label>select time slots</label>
                    {days.map((item) => (
                        <BatchDay
                            key={item}
                            day={item}
                            batchDayAndTime={batchDayAndTime}
                            setBatchDayAndTime={setBatchDayAndTime}
                            isFormSubmitted={isFormSubmitted}
                            setIsFormSubmitted={setIsFormSubmitted}
                        />
                    ))}
                </div>

                {/******* VENUE ***** div.batch_venue *******/}
                <div className="batch_venue">
                    <label htmlFor="">Venue</label>
                    <div>
                        {userData?.trainingLocations &&
                        userData?.trainingLocations?.length ? (
                            userData?.trainingLocations?.map((item: any) => {
                                return (
                                    <span
                                        id={item._id}
                                        key={item._id}
                                        style={
                                            batchVenue === item._id
                                                ? batchVenueStyle
                                                : {}
                                        }
                                        onClick={() => setBatchVenue(item._id)}
                                    >
                                        {item.title}
                                    </span>
                                );
                            })
                        ) : (
                            <p>{noTrainingLocation}</p>
                        )}
                    </div>
                </div>
                {/******* VENUE ENDS *******/}

                {/******* FEES ***** div.coach_batch_fees *******/}
                <div className="coach_batch_fees">
                    <label>Fees</label>
                    <InputTextAndEmail
                        isRequired={true}
                        register={register}
                        errors={errors.monthlyFee?.message || ""}
                        label="monthly"
                        id="monthlyFee"
                        errorMsg="* Please provide monthly fees"
                        type="number"
                    />
                    <InputTextAndEmail
                        isRequired={true}
                        register={register}
                        errors={errors.quaterlyFee?.message || ""}
                        label="quarterly"
                        id="quaterlyFee"
                        errorMsg="* Please provide quarterly fees"
                        type="number"
                    />
                    <InputTextAndEmail
                        isRequired={true}
                        register={register}
                        errors={errors.halfYearlyFee?.message || ""}
                        label="half yearly"
                        id="halfYearlyFee"
                        errorMsg="* Please provide half yearly fees"
                        type="number"
                    />
                </div>
                {/******* FEES ENDS *******/}

                <hr className="hidden md:block" />

                <footer>
                    <button
                        type="button"
                        onClick={() =>
                            navigate(Paths.PROFILE + "/" + Paths.BATCHES)
                        }
                    >
                        cancel
                    </button>
                    <ButtonCustom
                        type="submit"
                        name="continue"
                        padding="8px 3rem"
                        disabled={loading || !isDirty || !isValid}
                        isLoading={loading}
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
    isFormSubmitted,
    setBatchDayAndTime,
    setIsFormSubmitted,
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
        setTimeSlotsArray([...timeSlotsArray]);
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

    useEffect(() => {
        if (isFormSubmitted) {
            setTimeSlotsArray([]);
            setIsFormSubmitted(false);
        }
    }, [isFormSubmitted]);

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
            <span
                id="start-time"
                onClick={() => (am === "AM" ? setAm("PM") : setAm("AM"))}
            >
                <input
                    type="time"
                    value={batchStartTime}
                    onChange={(e) => setBatchStartTime(e.target.value)}
                    min="00:00"
                    max="12:00"
                />
            </span>
            <span className="right-arrow">&rarr;</span>
            <span
                id="end-time"
                onClick={() => (pm === "PM" ? setPm("AM") : setPm("PM"))}
            >
                <input
                    type="time"
                    value={batchEndTime}
                    onChange={(e) => setBatchEndTime(e.target.value)}
                    min="00:00"
                    max="12:00"
                />
            </span>
            <img
                src={deleteBatchDays}
                alt="delete"
                onClick={() => handleDeleteTimeSlot(id)}
            />
        </BatchTimeDiv>
    );
};
