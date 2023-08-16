import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";

import dayjs, { Dayjs } from "dayjs";
import { Container } from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { MobileTimePicker, LocalizationProvider } from "@mui/x-date-pickers";

import {
    BatchDayInterface,
    BatchTimeInterface,
    CreateBatchInterface,
    BatchDayAndTimeInterface,
} from "./CreateBatch";
import Urls from "../../../../../utils/Urls";
import Paths from "../../../../../utils/Paths";
import { SelectorInterface } from "../../../../..";
import addBatchDays from "../../../../../Assets/addBatchDays.svg";
import { useCreateBatchMutation } from "../../../../../Redux/Api/api";
import deleteBatchDays from "../../../../../Assets/deleteBatchDays.svg";
import { setShowCongratulations } from "../../../../../Redux/Slices/ModalSlice";
import {
    days,
    scrollToTop,
    loopThroughObject,
    openSnackbarFunction,
    BATCH_CREATED_MESSAGE,
} from "../../../../../global";
import {
    batchVenueStyle,
    timePickerStyle,
    BatchDayDivStyled,
    BatchTimeSlotsContainer,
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

function CreateBatch() {
    useEffect(() => {
        scrollToTop();

        if (!userData?.isProfileComplete) {
            navigate(`${Paths.PROFILE}/${Paths.BATCHES}`);
        }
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
        reset,
        register,
        handleSubmit,
        formState: { errors, isDirty, isValid },
    } = useForm<CreateBatchInterface>({ defaultValues });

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
            if (arr.includes("12:00 AM - 12:00 AM")) {
                openSnackbarFunction(
                    dispatch,
                    "Please enter valid time slot",
                    "error"
                );
                return;
            }
        }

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

        try {
            setLoading(true);
            const response: any = await createBatch(reqObject).unwrap();
            if (response?.success) {
                dispatch(
                    setShowCongratulations({
                        show: true,
                        content: BATCH_CREATED_MESSAGE,
                    })
                );
                reset();
                setBatchVenue("");
                setIsFormSubmitted(true);
                setBatchDayAndTime(initialBatchDayAndTime);
            }
            setLoading(false);
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(dispatch, error?.data.message, "error");
            setLoading(false);
        }
    };

    return (
        <CreateBatchStyledSection>
            <Container style={{ padding: 0 }} component="section">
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
                            isRequired={true}
                            label="Gender"
                            register={register}
                            registerWith="gender"
                            errorMsg="* Please select a gender"
                            array={["male", "female", "both"]}
                            errors={errors.gender?.message || ""}
                        />
                        <InputSelectOption
                            isRequired={true}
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
                            isRequired={true}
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
                                userData?.trainingLocations?.map(
                                    (item: any) => {
                                        return (
                                            <span
                                                id={item._id}
                                                key={item._id}
                                                style={
                                                    batchVenue === item._id
                                                        ? batchVenueStyle
                                                        : {}
                                                }
                                                onClick={() =>
                                                    setBatchVenue(item._id)
                                                }
                                            >
                                                {item.title}
                                            </span>
                                        );
                                    }
                                )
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

                    <hr />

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
            </Container>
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
                <img src={addBatchDays} alt="add" onClick={handleAddTimeSlot} />
            </div>
        </BatchDayDivStyled>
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
    const [batchStartTime, setBatchStartTime] = useState<Dayjs | null>(
        dayjs("2022-04-17T00:00")
    );
    const [batchEndTime, setBatchEndTime] = useState<Dayjs | null>(
        dayjs("2022-04-17T00:00")
    );

    const convertTimeFormatWhileSubmit = (time: any) => {
        const newTime = dayjs(time).locale("en-in").format("hh:mm A");
        return newTime;
    };

    // WILL UPDATE TIME CORRESPONDING TO DAY WHENEVER USER TOUCHES THE TIME SLOT COMPONENT
    useEffect(() => {
        const index = timeSlotsArray.findIndex((item: string) => item === id);
        const array = [...batchDayAndTime[day]];
        array[index] = `${convertTimeFormatWhileSubmit(
            batchStartTime
        )} - ${convertTimeFormatWhileSubmit(batchEndTime)}`;
        setBatchDayAndTime((prev: BatchDayAndTimeInterface) => {
            return {
                ...prev,
                [day]: array,
            };
        });
    }, [batchStartTime, batchEndTime]);

    return (
        <BatchTimeSlotsContainer>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer
                    components={["TimePicker", "TimePicker"]}
                    sx={{
                        padding: 0,
                        overflow: "hidden",
                        display: "flex",
                        alignItems: "center",
                        flexDirection: "row !important",
                    }}
                >
                    <MobileTimePicker
                        value={batchStartTime}
                        onChange={(value: any) => setBatchStartTime(value)}
                        minutesStep={5}
                        sx={timePickerStyle}
                    />

                    <span className="right-arrow">&rarr;</span>

                    <MobileTimePicker
                        value={batchEndTime}
                        minutesStep={5}
                        onChange={(value: any) => setBatchEndTime(value)}
                        sx={timePickerStyle}
                    />
                </DemoContainer>
            </LocalizationProvider>

            <img
                src={deleteBatchDays}
                alt="delete"
                onClick={() => handleDeleteTimeSlot(id)}
            />
        </BatchTimeSlotsContainer>
    );
};
