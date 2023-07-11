import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { Box, Button, Stack, Typography } from "@mui/material";

import dayjs from "dayjs";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import Days from "../../../../../../utils/Days";
import Urls from "../../../../../../utils/Urls";
import { SelectorInterface } from "../../../../../..";
import {
    loopThroughObject,
    openSnackbarFunction,
} from "../../../../../../global";
import { CoachEditBatchPropsInterface } from "./CoachEditBatch";
import AdminTooltip from "../../../../../../Components/Admin/AdminTooltip";
import InputTypeSelect from "../../../../../../Components/Admin/InputTypeSelect";
import { useUpdateBatchFromAdminMutation } from "../../../../../../Redux/Api/api";
import InputTypeTextAndEmail from "../../../../../../Components/Admin/InputTypeTextAndEmail";

const days = [
    Days.MONDAY,
    Days.TUESDAY,
    Days.WEDNESDAY,
    Days.THURSDAY,
    Days.FRIDAY,
    Days.SATURDAY,
    Days.SUNDAY,
];

const gendersArray = ["male", "female", "both"];

function CoachEditBatch({
    open,
    setOpen,
    defaultValues,
    makeFieldDisabled,
    shouldCreateNewBatch,
}: CoachEditBatchPropsInterface) {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const preferredSports = selector.adminSlice.sportExpertiseArray;
    const trainingLocations = selector.adminSlice.trainingLocationsArray;
    const userAccessToken = selector.authSlice.userAccessToken;
    const userId = selector.adminSlice.userProfileDetails._id;

    const initialBatchDayAndTime: any = {
        monday: defaultValues?.timeSlots?.monday || [],
        tuesday: defaultValues?.timeSlots?.tuesday || [],
        wednesday: defaultValues?.timeSlots?.wednesday || [],
        thursday: defaultValues?.timeSlots?.thursday || [],
        friday: defaultValues?.timeSlots?.friday || [],
        saturday: defaultValues?.timeSlots?.saturday || [],
        sunday: defaultValues?.timeSlots?.sunday || [],
    };

    const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
    const [batchDayAndTime, setBatchDayAndTime] = useState(
        initialBatchDayAndTime
    );
    const [loading, setLoading] = useState<boolean>(false);
    const [updateBatchFromAdmin] = useUpdateBatchFromAdminMutation();

    const {
        reset,
        control,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<any>({ defaultValues });

    useEffect(() => {
        if (!open) reset();
    }, [open]);

    const handleBatchEdit = async (data: any) => {
        delete data["batchId"];
        delete data["timeSlots"];
        delete data["sportName"];

        const venue = trainingLocations.find(
            (item: any) => item.title === data.venue
        )._id;
        const sportId = preferredSports.find(
            (item: any) => item.name === data.sportId
        )._id;

        const reqObject = {
            url: `${Urls.ADMIN_URL}/${Urls.BATCHES}/${defaultValues?.batchId}/update`,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                ...data,
                venue,
                sportId,
                minAge: Number(data.minAge),
                maxAge: Number(data.maxAge),
                monthlyFee: Number(data.monthlyFee),
                quaterlyFee: Number(data.quaterlyFee),
                halfYearlyFee: Number(data.halfYearlyFee),
                batchStrength: Number(data.batchStrength),
            }),
        };

        try {
            setLoading(true);
            const response: any = await updateBatchFromAdmin(
                reqObject
            ).unwrap();
            if (response?.success) {
                openSnackbarFunction(
                    dispatch,
                    "Batch updated successfully",
                    "success"
                );
                setOpen(false);
            }
            setLoading(false);
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(dispatch, error?.data.message, "error");
            setLoading(false);
        }
    };

    const handleBatchCreate = async (data: any) => {
        delete data["batchId"];

        const venue = trainingLocations.find(
            (item: any) => item.title === data.venue
        )._id;
        const sportId = preferredSports.find(
            (item: any) => item.name === data.sportId
        )._id;

        const timeSlotArray = loopThroughObject(batchDayAndTime);
        if (!timeSlotArray.length) {
            openSnackbarFunction(
                dispatch,
                "Please select TIME SLOT for training !",
                "info"
            );
            return;
        }
        for (let i = 0; i < timeSlotArray.length; i++) {
            const arr = batchDayAndTime[timeSlotArray[i]];
            const timeSlotIsEmpty = arr
                .map((item: string) => item.includes("Invalid Date"))
                .filter((item: boolean) => item);

            if (timeSlotIsEmpty.length) {
                openSnackbarFunction(
                    dispatch,
                    "Time slot can't be empty !",
                    "error"
                );
                return;
            }
        }

        const timeSlotObj: any = {};
        for (const day in batchDayAndTime) {
            const element = batchDayAndTime[day];
            if (element.length) {
                timeSlotObj[day] = element;
            }
        }

        const reqObject = {
            url: `${Urls.ADMIN_URL}/${Urls.BATCHES}/${userId}/create`,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
            body: {
                ...data,
                venue,
                sportId,
                timeSlots: { ...timeSlotObj },
                minAge: Number(data.minAge),
                maxAge: Number(data.maxAge),
                monthlyFee: Number(data.monthlyFee),
                quaterlyFee: Number(data.quaterlyFee),
                halfYearlyFee: Number(data.halfYearlyFee),
                batchStrength: Number(data.batchStrength),
            },
        };

        try {
            setLoading(true);
            const response: any = await updateBatchFromAdmin(
                reqObject
            ).unwrap();
            if (response?.success) {
                openSnackbarFunction(
                    dispatch,
                    "Batch created successfully",
                    "success"
                );
                setOpen(false);
            }
            setLoading(false);
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(dispatch, error?.data.message, "error");
            setLoading(false);
        }
    };

    return (
        <Stack
            component="form"
            onSubmit={handleSubmit((data) => {
                if (shouldCreateNewBatch) {
                    handleBatchCreate(data);
                } else {
                    handleBatchEdit(data);
                }
            })}
            gap="1.5rem"
        >
            <InputTypeTextAndEmail
                type="text"
                registerWith="batchName"
                label="Batch Name"
                control={control}
                register={register}
                isRequired={true}
                isError={!!errors?.batchName?.message}
                helperText={errors?.batchName?.message}
            />

            {/********* GENDER, MINIMUM AGE, MAXIMUM AGE *********/}
            <Stack
                direction="row"
                display="grid"
                gridTemplateColumns="repeat(3, 1fr)"
                gap="1rem"
                alignItems="center"
            >
                <InputTypeSelect
                    open={open}
                    array={gendersArray}
                    value={defaultValues?.gender}
                    isRequired={true}
                    error={errors?.gender?.message}
                    label="Gender"
                    registerWith="gender"
                    register={register}
                />
                <InputTypeTextAndEmail
                    type="number"
                    registerWith="minAge"
                    label="Min Age"
                    control={control}
                    register={register}
                    isRequired={true}
                    isError={!!errors?.minAge?.message}
                    helperText={errors?.minAge?.message}
                />
                <InputTypeTextAndEmail
                    type="number"
                    registerWith="maxAge"
                    label="Max Age"
                    control={control}
                    register={register}
                    isRequired={true}
                    isError={!!errors?.maxAge?.message}
                    helperText={errors?.maxAge?.message}
                />
            </Stack>

            {/********* SPORT SELECT, BATCH STRENGTH, TRAINING LOCATION *********/}
            <Stack
                direction="row"
                display="grid"
                gridTemplateColumns="repeat(3, 1fr)"
                gap="1rem"
                alignItems="center"
            >
                <InputTypeSelect
                    open={open}
                    array={preferredSports}
                    value={defaultValues?.sportName}
                    isRequired={true}
                    error={errors?.sportId?.message}
                    label="Select Sport"
                    registerWith="sportId"
                    register={register}
                />
                <InputTypeTextAndEmail
                    type="number"
                    registerWith="batchStrength"
                    label="Batch Strength"
                    control={control}
                    register={register}
                    isRequired={true}
                    isError={!!errors?.batchStrength?.message}
                    helperText={errors?.batchStrength?.message}
                />
                <InputTypeSelect
                    open={open}
                    array={trainingLocations}
                    value={defaultValues?.venue}
                    isRequired={true}
                    error={errors?.venue?.message}
                    label="Training Location"
                    registerWith="venue"
                    register={register}
                />
            </Stack>

            {/********* SELECT TIME SLOTS *********/}
            <Box>
                <Typography sx={{ textDecoration: "underline" }}>
                    Select time slots
                </Typography>
                {days.map((item) => {
                    if (makeFieldDisabled) {
                        if (batchDayAndTime[item].length) {
                            return (
                                <BatchDays
                                    key={item}
                                    day={item}
                                    open={open}
                                    batchDayAndTime={batchDayAndTime}
                                    setBatchDayAndTime={setBatchDayAndTime}
                                    isFormSubmitted={isFormSubmitted}
                                    setIsFormSubmitted={setIsFormSubmitted}
                                    makeFieldDisabled={makeFieldDisabled}
                                />
                            );
                        }
                    } else {
                        return (
                            <BatchDays
                                key={item}
                                day={item}
                                open={open}
                                batchDayAndTime={batchDayAndTime}
                                setBatchDayAndTime={setBatchDayAndTime}
                                isFormSubmitted={isFormSubmitted}
                                setIsFormSubmitted={setIsFormSubmitted}
                                makeFieldDisabled={makeFieldDisabled}
                            />
                        );
                    }
                })}
            </Box>

            <Stack>
                <Typography
                    sx={{ marginBottom: "1rem", textDecoration: "underline" }}
                >
                    Batch Fees
                </Typography>
                <Stack direction="row" gap="1rem">
                    <InputTypeTextAndEmail
                        type="number"
                        label="Monthly"
                        registerWith="monthlyFee"
                        control={control}
                        register={register}
                        isRequired={true}
                        isError={!!errors?.monthlyFee?.message}
                        helperText={errors?.monthlyFee?.message}
                    />
                    <InputTypeTextAndEmail
                        type="number"
                        label="Quaterly"
                        registerWith="quaterlyFee"
                        control={control}
                        register={register}
                        isRequired={true}
                        isError={!!errors?.quaterlyFee?.message}
                        helperText={errors?.quaterlyFee?.message}
                    />
                    <InputTypeTextAndEmail
                        type="number"
                        label="Half Yearly"
                        registerWith="halfYearlyFee"
                        control={control}
                        register={register}
                        isRequired={true}
                        isError={!!errors?.halfYearlyFee?.message}
                        helperText={errors?.halfYearlyFee?.message}
                    />
                </Stack>
            </Stack>

            <Box>
                <Button
                    disableElevation
                    size="large"
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    sx={{
                        borderRadius: "12px",
                        textTransform: "capitalize",
                        float: "right",
                        width: "130px",
                    }}
                >
                    {loading ? "Submitting..." : "Submit"}
                </Button>
            </Box>
        </Stack>
    );
}

