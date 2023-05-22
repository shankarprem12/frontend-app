import { useSelector } from "react-redux";
import { DetailsSection } from "./style";
import { SelectorInterface } from "../../../../..";

function DetailsHomePlayer() {
    const selector = useSelector((store: SelectorInterface) => store);
    const data = selector.getUserDetailsSlice.userData;

    return (
        <DetailsSection>
            <article>
                <h2>about {data.fullName}</h2>
                <p>
                    <span>{data.fullName}</span> believes it does not matter how
                    slowly you go, as long as you don't stop. “The right habits
                    play the most crucial role in one's health and wellness
                    journey”, according to Dharmendra, AS a Football Coach, He
                    intends to inculate these qualities in his clients lives and
                    help them towards their fitness goal.
                </p>
            </article>
        </DetailsSection>
    );
}

export default DetailsHomePlayer;
