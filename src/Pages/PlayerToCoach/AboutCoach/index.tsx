import { Container } from "@mui/material";
import { SPACE_BAR } from "../../../global";
import { DetailsSection } from "../../Coach/ProfileCoach/DetailsCoach/DetailsHomeCoach/style";

function AboutCoach({ fullName, sportsExperties, trainingLocations }: any) {
    return (
        <DetailsSection>
            <Container>
                <article>
                    <h2>About {fullName}</h2>
                    <p>
                        <span>{fullName}</span> believes it does not matter how
                        slowly you go, as long as you don't stop. “The right
                        habits play the most crucial role in one's health and
                        wellness journey”, according to{SPACE_BAR}
                        <span>{fullName}</span>, As a sports Coach, He intends
                        to inculate these qualities in his clients lives and
                        help them towards their fitness goal.
                    </p>
                </article>
                <article>
                    <h2>Sport Specialization</h2>
                    {sportsExperties?.map((item: any) => (
                        <p key={item._id}>&#x2022; {item.name}</p>
                    ))}
                </article>
                <article>
                    <h2>Training Locations</h2>
                    {trainingLocations.length
                        ? trainingLocations?.map((item: any) => (
                              <p key={item._id}>&#x2022; {item.title}</p>
                          ))
                        : "Nothing to show"}
                </article>
            </Container>
        </DetailsSection>
    );
}

export default AboutCoach;
