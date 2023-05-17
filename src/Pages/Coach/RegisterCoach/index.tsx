import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import Loader from "../../../Components/Loader";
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
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        dispatch(storeDeleteSelectItem([]));
    }, []);

    return loading ? (
        <Loader />
    ) : (
        <SectionWrapper>
            <CoachRegisterForm
                defaultValues={defaultValues}
                userFormSubmit={userFormSubmit}
                setLoading={setLoading}
            />
        </SectionWrapper>
    );
}
export default RegisterCoach;
