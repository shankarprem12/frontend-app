import { useSelector } from "react-redux";
import { Container } from "@mui/material";

import { DetailsSection } from "./style";
import { SPACE_BAR } from "../../../../../global";
import { SelectorInterface } from "../../../../..";
import { SelectOptionArrayInterface } from "../../../../../Redux/Slices/Slices";

function DetailsHomeCoach() {
    const selector = useSelector((store: SelectorInterface) => store);
    const userData = selector.getUserDetailsSlice.userData;

    return (
        <DetailsSection>
            <Container>
                <article>
                    <h2>About {userData.fullName}</h2>
                    <p style={{ textTransform: "none" }}>
                        <span>{userData.fullName}</span> believes it does not
                        matter how slowly you go, as long as you don't stop.
                        “The right habits play the most crucial role in one's
                        health and wellness journey”, according to {SPACE_BAR}
                        <span>{userData.fullName}</span>, AS a{" "}
                        {userData?.sportsExperties[0]?.name} Coach, He intends
                        to inculate these qualities in his clients lives and
                        help them towards their fitness goal.
                    </p>
                </article>

                <article>
                    <h2>Sport Specialization</h2>
                    {userData?.sportsExperties?.map(
                        (sports: SelectOptionArrayInterface) => (
                            <p key={sports._id}>&#x2022; {sports.name}</p>
                        )
                    )}
                </article>

                <article>
                    <h2>Training Locations</h2>
                    {userData?.trainingLocations?.length ? (
                        userData?.trainingLocations?.map((location: any) => (
                            <p
                                key={location._id}
                                style={{ textTransform: "capitalize" }}
                            >
                                &#x2022; {location.title}
                            </p>
                        ))
                    ) : (
                        <p>* Please choose your training location(s) *</p>
                    )}
                </article>
            </Container>
        </DetailsSection>
    );
}

export default DetailsHomeCoach;
