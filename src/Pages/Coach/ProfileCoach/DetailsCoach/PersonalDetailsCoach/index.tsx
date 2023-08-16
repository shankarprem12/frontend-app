import { useSelector } from "react-redux";
import { Container } from "@mui/material";

import { PersonalDetailsSection } from "./style";
import { SelectorInterface } from "../../../../..";
import { PersonalCoachInterface } from "./PersonalDetailsCoach";
import CoachRegisterForm from "../../../../../Components/CoachRegisterForm";

function PersonalDetailsCoach() {
    const selector = useSelector((store: SelectorInterface) => store);
    const userData = selector.getUserDetailsSlice.userData;
    const a = userData.dob.substring(0, 10).split("-").reverse();
    const newDate = `${a[0] + "/" + a[1] + "/" + a[2]}`;

    const defaultValues: PersonalCoachInterface = {
        fullName: userData.fullName || "",
        dob: newDate || "",
        gender: userData.gender || "",
        email: userData.email || "",
        sportsExperties: userData.sportsExperties || "",
        vaccinationCertificates: "",
        academicCertificates: "",
        trainingLocations: userData.trainingLocations,
    };

    return (
        <Container style={{ padding: 0 }}>
            <PersonalDetailsSection>
                <CoachRegisterForm defaultValues={defaultValues} />
            </PersonalDetailsSection>
        </Container>
    );
}

export default PersonalDetailsCoach;
