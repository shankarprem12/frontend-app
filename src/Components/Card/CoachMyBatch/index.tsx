import { MyBatchesArticle } from "./style";
import SportsChip from "../../SportsChip";
import LocationChip from "../../LocationChip";

import footballIcon from "../../../Assets/footballIcon.svg";
import batchLocation from "../../../Assets/batchLocation.svg";
import batchCardBall from "../../../Assets/batchCardBall.svg";
import batchCardPlayer from "../../../Assets/batchCardPlayer.svg";

function CoachMyBatch() {
    return (
        <MyBatchesArticle>
            <header>
                <div>
                    <h3>Batch 1</h3>
                    <SportsChip
                        image={footballIcon}
                        alt="football"
                        title="football"
                        borderColor="white"
                    />
                </div>
                <p>M</p>
            </header>
            <img src={batchCardPlayer} alt="bg-player" />
            <img src={batchCardBall} alt="bg-ball" />
            <footer>
                <p>07:00 AM - 08:00 AM</p>
                <div>
                    <span>M</span>
                    <span>W</span>
                    <span>F</span>
                </div>
                <LocationChip
                    image={batchLocation}
                    alt="location"
                    location="noida stadium"
                    padding="5px 10px"
                    color="var(--color-primary)"
                />
            </footer>
        </MyBatchesArticle>
    );
}

export default CoachMyBatch;
