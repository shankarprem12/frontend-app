import { useEffect, useState, useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { Box, Button, Stack, Typography } from "@mui/material";

import Urls from "../../../../../../utils/Urls";
import { SelectorInterface } from "../../../../../..";
import {
    days,
    loopThroughObject,
    openSnackbarFunction,
} from "../../../../../../global";
import { CustomTimePickerSelect } from "./style";
import { CoachEditBatchPropsInterface } from "./CoachEditBatch";
import AdminTooltip from "../../../../../../Components/Admin/AdminTooltip";
import InputTypeSelect from "../../../../../../Components/Admin/InputTypeSelect";
import { useUpdateBatchFromAdminMutation } from "../../../../../../Redux/Api/api";
import InputTypeTextAndEmail from "../../../../../../Components/Admin/InputTypeTextAndEmail";

const gendersArray = ["male", "female", "both"];

function CoachEditBatch({
    open,
    setOpen,
    defaultValues,
    shouldCreateNewBatch,
}: CoachEditBatchPropsInterface) {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const preferredSports = selector.adminSlice.sportExpertiseArray;
    const trainingLocations = selector.adminSlice.trainingLocationsArray;
    const userAccessToken = selector.authSlice.userAccessToken;
    const userId = selector.adminSlice.userProfileDetails._id;

    const convertedTimeSlots: any = {};
    for (const day in defaultValues?.timeSlots) {
        convertedTimeSlots[day] = defaultValues?.timeSlots[day].map(
            (slot: any) => convertToAMPM(slot)
        );
    }

    const initialBatchDayAndTime: any = {
        monday: convertedTimeSlots.monday || [],
        tuesday: convertedTimeSlots.tuesday || [],
        wednesday: convertedTimeSlots.wednesday || [],
        thursday: convertedTimeSlots.thursday || [],
        friday: convertedTimeSlots.friday || [],
        saturday: convertedTimeSlots.saturday || [],
        sunday: convertedTimeSlots.sunday || [],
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
            // const timeSlotIsEmpty = arr.map((item: string) => item.includes("Invalid Date")).filter((item: boolean) => item);
            // if (timeSlotIsEmpty.length) {
            //     openSnackbarFunction(
            //         dispatch,
            //         "Time slot can't be empty !",
            //         "error"
            //     );
            //     return;
            // }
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
            const element = batchDayAndTime[day];
            if (element.length) {
                timeSlotObj[day] = element;
            }
        }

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
                timeSlots: { ...timeSlotObj },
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
            // const timeSlotIsEmpty = arr.map((item: string) => item.includes("Invalid Date")).filter((item: boolean) => item);
            // if (timeSlotIsEmpty.length) {
            //     openSnackbarFunction(
            //         dispatch,
            //         "Time slot can't be empty !",
            //         "error"
            //     );
            //     return;
            // }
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
                    return (
                        <BatchDays
                            key={item}
                            day={item}
                            open={open}
                            batchDayAndTime={batchDayAndTime}
                            setBatchDayAndTime={setBatchDayAndTime}
                            isFormSubmitted={isFormSubmitted}
                            setIsFormSubmitted={setIsFormSubmitted}
                        />
                    );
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

    useLayoutEffect(() => {
        setTimeSlotsArray(batchDayAndTime[day]);
    }, []);

    useLayoutEffect(() => {
        if (!open) setTimeSlotsArray([]);
    }, [open]);

    useLayoutEffect(() => {
        if (isFormSubmitted) {
            setTimeSlotsArray([]);
            setIsFormSubmitted(false);
        }
    }, [isFormSubmitted]);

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
                {timeSlotsArray?.map((item: string) => {
                    return (
                        <Box
                            key={item}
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
                            />

                            <AdminTooltip title="Remove">
                                <Button
                                    variant="outlined"
                                    size="small"
                                    color="inherit"
                                    disableRipple
                                    onClick={() => handleDeleteTimeSlot(item)}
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
                        </Box>
                    );
                })}
            </Box>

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
        </Box>
    );
};

const BatchTime = ({
    id,
    day,
    timeSlotsArray,
    batchDayAndTime,
    setBatchDayAndTime,
}: any) => {
    const [startTime, setStartTime] = useState<string>("12:00 AM");
    const [endTime, setEndTime] = useState<string>("12:00 AM");

    useLayoutEffect(() => {
        if (id.split("+")[0] !== day) {
            const time = id?.split("-");
            setStartTime(time[0]?.trim());
            setEndTime(time[1]?.trim());
        }
    }, []);

    useLayoutEffect(() => {
        const index = timeSlotsArray.findIndex((item: string) => item === id);
        const array = [...batchDayAndTime[day]];
        array[index] = `${startTime} - ${endTime}`;
        setBatchDayAndTime((prev: any) => {
            return {
                ...prev,
                [day]: array,
            };
        });
    }, [startTime, endTime]);

    return (
        <>
            <CustomTimePicker time={startTime} setTime={setStartTime} />
            -
            <CustomTimePicker time={endTime} setTime={setEndTime} />
        </>
    );
};

const CustomTimePicker = ({ time, setTime }: any) => {
    const [hour, setHour] = useState<string>("12");
    const [minute, setMinute] = useState<string>("00");
    const [meridian, setMeridian] = useState<string>("AM");

    const hours = Array.from({ length: 12 }, (_, i) =>
        (i + 1).toString().padStart(2, "0")
    );
    const minutes = Array.from({ length: 13 }, (_, i) =>
        (i * 5).toString().padStart(2, "0")
    );

    useLayoutEffect(() => {
        setTime(`${hour}:${minute} ${meridian}`);
    }, [hour, minute, meridian]);

    useLayoutEffect(() => {
        setHour(time?.split(":")[0]);
        setMinute(time?.split(":")[1]?.split(" ")[0]);
        setMeridian(time?.split(":")[1]?.split(" ")[1]);
    }, [time]);

    return (
        <div>
            <CustomTimePickerSelect
                value={hour}
                onChange={(e) => setHour(e.target.value)}
            >
                {hours.map((h) => (
                    <option key={h} value={h}>
                        {h}
                    </option>
                ))}
            </CustomTimePickerSelect>{" "}
            :{" "}
            <CustomTimePickerSelect
                value={minute}
                onChange={(e) => setMinute(e.target.value)}
            >
                {minutes.map((m) => (
                    <option key={m} value={m}>
                        {m}
                    </option>
                ))}
            </CustomTimePickerSelect>{" "}
            <CustomTimePickerSelect
                value={meridian}
                onChange={(e) => setMeridian(e.target.value)}
            >
                <option value="AM">AM</option>
                <option value="PM">PM</option>
            </CustomTimePickerSelect>
        </div>
    );
};

function convertToAMPM(timeStr: any) {
    const [startTime, endTime] = timeStr.split(" - ");
    const [startHour, startMinute] = startTime.split(":");
    const [endHour, endMinute] = endTime.split(":");

    const formatTime = (hour: any, minute: any) => {
        const ampm = hour < 12 ? "AM" : "PM";
        const formattedHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
        return `${formattedHour.toString().padStart(2, "0")}:${minute
            .toString()
            .padStart(2, "0")} ${ampm}`;
    };

    const convertedStartTime = formatTime(parseInt(startHour), startMinute);
    const convertedEndTime = formatTime(parseInt(endHour), endMinute);

    return `${convertedStartTime} - ${convertedEndTime}`;
}
