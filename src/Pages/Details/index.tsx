import { useSelector } from "react-redux";
import { SelectorInterface } from "../..";
import DetailsPlayer from "../Player/ProfilePlayer/DetailsPlayer";
import DetailsCoach from "../Coach/ProfileCoach/DetailsCoach";

function Details() {
    const selector = useSelector((store: SelectorInterface) => store);
    const isCoach = selector.authSlice.userType === "coach";

    return <>{isCoach ? <DetailsCoach /> : <DetailsPlayer />}</>;
}

export default Details;
