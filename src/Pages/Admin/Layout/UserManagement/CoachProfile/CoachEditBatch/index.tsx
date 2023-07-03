import { useState } from "react";
import { useSelector } from "react-redux";
import { useForm, useFieldArray } from "react-hook-form";
import { Box, Button, Stack, Typography } from "@mui/material";

import dayjs, { Dayjs } from "dayjs";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import Days from "../../../../../../utils/Days";
import { SelectorInterface } from "../../../../../..";
import {
    BatchDaysPropsInterface,
    BatchTimePropsInterface,
    CoachEditBatchPropsInterface,
} from "./CoachEditBatch";
import InputTypeSelect from "../../../../../../Components/Admin/InputTypeSelect";
import InputTypeTextAndEmail from "../../../../../../Components/Admin/InputTypeTextAndEmail";
import AdminTooltip from "../../../../../../Components/Admin/AdminTooltip";

const gendersArray = ["male", "female", "both"];

function CoachEditBatch({ defaultValues }: CoachEditBatchPropsInterface) {
    const selector = useSelector((store: SelectorInterface) => store);
    const preferredSports = selector.adminSlice.sportExpertiseArray;
    const trainingLocations = selector.adminSlice.trainingLocationsArray;

    const {
        control,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<any>({ defaultValues });

    const monFields = useFieldArray({
        control,
        name: Days.MONDAY,
    });
    const tuesFields = useFieldArray({
        control,
        name: Days.TUESDAY,
    });
    const wedFields = useFieldArray({
        control,
        name: Days.WEDNESDAY,
    });
    const thursFields = useFieldArray({
        control,
        name: Days.THURSDAY,
    });
    const friFields = useFieldArray({
        control,
        name: Days.FRIDAY,
    });
    const satFields = useFieldArray({
        control,
        name: Days.SATURDAY,
    });
    const sunFields = useFieldArray({
        control,
        name: Days.SUNDAY,
    });

    const daysArray = [
        {
            dayFields: monFields,
            dayName: Days.MONDAY,
        },
        {
            dayFields: tuesFields,
            dayName: Days.TUESDAY,
        },
        {
            dayFields: wedFields,
            dayName: Days.WEDNESDAY,
        },
        {
            dayFields: thursFields,
            dayName: Days.THURSDAY,
        },
        {
            dayFields: friFields,
            dayName: Days.FRIDAY,
        },
        {
            dayFields: satFields,
            dayName: Days.SATURDAY,
        },
        {
            dayFields: sunFields,
            dayName: Days.SUNDAY,
        },
    ];

    const handleFormSubmit = (data: any) => {
        console.log(data);
    };

    return (
        <Stack
            component="form"
            onSubmit={handleSubmit((data) => {
                handleFormSubmit(data);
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
                    value={""}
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
                    value={""}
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
                    value={""}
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
                {daysArray.map((item: { dayFields: any; dayName: string }) => {
                    return (
                        <BatchDays
                            key={item.dayName}
                            register={register}
                            dayFields={item.dayFields}
                            dayName={item.dayName}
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
                    sx={{
                        borderRadius: "12px",
                        textTransform: "capitalize",
                        float: "right",
                        width: "130px",
                    }}
                >
                    Save details
                </Button>
            </Box>
        </Stack>
    );
}

export default CoachEditBatch;

const BatchDays = ({
    dayName,
    register,
    dayFields,
}: BatchDaysPropsInterface) => {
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
                {dayName}
            </Typography>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "column",
                    gap: "0.5rem",
                }}
            >
                {dayFields.fields.map((field: any, index: number) => {
                    return (
                        <Box
                            key={field.id}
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
                                        width: "150px !important",
                                    },
                                },
                            }}
                        >
                            <BatchTime
                                register={register}
                                index={index}
                                dayName={dayName}
                            />
                            <AdminTooltip title="Remove">
                                <Button
                                    variant="outlined"
                                    size="small"
                                    color="inherit"
                                    disableRipple
                                    sx={{
                                        borderRadius: "50%",
                                        width: "25px",
                                        height: "25px",
                                        minWidth: "0",
                                    }}
                                    onClick={() => dayFields.remove(index)}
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
                    sx={{
                        borderRadius: "50%",
                        width: "25px",
                        height: "25px",
                        minWidth: "0",
                    }}
                    onClick={() =>
                        dayFields.append({ startTime: null, endTime: null })
                    }
                >
                    +
                </Button>
            </AdminTooltip>
        </Box>
    );
};

const BatchTime = ({ register, index, dayName }: BatchTimePropsInterface) => {
    const [startTime, setStartTime] = useState<Dayjs | null>(null);
    const [endTime, setEndTime] = useState<Dayjs | null>(null);

    return (
        <>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer components={["TimePicker", "TimePicker"]}>
                    <TimePicker
                        sx={{
                            "& > div": { borderRadius: "10px" },
                            "& input": { padding: "4px 8px" },
                        }}
                        value={startTime}
                        onChange={(newValue: any) => setStartTime(newValue)}
                        {...register(`${dayName}.${index}`)}
                        slotProps={{ textField: { variant: "outlined" } }}
                    />
                </DemoContainer>
            </LocalizationProvider>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer components={["TimePicker", "TimePicker"]}>
                    <TimePicker
                        sx={{
                            "& > div": { borderRadius: "10px" },
                            "& input": { padding: "4px 8px" },
                        }}
                        value={endTime}
                        onChange={(newValue: any) => setEndTime(newValue)}
                        {...register(`${dayName}.${index}`)}
                        slotProps={{ textField: { variant: "outlined" } }}
                    />
                </DemoContainer>
            </LocalizationProvider>
        </>
    );
};
