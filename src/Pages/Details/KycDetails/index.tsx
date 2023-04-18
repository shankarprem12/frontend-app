import { useSelector } from "react-redux";
import { SelectorInterface } from "../../..";
import KycDetailsCoach from "../../Coach/ProfileCoach/DetailsCoach/KycDetailsCoach";

function KycDetails() {
    const selector = useSelector((store: SelectorInterface) => store);
    const isCoach = selector.authSlice.userType === "coach";

    return <>{isCoach ? <KycDetailsCoach /> : null}</>;
}

export default KycDetails;
