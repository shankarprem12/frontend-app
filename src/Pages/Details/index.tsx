import { useSelector } from "react-redux";
import { SelectorInterface } from "../..";
import DetailsPlayer from "../Player/ProfilePlayer/DetailsPlayer";
import DetailsCoach from "../Coach/ProfileCoach/DetailsCoach";

function Details() {
    const selector = useSelector((store: SelectorInterface) => store);

    const userType = selector.authSlice.userType;

    return <>{userType === "player" ? <DetailsPlayer /> : <DetailsCoach />}</>;
}

export default Details;
