import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { SectionWrapper } from "../../../Style/style";
import { RegisterCoachInterface } from "./RegisterCoach";
import CoachRegisterForm from "../../../Components/CoachRegisterForm";
import { storeDeleteSelectItem } from "../../../Redux/Slices/SelectOption";
import { UserFormSubmitPropInterface } from "../../Registration/Registration";

const defaultValues: RegisterCoachInterface = {
    fullName: "",
    dob: "",
    gender: "",
    email: "",
    sportsExperties: "",
    experience: "",
    location: "",
};

function RegisterCoach({ userFormSubmit }: UserFormSubmitPropInterface) {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(storeDeleteSelectItem([]));
    }, []);

    return (
        <SectionWrapper>
            <CoachRegisterForm
                defaultValues={defaultValues}
                userFormSubmit={userFormSubmit}
            />
        </SectionWrapper>
    );
}
export default RegisterCoach;
