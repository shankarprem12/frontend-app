import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { Box, Button, Stack, Typography } from "@mui/material";

import { SelectorInterface } from "../../../../../..";
import { CoachEditBatchPropsInterface } from "./CoachEditBatch";

import InputTypeSelect from "../../../../../../Components/Admin/InputTypeSelect";
import InputTypeTextAndEmail from "../../../../../../Components/Admin/InputTypeTextAndEmail";

const gendersArray = ["male", "female", "both"];

function CoachEditBatch({ defaultValues }: CoachEditBatchPropsInterface) {
    const selector = useSelector((store: SelectorInterface) => store);
    const preferredSports = selector.adminSlice.sportExpertiseArray;
    const trainingLocations = selector.adminSlice.trainingLocationsArray;

    const {
        reset,
        control,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<any>({ defaultValues });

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

            <InputTypeSelect
                array={gendersArray}
                value={""}
                isRequired={true}
                error={errors?.gender?.message}
                label="Gender"
                registerWith="gender"
                register={register}
            />

            <Stack direction="row" gap="1rem" alignItems="center">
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
                -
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

            <Stack>
                <Typography sx={{ marginBottom: "0.5rem" }}>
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
