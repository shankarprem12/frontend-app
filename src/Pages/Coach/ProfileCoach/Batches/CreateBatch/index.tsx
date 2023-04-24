import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { scrollToTop } from "../../../../../global";
import { CreateBatchInterface } from "./CreateBatch";
import addBatchDays from "../../../../../Assets/addBatchDays.svg";
import { BatchDayButtonDivStyled, CreateBatchStyledSection } from "./style";

import BackButton from "../../../../../Components/BackButton";
import ButtonCustom from "../../../../../Components/ButtonCustom";
import InputTextAndEmail from "../../../../../Components/InputTextAndEmail";
import InputSelectOption from "../../../../../Components/InputSelectOption";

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

function CreateBatch() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const {
        reset,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateBatchInterface>({ defaultValues });

    const onSubmit = (data: CreateBatchInterface) => {
        console.log("data", data);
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
                        array={["male", "female"]}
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
                        array={["male", "female"]}
                        errors={errors.sports?.message || ""}
                    />
                </div>
                {/******* SPORTS ENDS *******/}

                <div className="batch_days">
                    <label>select time slots</label>
                    <BatchDayButton day="monday" />
                    <BatchDayButton day="tuesday" />
                    <BatchDayButton day="wednesday" />
                    <BatchDayButton day="thursday" />
                    <BatchDayButton day="friday" />
                    <BatchDayButton day="saturday" />
                    <BatchDayButton day="sunday" />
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
                    <button type="button">cancel</button>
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

const BatchDayButton = ({ day }: any) => {
    return (
        <BatchDayButtonDivStyled>
            <button type="button">{day}</button>
            <img src={addBatchDays} alt="add" />
        </BatchDayButtonDivStyled>
    );
};
