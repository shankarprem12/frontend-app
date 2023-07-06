import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { Box, Button, Stack, Typography } from "@mui/material";

import dayjs from "dayjs";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import Urls from "../../../../../../utils/Urls";
import { SelectorInterface } from "../../../../../..";
import {
    loopThroughObject,
    openSnackbarFunction,
} from "../../../../../../global";
import { timePickerStyle } from "./style";
import { CoachEditBatchPropsInterface } from "./CoachEditBatch";
import AdminTooltip from "../../../../../../Components/Admin/AdminTooltip";
import InputTypeSelect from "../../../../../../Components/Admin/InputTypeSelect";
import { useUpdateBatchFromAdminMutation } from "../../../../../../Redux/Api/api";
import InputTypeTextAndEmail from "../../../../../../Components/Admin/InputTypeTextAndEmail";

const gendersArray = ["male", "female", "both"];

function CoachEditBatch({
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

    const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
    const [batchDayAndTime, setBatchDayAndTime] = useState<any>({});
    const [loading, setLoading] = useState<boolean>(false);
    const [updateBatchFromAdmin] = useUpdateBatchFromAdminMutation();

    const {
        reset,
        control,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<any>({ defaultValues });

    const handleBatchEdit = async (data: any) => {
        // @ts-ignore
        delete data["batchId"];

        for (const key in batchDayAndTime) {
            const element = batchDayAndTime[key];
            if (!element.length) delete batchDayAndTime[key];
        }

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
            },
            body: JSON.stringify({
                ...data,
                sportId,
                venue,
                timeSlots: { ...batchDayAndTime },
            }),
        };

        console.log(data);

        // try {
        //     setLoading(true);
        //     const response: any = await updateBatchFromAdmin(
        //         reqObject
        //     ).unwrap();
        //     if (response?.success) {
        //         openSnackbarFunction(
        //             dispatch,
        //             "Batch updated successfully",
        //             "success"
        //         );
        //     }
        //     setLoading(false);
        // } catch (error: any) {
        //     console.log(error);
        //     openSnackbarFunction(dispatch, error?.data.message, "error");
        //     setLoading(false);
        // }
    };

    const handleBatchCreate = async (data: any) => {
        // @ts-ignore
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
                timeSlots: { ...timeSlotObj },
                venue,
                sportId,
                minAge: Number(data.minAge),
                maxAge: Number(data.maxAge),
                monthlyFee: Number(data.monthlyFee),
                quaterlyFee: Number(data.quaterlyFee),
                halfYearlyFee: Number(data.halfYearlyFee),
                batchStrength: Number(data.batchStrength),
            },
        };

        console.log(reqObject.body);

        // try {
        //     setLoading(true);
        //     const response: any = await updateBatchFromAdmin(
        //         reqObject
        //     ).unwrap();
        //     if (response?.success) {
        //         openSnackbarFunction(
        //             dispatch,
        //             "Batch updated successfully",
        //             "success"
        //         );
        //         reset();
        //         setOpen(false);
        //     }
        //     setLoading(false);
        // } catch (error: any) {
        //     console.log(error);
        //     openSnackbarFunction(dispatch, error?.data.message, "error");
        //     setLoading(false);
        // }
    };

    const {
        fields: fieldsMon,
        append: appendMon,
        remove: removeMon,
    } = useFieldArray({
        control,
        name: "timeSlots.monday",
    });
    const {
        fields: fieldsTues,
        append: appendTues,
        remove: removeTues,
    } = useFieldArray({
        control,
        name: "timeSlots.tuesday",
    });
    const {
        fields: fieldsWed,
        append: appendWed,
        remove: removeWed,
    } = useFieldArray({
        control,
        name: "timeSlots.wednesday",
    });
    const {
        fields: fieldsThurs,
        append: appendThurs,
        remove: removeThurs,
    } = useFieldArray({
        control,
        name: "timeSlots.thursday",
    });
    const {
        fields: fieldsFri,
        append: appendFri,
        remove: removeFri,
    } = useFieldArray({
        control,
        name: "timeSlots.friday",
    });
    const {
        fields: fieldsSat,
        append: appendSat,
        remove: removeSat,
    } = useFieldArray({
        control,
        name: "timeSlots.saturday",
    });
    const {
        fields: fieldsSun,
        append: appendSun,
        remove: removeSun,
    } = useFieldArray({
        control,
        name: "timeSlots.sunday",
    });

    const handleAddMon = () => {
        appendMon({
            start: "",
            end: "",
        });
    };
    const handleRemoveMon = (index: number) => {
        removeMon(index);
    };

    const handleAddTues = () => {
        appendTues({
            start: "",
            end: "",
        });
    };
    const handleRemoveTues = (index: number) => {
        removeTues(index);
    };

    const handleAddWed = () => {
        appendWed({
            start: "",
            end: "",
        });
    };
    const handleRemoveWed = (index: number) => {
        removeWed(index);
    };

    const handleAddThurs = () => {
        appendThurs({
            start: "",
            end: "",
        });
    };
    const handleRemoveThurs = (index: number) => {
        removeThurs(index);
    };

    const handleAddFri = () => {
        appendFri({
            start: "",
            end: "",
        });
    };
    const handleRemoveFri = (index: number) => {
        removeFri(index);
    };

    const handleAddSat = () => {
        appendSat({
            start: "",
            end: "",
        });
    };
    const handleRemoveSat = (index: number) => {
        removeSat(index);
    };

    const handleAddSun = () => {
        appendSun({
            start: "",
            end: "",
        });
    };
    const handleRemoveSun = (index: number) => {
        removeSun(index);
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

                <>
                    <BatchDays
                        day="monday"
                        index={1}
                        control={control}
                        handleAddTimeSlot={handleAddMon}
                        handleRemoveTimeSlot={handleRemoveMon}
                        fields={fieldsMon}
                    />
                    <BatchDays
                        day="tuesday"
                        index={2}
                        control={control}
                        handleAddTimeSlot={handleAddTues}
                        handleRemoveTimeSlot={handleRemoveTues}
                        fields={fieldsTues}
                    />
                    <BatchDays
                        day="wednesday"
                        index={3}
                        control={control}
                        handleAddTimeSlot={handleAddWed}
                        handleRemoveTimeSlot={handleRemoveWed}
                        fields={fieldsWed}
                    />
                    <BatchDays
                        day="thursday"
                        index={4}
                        control={control}
                        handleAddTimeSlot={handleAddThurs}
                        handleRemoveTimeSlot={handleRemoveThurs}
                        fields={fieldsThurs}
                    />
                    <BatchDays
                        day="friday"
                        index={5}
                        control={control}
                        handleAddTimeSlot={handleAddFri}
                        handleRemoveTimeSlot={handleRemoveFri}
                        fields={fieldsFri}
                    />
                    <BatchDays
                        day="saturday"
                        index={6}
                        control={control}
                        handleAddTimeSlot={handleAddSat}
                        handleRemoveTimeSlot={handleRemoveSat}
                        fields={fieldsSat}
                    />
                    <BatchDays
                        day="sunday"
                        index={7}
                        control={control}
                        handleAddTimeSlot={handleAddSun}
                        handleRemoveTimeSlot={handleRemoveSun}
                        fields={fieldsSun}
                    />
                </>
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
                    {loading ? "Saving..." : "Save details"}
                </Button>
            </Box>
        </Stack>
    );
}

