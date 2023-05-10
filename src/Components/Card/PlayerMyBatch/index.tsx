import { useNavigate } from "react-router";
import { PlayerBatchArticle } from "./style";

import Paths from "../../../utils/Paths";
import SportsChip from "../../SportsChip";
import LocationChip from "../../LocationChip";
import ButtonCustom from "../../ButtonCustom";
import { PlayerMyBatchPropInterface } from "./PlayerMyBatch";

import footballIcon from "../../../Assets/footballIcon.svg";
import batchCardBall from "../../../Assets/batchCardBall.svg";
import batchCardPlayer from "../../../Assets/batchCardPlayer.svg";
import playerMyBatchLocationIcon from "../../../Assets/playerMyBatchLocationIcon.svg";

function PlayerMyBatch({
    bgColor,
    showMoreDetails,
}: PlayerMyBatchPropInterface) {
    const navigate = useNavigate();

    const batchDetailsRoute =
        Paths.SPORTS_COACHES +
        "/" +
        Paths.COACH_PROFILE +
        "/" +
        Paths.COACH_BATCHES +
        "/" +
        Paths.BATCH_DETAILS;

    return (
        <PlayerBatchArticle bgColor={bgColor} showMoreDetails>
            <header>
                <h3 style={{ display: showMoreDetails ? "block" : "none" }}>
                    Batch 1
                </h3>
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
                <p style={{ display: showMoreDetails ? "block" : "none" }}>
                    male
                </p>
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
                {showMoreDetails ? (
                    <ButtonCustom
                        type="button"
                        name="join batch"
                        padding="10px 20px"
                        disabled={false}
                        applyWidth={false}
                        fontSize="16px"
                        onClick={() => navigate(batchDetailsRoute)}
                    />
                ) : null}
            </footer>
        </PlayerBatchArticle>
    );
}

export default PlayerMyBatch;
