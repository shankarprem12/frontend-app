import { useSelector } from "react-redux";
import { SPACE_BAR } from "../../../global";
import { SelectorInterface } from "../../..";
import { DetailsSection } from "../../Coach/ProfileCoach/DetailsCoach/DetailsHomeCoach/style";

function AboutCoach({ fullName, sportsExperties }: any) {
    const selector = useSelector((store: SelectorInterface) => store);
    const allSports = selector.getUserDetailsSlice.allSports;

    const sportNames = sportsExperties.map((id: string) => {
        const matchingItem = allSports.find((item: any) => item._id === id);
        return matchingItem ? matchingItem.name : null;
    });

    return (
        <DetailsSection>
            <article>
                <h2>About {fullName}</h2>
                <p>
                    <span>{fullName}</span> believes it does not matter how
                    slowly you go, as long as you don't stop. “The right habits
                    play the most crucial role in one's health and wellness
                    journey”, according to{SPACE_BAR}
                    <span>{fullName}</span>, As a sports Coach, He intends to
                    inculate these qualities in his clients lives and help them
                    towards their fitness goal.
                </p>
            </article>
            <article>
                <h2>Sport Specialization</h2>
                {sportNames.map((item: string) => (
                    <p key={item}>&#x2022; {item}</p>
                ))}
            </article>
            <article>
                <h2>Training Locations</h2>
            </article>
        </DetailsSection>
    );
}

export default AboutCoach;