export default CoachEditBatch;

const BatchDays = ({
    day,
    open,
    batchDayAndTime,
    isFormSubmitted,
    makeFieldDisabled,
    setIsFormSubmitted,
    setBatchDayAndTime,
}: any) => {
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
        setBatchDayAndTime((prev: any) => {
            return {
                ...prev,
                [day]: array,
            };
        });
    };

    useEffect(() => {
        setTimeSlotsArray(batchDayAndTime[day]);
    }, []);

    useEffect(() => {
        if (isFormSubmitted) {
            setTimeSlotsArray([]);
            setIsFormSubmitted(false);
        }
    }, [isFormSubmitted]);

    useEffect(() => {
        if (!open) setTimeSlotsArray([]);
    }, [open]);

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "flex-start",
                minHeight: "32px",
                margin: "0.7rem 0",
            }}
        >
            <Typography
                textTransform="capitalize"
                sx={{
                    width: "100px",
                    color: "var(--admin-mui-text-color)",
                }}
            >
                {day}
            </Typography>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "column",
                    gap: "0.5rem",
                }}
            >
                {timeSlotsArray?.map((item: string, index: number) => {
                    return (
                        <Box
                            key={index}
                            sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.6rem",
                                marginRight: "10px",

                                "& > div": {
                                    padding: 0,

                                    "& button": { padding: "1px" },

                                    "& > div": {
                                        minWidth: "0 !important",
                                        width: "170px !important",
                                    },
                                },
                            }}
                        >
                            <BatchTime
                                key={item}
                                day={day}
                                id={item}
                                timeSlotsArray={timeSlotsArray}
                                batchDayAndTime={batchDayAndTime}
                                setBatchDayAndTime={setBatchDayAndTime}
                                makeFieldDisabled={makeFieldDisabled}
                            />
                            {!makeFieldDisabled && (
                                <AdminTooltip title="Remove">
                                    <Button
                                        variant="outlined"
                                        size="small"
                                        color="inherit"
                                        disableRipple
                                        onClick={() =>
                                            handleDeleteTimeSlot(item)
                                        }
                                        sx={{
                                            borderRadius: "50%",
                                            width: "25px",
                                            height: "25px",
                                            minWidth: "0",
                                        }}
                                    >
                                        -
                                    </Button>
                                </AdminTooltip>
                            )}
                        </Box>
                    );
                })}
            </Box>

            {!makeFieldDisabled && (
                <AdminTooltip title="Add">
                    <Button
                        variant="outlined"
                        size="small"
                        color="inherit"
                        disableRipple
                        onClick={handleAddTimeSlot}
                        sx={{
                            borderRadius: "50%",
                            width: "25px",
                            height: "25px",
                            minWidth: "0",
                        }}
                    >
                        +
                    </Button>
                </AdminTooltip>
            )}
        </Box>
    );
};