export default CoachEditBatch;

const BatchDays = ({
    day,
    fields,
    control,
    register,
    handleAddTimeSlot,
    handleRemoveTimeSlot,
}: any) => {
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
                {fields.map((item: any, index: number) => {
                    return (
                        <Box
                            key={item.id}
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
                                key={index}
                                day={day}
                                item={item}
                                index={index}
                                control={control}
                                register={register}
                            />

                            <AdminTooltip title="Remove">
                                <Button
                                    variant="outlined"
                                    size="small"
                                    color="inherit"
                                    disableRipple
                                    onClick={() => handleRemoveTimeSlot(index)}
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

const BatchTime = ({ day, item, index, control }: any) => {
    const [start, setStart] = useState<any>(null);
    const [end, setEnd] = useState<any>(null);

    const time = Object.values(item).join("").slice(0, 13).split("-");

    useEffect(() => {
        setStart(`2022-04-17T${time[0].trim()}`);
        setEnd(`2022-04-17T${time[1].trim()}`);
    }, []);

    return (
        <>
            <Controller
                name={`timeSlots.${day}.${index}.start`}
                control={control}
                render={() => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={["TimePicker"]}>
                            <TimePicker
                                sx={timePickerStyle}
                                onChange={(value: any) => setStart(value)}
                                value={start}
                            />
                        </DemoContainer>
                    </LocalizationProvider>
                )}
            />
            <Controller
                name={`timeSlots.${day}.${index}.end`}
                control={control}
                render={() => {
                    return (
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={["TimePicker"]}>
                                <TimePicker
                                    sx={timePickerStyle}
                                    onChange={(value: any) => setEnd(value)}
                                    value={end}
                                />
                            </DemoContainer>
                        </LocalizationProvider>
                    );
                }}
            />
        </>
    );
};
