import { useSelector } from "react-redux";

import { PersonalDetailsSection } from "./style";
import { SelectorInterface } from "../../../../..";
import { PersonalCoachInterface } from "./PersonalDetailsCoach";
import CoachRegisterForm from "../../../../../Components/CoachRegisterForm";
// import ErrorBoundary from "../../../../../Components/ErrorBoundary";

// Intl.DateTimeFormat('en-GB',a).format()

function PersonalDetailsCoach() {
    const selector = useSelector((store: SelectorInterface) => store);
    const userData = selector.getUserDetailsSlice.userData;
    const a = userData.dob.substring(0, 10).split("-").reverse();
    const newDate = `${a[0] + "/" + a[1] + "/" + a[2]}`;

    // const vaccinationCertificatesName =
    //     userData.vaccineCertificateUrls[0].split("/")[5] +
    //     "-" +
    //     userData.vaccineCertificateUrls[0].split("/")[6];

    const defaultValues: PersonalCoachInterface = {
        fullName: userData.fullName || "",
        dob: newDate || "",
        gender: userData.gender || "",
        email: userData.email || "",
        sportsExperties: userData.sportsExperties || "",
        vaccinationCertificates: "",
        academicCertificates: "",
        location: "",
    };

    return (
        <PersonalDetailsSection>
            {/* <ErrorBoundary {...defaultValues}> */}
            <CoachRegisterForm defaultValues={defaultValues} />
            {/* </ErrorBoundary> */}
        </PersonalDetailsSection>
    );
}

export default PersonalDetailsCoach;
