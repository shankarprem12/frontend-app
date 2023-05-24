import { PlayerBatchArticle } from "./style";
import SportsChip from "../../SportsChip";
import LocationChip from "../../LocationChip";
import ButtonCustom from "../../ButtonCustom";
import { PlayerMyBatchPropInterface } from "./PlayerMyBatch";

import footballIcon from "../../../Assets/footballIcon.svg";
import batchCardBall from "../../../Assets/batchCardBall.svg";
import batchCardPlayer from "../../../Assets/batchCardPlayer.svg";
import playerMyBatchLocationIcon from "../../../Assets/playerMyBatchLocationIcon.svg";

function PlayerMyBatch({
    batch,
    bgColor,
    setBatchObject,
    showMoreDetails,
    setShowBatchDetails,
}: PlayerMyBatchPropInterface) {
    const days = Object.keys(batch?.timeSlots);

    const handleJoinBatchClick = () => {
        setShowBatchDetails(true);
        setBatchObject(batch);
    };

    return (
        <PlayerBatchArticle bgColor={bgColor} showMoreDetails>
            <header>
                <h3 style={{ display: showMoreDetails ? "block" : "none" }}>
                    {batch?.batchName}
                </h3>
                <SportsChip
                    image={footballIcon}
                    alt={batch?.sport.name}
                    title={batch?.sport.name}
                />
                <LocationChip
                    image={playerMyBatchLocationIcon}
                    alt="location"
                    location={batch?.venue.title}
                    padding="0"
                />
                <p style={{ display: showMoreDetails ? "block" : "none" }}>
                    {batch?.gender}
                </p>
            </header>
            <img src={batchCardPlayer} alt="bg-player" />
            <img src={batchCardBall} alt="bg-ball" />
            <footer>
                <p>07:00 AM - 08:00 AM</p>
                <div
                    style={{
                        display: "flex",
                        gap: days.length <= 5 ? "1rem" : "3px",
                    }}
                >
                    {days.map((item: string) => (
                        <span key={item}>{item[0]}</span>
                    ))}
                </div>
                {showMoreDetails ? (
                    <ButtonCustom
                        type="button"
                        name="join batch"
                        padding="10px 20px"
                        disabled={false}
                        applyWidth={false}
                        fontSize="16px"
                        onClick={handleJoinBatchClick}
                    />
                ) : null}
            </footer>
        </PlayerBatchArticle>
    );
}

export default PlayerMyBatch;
