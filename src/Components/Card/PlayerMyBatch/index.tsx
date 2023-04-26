import { PlayerBatchArticle } from "./style";

import footballIcon from "../../../Assets/footballIcon.svg";
import batchCardBall from "../../../Assets/batchCardBall.svg";
import batchCardPlayer from "../../../Assets/batchCardPlayer.svg";
import playerMyBatchLocationIcon from "../../../Assets/playerMyBatchLocationIcon.svg";
import SportsChip from "../../SportsChip";
import LocationChip from "../../LocationChip";

function PlayerMyBatch() {
    return (
        <PlayerBatchArticle>
            <header>
                <SportsChip
                    image={footballIcon}
                    alt="football"
                    title="football"
                />
                <LocationChip
                    image={playerMyBatchLocationIcon}
                    alt="location"
                    location="noida stadium"
                    padding="0"
                />
            </header>
            <footer>
                <p>07:00 AM - 08:00 AM</p>
                <div>
                    <span>M</span>
                    <span>W</span>
                    <span>F</span>
                </div>
                <img src={batchCardPlayer} alt="bg-player" />
                <img src={batchCardBall} alt="bg-ball" />
            </footer>
        </PlayerBatchArticle>
    );
}

export default PlayerMyBatch;