const BatchTime = ({
    id,
    day,
    timeSlotsArray,
    batchDayAndTime,
    makeFieldDisabled,
    setBatchDayAndTime,
}: any) => {
    const [startTime, setStartTime] = useState<any>(null);
    const [endTime, setEndTime] = useState<any>(null);

    const convertTimeFormatWhileSubmit = (time: any) => {
        const newTime = dayjs(time).locale("en-in").format("hh:mm A");
        return newTime;
    };

    useEffect(() => {
        if (makeFieldDisabled) {
            const time = id.split("-");
            setStartTime(`2022-04-17T${time[0]?.trim()}`);
            setEndTime(`2022-04-17T${time[1]?.trim()}`);
        }
    }, []);

    useEffect(() => {
        const index = timeSlotsArray.findIndex((item: string) => item === id);
        const array = [...batchDayAndTime[day]];
        array[index] = `${convertTimeFormatWhileSubmit(
            startTime
        )} - ${convertTimeFormatWhileSubmit(endTime)}`;
        setBatchDayAndTime((prev: any) => {
            return {
                ...prev,
                [day]: array,
            };
        });
    }, [startTime, endTime]);

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer
                components={["TimePicker", "TimePicker"]}
                sx={{
                    flexDirection: "row !important",
                    gap: "0.5rem",

                    "& *": { marginTop: "0 !important" },
                }}
            >
                <TimePicker
                    sx={timePickerStyle}
                    value={startTime}
                    onChange={(value: any) => setStartTime(value)}
                    disabled={makeFieldDisabled}
                />
                <TimePicker
                    sx={timePickerStyle}
                    value={endTime}
                    onChange={(value: any) => setEndTime(value)}
                    disabled={makeFieldDisabled}
                />
            </DemoContainer>
        </LocalizationProvider>
    );
};

const timePickerStyle = {
    "& > div": { borderRadius: "10px" },
    "& input": { padding: "4px 8px" },
};
