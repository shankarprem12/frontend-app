import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";

import { scrollToTop } from "../../../../../global";
import { StyledInputDiv } from "../../../../../Style/style";
import addBatchDays from "../../../../../Assets/addBatchDays.svg";
import deleteBatchDays from "../../../../../Assets/deleteBatchDays.svg";
import { useGetAllSportsQuery } from "../../../../../Redux/Api/api";
import {
    BatchDayAndTimeInterface,
    BatchDayInterface,
    BatchTimeInterface,
    CreateBatchInterface,
} from "./CreateBatch";
import {
    BatchDayDivStyled,
    BatchTimeDiv,
    CreateBatchStyledSection,
} from "./style";

import BackButton from "../../../../../Components/BackButton";
import ButtonCustom from "../../../../../Components/ButtonCustom";
import InputTextAndEmail from "../../../../../Components/InputTextAndEmail";
import InputSelectOption from "../../../../../Components/InputSelectOption";
import Urls from "../../../../../utils/Urls";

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

    const navigate = useNavigate();
    const { data } = useGetAllSportsQuery({ url: Urls.GET_SPORTS });
    const [batchDayAndTime, setBatchDayAndTime] =
        useState<BatchDayAndTimeInterface>(initialBatchDayAndTime);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateBatchInterface>({ defaultValues });

    const onSubmit = (data: CreateBatchInterface) => {
        console.log("data", data);
    };

    // console.log("batchDayAndTime", batchDayAndTime);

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
                        array={data?.data}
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
                        disabled={false}
                        applyWidth={false}
                        fontSize="14px"
                    />
                </footer>
            </form>
        </CreateBatchStyledSection>
    );
}

export default CreateBatch;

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
        const arr = [...batchDayAndTime[day]];
        timeSlotsArray.splice(index, 1);
        setTimeSlotsArray(timeSlotsArray);
        arr.splice(index, 1);
        setBatchDayAndTime((prev: BatchDayAndTimeInterface) => {
            return {
                ...prev,
                [day]: arr,
            };
        });
    };

    return (
        <StyledInputDiv error="">
            <BatchDayDivStyled id={day}>
                <div className="days">{day}</div>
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
            </BatchDayDivStyled>
        </StyledInputDiv>
    );
};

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

    useEffect(() => {
        const index = timeSlotsArray.findIndex((item: string) => item === id);
        const arr = [...batchDayAndTime[day]];
        arr[index] = `${batchStartTime} ${am} - ${batchEndTime} ${pm}`;
        setBatchDayAndTime((prev: BatchDayAndTimeInterface) => {
            return {
                ...prev,
                [day]: arr,
            };
        });
    }, [am, pm, batchStartTime, batchEndTime]);

    return (
        <BatchTimeDiv am={am} pm={pm} id={id}>
            <input
                type="time"
                value={batchStartTime}
                onChange={(e) => setBatchStartTime(e.target.value)}
                onClick={() => (am === "AM" ? setAm("PM") : setAm("AM"))}
                min="00:00"
                max="12:00"
                id="batchStartingTime"
            />
            <span className="right-arrow">&rarr;</span>
            <input
                type="time"
                value={batchEndTime}
                onChange={(e) => setBatchEndTime(e.target.value)}
                onClick={() => (pm === "PM" ? setPm("AM") : setPm("PM"))}
                min="00:00"
                max="12:00"
                id="batchEndingTime"
            />
            <img
                src={deleteBatchDays}
                alt="delete"
                onClick={() => handleDeleteTimeSlot(id)}
            />
        </BatchTimeDiv>
    );
};
