import { useSelector } from "react-redux";
import { SelectorInterface } from "../../..";
import DetailsHomeCoach from "../../Coach/ProfileCoach/DetailsCoach/DetailsHomeCoach";
import DetailsHomePlayer from "../../Player/ProfilePlayer/DetailsPlayer/DetailsHomePlayer";

function DetailsHome() {
    const selector = useSelector((store: SelectorInterface) => store);
    const isCoach = selector.authSlice.userType === "coach";

    return <>{isCoach ? <DetailsHomeCoach /> : <DetailsHomePlayer />}</>;
}

export default DetailsHome;
