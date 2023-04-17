import React from "react";
import { useSelector } from "react-redux";
import { SelectorInterface } from "../../..";
import KycDetailsPlayer from "../../Player/ProfilePlayer/DetailsPlayer/KycDetailsPlayer";
import KycDetailsCoach from "../../Coach/ProfileCoach/DetailsCoach/KycDetailsCoach";

function KycDetails() {
    const selector = useSelector((store: SelectorInterface) => store);

    const userType = selector.authSlice.userType;
    return (
        <>
            {userType === "player" ? <KycDetailsPlayer /> : <KycDetailsCoach />}
        </>
    );
}

export default KycDetails;
